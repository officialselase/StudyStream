import { Request, Response, NextFunction } from 'express';
import { logger, auditLogger, logSecurityEvent, SecurityEventType } from './logger.js';
import { alertSecurityIncident } from './errors.js';

// Suspicious activity patterns
interface SuspiciousPattern {
  name: string;
  description: string;
  threshold: number;
  timeWindow: number; // in milliseconds
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
}

const suspiciousPatterns: SuspiciousPattern[] = [
  {
    name: 'RAPID_REQUESTS',
    description: 'Too many requests from single IP in short time',
    threshold: 100,
    timeWindow: 60 * 1000, // 1 minute
    severity: 'MEDIUM',
  },
  {
    name: 'FAILED_LOGINS',
    description: 'Multiple failed login attempts',
    threshold: 5,
    timeWindow: 15 * 60 * 1000, // 15 minutes
    severity: 'HIGH',
  },
  {
    name: 'SQL_INJECTION_ATTEMPT',
    description: 'Potential SQL injection in request',
    threshold: 1,
    timeWindow: 0,
    severity: 'CRITICAL',
  },
  {
    name: 'XSS_ATTEMPT',
    description: 'Potential XSS attack in request',
    threshold: 1,
    timeWindow: 0,
    severity: 'HIGH',
  },
  {
    name: 'DIRECTORY_TRAVERSAL',
    description: 'Potential directory traversal attempt',
    threshold: 1,
    timeWindow: 0,
    severity: 'HIGH',
  },
  {
    name: 'UNUSUAL_USER_AGENT',
    description: 'Suspicious or automated user agent',
    threshold: 10,
    timeWindow: 60 * 60 * 1000, // 1 hour
    severity: 'LOW',
  },
];

// Activity tracking
class ActivityTracker {
  private static instance: ActivityTracker;
  private activities: Map<string, ActivityRecord[]> = new Map();
  private cleanupInterval: NodeJS.Timeout;

  private constructor() {
    // Clean up old activities every 5 minutes
    this.cleanupInterval = setInterval(() => {
      this.cleanupOldActivities();
    }, 5 * 60 * 1000);
  }

  public static getInstance(): ActivityTracker {
    if (!ActivityTracker.instance) {
      ActivityTracker.instance = new ActivityTracker();
    }
    return ActivityTracker.instance;
  }

  public recordActivity(key: string, activity: ActivityRecord): void {
    if (!this.activities.has(key)) {
      this.activities.set(key, []);
    }
    
    const activities = this.activities.get(key)!;
    activities.push(activity);
    
    // Keep only recent activities (last 24 hours)
    const cutoff = Date.now() - 24 * 60 * 60 * 1000;
    this.activities.set(key, activities.filter(a => a.timestamp > cutoff));
  }

  public getActivities(key: string, timeWindow?: number): ActivityRecord[] {
    const activities = this.activities.get(key) || [];
    
    if (timeWindow) {
      const cutoff = Date.now() - timeWindow;
      return activities.filter(a => a.timestamp > cutoff);
    }
    
    return activities;
  }

  public getActivityCount(key: string, timeWindow: number): number {
    return this.getActivities(key, timeWindow).length;
  }

  private cleanupOldActivities(): void {
    const cutoff = Date.now() - 24 * 60 * 60 * 1000; // 24 hours
    
    const entries = Array.from(this.activities.entries());
    for (const [key, activities] of entries) {
      const recentActivities = activities.filter((a: ActivityRecord) => a.timestamp > cutoff);
      
      if (recentActivities.length === 0) {
        this.activities.delete(key);
      } else {
        this.activities.set(key, recentActivities);
      }
    }
  }

  public destroy(): void {
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval);
    }
  }
}

interface ActivityRecord {
  timestamp: number;
  type: string;
  details: any;
}

// Security monitoring service
export class SecurityMonitor {
  private activityTracker: ActivityTracker;
  private blockedIPs: Set<string> = new Set();
  private suspiciousIPs: Map<string, SuspiciousIPRecord> = new Map();

  constructor() {
    this.activityTracker = ActivityTracker.getInstance();
  }

  // Main monitoring middleware
  public monitor = (req: Request, res: Response, next: NextFunction): void => {
    const clientIP = this.getClientIP(req);
    const userAgent = req.get('User-Agent') || 'unknown';
    const timestamp = Date.now();

    // Check if IP is blocked
    if (this.blockedIPs.has(clientIP)) {
      logger.warn('Blocked IP attempted access', { ip: clientIP, path: req.path });
      res.status(403).json({ error: 'Access denied' });
      return;
    }

    // Record activity
    this.recordRequest(req, timestamp);

    // Analyze request for suspicious patterns
    this.analyzeRequest(req);

    // Monitor response
    res.on('finish', () => {
      this.analyzeResponse(req, res, timestamp);
    });

    next();
  };

  private recordRequest(req: Request, timestamp: number): void {
    const clientIP = this.getClientIP(req);
    const activity: ActivityRecord = {
      timestamp,
      type: 'REQUEST',
      details: {
        method: req.method,
        path: req.path,
        userAgent: req.get('User-Agent'),
        referer: req.get('Referer'),
      },
    };

    this.activityTracker.recordActivity(`ip:${clientIP}`, activity);
  }

  private analyzeRequest(req: Request): void {
    const clientIP = this.getClientIP(req);
    const userAgent = req.get('User-Agent') || '';
    const path = req.path;
    const query = req.query;
    const body = req.body;

    // Check for rapid requests
    this.checkRapidRequests(clientIP);

    // Check for SQL injection attempts
    this.checkSQLInjection(req, path, query, body);

    // Check for XSS attempts
    this.checkXSSAttempts(req, path, query, body);

    // Check for directory traversal
    this.checkDirectoryTraversal(req, path);

    // Check for unusual user agents
    this.checkUnusualUserAgent(clientIP, userAgent);
  }

  private analyzeResponse(req: Request, res: Response, startTime: number): void {
    const duration = Date.now() - startTime;
    const clientIP = this.getClientIP(req);

    // Log failed authentication attempts
    if (res.statusCode === 401 || res.statusCode === 403) {
      this.recordFailedAuth(clientIP, req.path);
    }

    // Monitor for unusual response patterns
    if (duration > 10000) { // Responses taking longer than 10 seconds
      logger.warn('Slow response detected', {
        ip: clientIP,
        path: req.path,
        duration,
        statusCode: res.statusCode,
      });
    }
  }

  private checkRapidRequests(clientIP: string): void {
    const pattern = suspiciousPatterns.find(p => p.name === 'RAPID_REQUESTS')!;
    const count = this.activityTracker.getActivityCount(`ip:${clientIP}`, pattern.timeWindow);

    if (count > pattern.threshold) {
      this.flagSuspiciousActivity(clientIP, pattern, { requestCount: count });
    }
  }

  private checkSQLInjection(req: Request, path: string, query: any, body: any): void {
    const sqlPatterns = [
      /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|CREATE|ALTER|EXEC|UNION)\b)/i,
      /(\b(OR|AND)\s+\d+\s*=\s*\d+)/i,
      /(\'|\"|;|--|\*|\|)/,
      /(\bUNION\b.*\bSELECT\b)/i,
    ];

    const checkString = (str: string): boolean => {
      return sqlPatterns.some(pattern => pattern.test(str));
    };

    const checkObject = (obj: any): boolean => {
      if (typeof obj === 'string') {
        return checkString(obj);
      }
      if (typeof obj === 'object' && obj !== null) {
        return Object.values(obj).some(value => checkObject(value));
      }
      return false;
    };

    if (checkString(path) || checkObject(query) || checkObject(body)) {
      const clientIP = this.getClientIP(req);
      const pattern = suspiciousPatterns.find(p => p.name === 'SQL_INJECTION_ATTEMPT')!;
      
      this.flagSuspiciousActivity(clientIP, pattern, {
        path,
        query,
        body: typeof body === 'object' ? JSON.stringify(body) : body,
      });
    }
  }

  private checkXSSAttempts(req: Request, path: string, query: any, body: any): void {
    const xssPatterns = [
      /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
      /javascript:/gi,
      /on\w+\s*=/gi,
      /<iframe\b[^>]*>/gi,
      /<object\b[^>]*>/gi,
      /<embed\b[^>]*>/gi,
    ];

    const checkString = (str: string): boolean => {
      return xssPatterns.some(pattern => pattern.test(str));
    };

    const checkObject = (obj: any): boolean => {
      if (typeof obj === 'string') {
        return checkString(obj);
      }
      if (typeof obj === 'object' && obj !== null) {
        return Object.values(obj).some(value => checkObject(value));
      }
      return false;
    };

    if (checkString(path) || checkObject(query) || checkObject(body)) {
      const clientIP = this.getClientIP(req);
      const pattern = suspiciousPatterns.find(p => p.name === 'XSS_ATTEMPT')!;
      
      this.flagSuspiciousActivity(clientIP, pattern, {
        path,
        query,
        body: typeof body === 'object' ? JSON.stringify(body) : body,
      });
    }
  }

  private checkDirectoryTraversal(req: Request, path: string): void {
    const traversalPatterns = [
      /\.\.\//g,
      /\.\.\\/g,
      /%2e%2e%2f/gi,
      /%2e%2e%5c/gi,
      /\.\.%2f/gi,
      /\.\.%5c/gi,
    ];

    if (traversalPatterns.some(pattern => pattern.test(path))) {
      const clientIP = this.getClientIP(req);
      const pattern = suspiciousPatterns.find(p => p.name === 'DIRECTORY_TRAVERSAL')!;
      
      this.flagSuspiciousActivity(clientIP, pattern, { path });
    }
  }

  private checkUnusualUserAgent(clientIP: string, userAgent: string): void {
    const suspiciousAgents = [
      /bot/i,
      /crawler/i,
      /spider/i,
      /scraper/i,
      /curl/i,
      /wget/i,
      /python/i,
      /java/i,
      /^$/,
    ];

    if (suspiciousAgents.some(pattern => pattern.test(userAgent))) {
      const pattern = suspiciousPatterns.find(p => p.name === 'UNUSUAL_USER_AGENT')!;
      const count = this.activityTracker.getActivityCount(`agent:${clientIP}`, pattern.timeWindow);

      if (count > pattern.threshold) {
        this.flagSuspiciousActivity(clientIP, pattern, { userAgent, count });
      }
    }
  }

  private recordFailedAuth(clientIP: string, path: string): void {
    const activity: ActivityRecord = {
      timestamp: Date.now(),
      type: 'FAILED_AUTH',
      details: { path },
    };

    this.activityTracker.recordActivity(`auth:${clientIP}`, activity);

    const pattern = suspiciousPatterns.find(p => p.name === 'FAILED_LOGINS')!;
    const count = this.activityTracker.getActivityCount(`auth:${clientIP}`, pattern.timeWindow);

    if (count >= pattern.threshold) {
      this.flagSuspiciousActivity(clientIP, pattern, { failedAttempts: count, path });
    }
  }

  private flagSuspiciousActivity(
    clientIP: string,
    pattern: SuspiciousPattern,
    details: any
  ): void {
    // Update suspicious IP record
    const existing = this.suspiciousIPs.get(clientIP);
    const suspiciousRecord: SuspiciousIPRecord = {
      ip: clientIP,
      firstSeen: existing?.firstSeen || Date.now(),
      lastSeen: Date.now(),
      incidents: (existing?.incidents || 0) + 1,
      patterns: [...(existing?.patterns || []), pattern.name],
      severity: this.calculateSeverity(existing?.severity, pattern.severity),
    };

    this.suspiciousIPs.set(clientIP, suspiciousRecord);

    // Log security event
    logSecurityEvent(SecurityEventType.SUSPICIOUS_ACTIVITY, {
      ip: clientIP,
      userAgent: details.userAgent,
      path: details.path,
      method: details.method,
      success: false,
      reason: pattern.name,
      metadata: { pattern: pattern.name, severity: pattern.severity, details },
    });

    // Alert if critical
    if (pattern.severity === 'CRITICAL' || suspiciousRecord.incidents > 10) {
      alertSecurityIncident(
        `Suspicious activity detected: ${pattern.name}`,
        { ip: clientIP, pattern, details, record: suspiciousRecord },
        pattern.severity
      );

      // Auto-block critical threats
      if (pattern.severity === 'CRITICAL') {
        this.blockIP(clientIP, `Critical security threat: ${pattern.name}`);
      }
    }
  }

  private calculateSeverity(
    current?: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL',
    new_severity?: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'
  ): 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' {
    const levels = { LOW: 1, MEDIUM: 2, HIGH: 3, CRITICAL: 4 };
    const currentLevel = current ? levels[current] : 0;
    const newLevel = new_severity ? levels[new_severity] : 0;
    
    const maxLevel = Math.max(currentLevel, newLevel);
    return Object.keys(levels).find(key => levels[key as keyof typeof levels] === maxLevel) as any;
  }

  private blockIP(ip: string, reason: string): void {
    this.blockedIPs.add(ip);
    
    logger.error('IP blocked', { ip, reason });
    
    alertSecurityIncident(
      'IP address blocked',
      { ip, reason },
      'CRITICAL'
    );
  }

  private getClientIP(req: Request): string {
    return (
      req.headers['x-forwarded-for'] as string ||
      req.headers['x-real-ip'] as string ||
      req.connection.remoteAddress ||
      req.socket.remoteAddress ||
      'unknown'
    ).split(',')[0].trim();
  }

  // Public methods for manual security operations
  public getSuspiciousIPs(): SuspiciousIPRecord[] {
    return Array.from(this.suspiciousIPs.values());
  }

  public getBlockedIPs(): string[] {
    return Array.from(this.blockedIPs);
  }

  public unblockIP(ip: string): void {
    this.blockedIPs.delete(ip);
    logger.info('IP unblocked', { ip });
  }

  public clearSuspiciousRecord(ip: string): void {
    this.suspiciousIPs.delete(ip);
    logger.info('Suspicious record cleared', { ip });
  }
}

interface SuspiciousIPRecord {
  ip: string;
  firstSeen: number;
  lastSeen: number;
  incidents: number;
  patterns: string[];
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
}

// Singleton instance
export const securityMonitor = new SecurityMonitor();

// Initialize security monitoring
export const initializeSecurityMonitoring = () => {
  logger.info('Security monitoring system initialized', {
    patterns: suspiciousPatterns.length,
    monitoringEnabled: true,
  });
};