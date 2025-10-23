import winston from 'winston';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Custom log format for security events
const securityLogFormat = winston.format.combine(
  winston.format.timestamp({
    format: 'YYYY-MM-DD HH:mm:ss.SSS'
  }),
  winston.format.errors({ stack: true }),
  winston.format.json(),
  winston.format.printf(({ timestamp, level, message, ...meta }) => {
    const logEntry: any = {
      timestamp,
      level: level.toUpperCase(),
      message,
      ...meta,
    };
    
    // Add security context if available
    if (meta.ip || meta.userAgent || meta.method) {
      logEntry.security = {
        ip: meta.ip,
        userAgent: meta.userAgent,
        method: meta.method,
        path: meta.path,
      };
    }
    
    return JSON.stringify(logEntry);
  })
);

// Create logs directory if it doesn't exist
const logsDir = path.join(process.cwd(), 'logs');

// Winston logger configuration
export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: securityLogFormat,
  defaultMeta: {
    service: 'cancer-support-platform',
    environment: process.env.NODE_ENV || 'development',
  },
  transports: [
    // Console transport for development
    new winston.transports.Console({
      format: winston.format.combine(
        winston.format.colorize(),
        winston.format.simple(),
        winston.format.printf(({ timestamp, level, message, ...meta }) => {
          const metaStr = Object.keys(meta).length ? JSON.stringify(meta, null, 2) : '';
          return `${timestamp} [${level}]: ${message} ${metaStr}`;
        })
      ),
    }),
    
    // File transport for all logs
    new winston.transports.File({
      filename: path.join(logsDir, 'application.log'),
      maxsize: 10 * 1024 * 1024, // 10MB
      maxFiles: 5,
      tailable: true,
    }),
    
    // Separate file for error logs
    new winston.transports.File({
      filename: path.join(logsDir, 'error.log'),
      level: 'error',
      maxsize: 10 * 1024 * 1024, // 10MB
      maxFiles: 5,
      tailable: true,
    }),
    
    // Security-specific log file
    new winston.transports.File({
      filename: path.join(logsDir, 'security.log'),
      level: 'warn',
      maxsize: 10 * 1024 * 1024, // 10MB
      maxFiles: 10, // Keep more security logs
      tailable: true,
    }),
  ],
  
  // Handle exceptions and rejections
  exceptionHandlers: [
    new winston.transports.File({
      filename: path.join(logsDir, 'exceptions.log'),
      maxsize: 10 * 1024 * 1024,
      maxFiles: 3,
    }),
  ],
  
  rejectionHandlers: [
    new winston.transports.File({
      filename: path.join(logsDir, 'rejections.log'),
      maxsize: 10 * 1024 * 1024,
      maxFiles: 3,
    }),
  ],
});

// Security audit logger for sensitive operations
export const auditLogger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json(),
    winston.format.printf(({ timestamp, level, message, ...meta }) => {
      return JSON.stringify({
        timestamp,
        level: 'AUDIT',
        message,
        ...meta,
        auditTrail: true,
      });
    })
  ),
  transports: [
    new winston.transports.File({
      filename: path.join(logsDir, 'audit.log'),
      maxsize: 50 * 1024 * 1024, // 50MB for audit logs
      maxFiles: 20, // Keep extensive audit history
      tailable: true,
    }),
  ],
});

// Performance logger for monitoring
export const performanceLogger = winston.createLogger({
  level: 'info',
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.json()
  ),
  transports: [
    new winston.transports.File({
      filename: path.join(logsDir, 'performance.log'),
      maxsize: 25 * 1024 * 1024, // 25MB
      maxFiles: 5,
      tailable: true,
    }),
  ],
});

// Security event types for structured logging
export enum SecurityEventType {
  LOGIN_ATTEMPT = 'LOGIN_ATTEMPT',
  LOGIN_SUCCESS = 'LOGIN_SUCCESS',
  LOGIN_FAILURE = 'LOGIN_FAILURE',
  LOGOUT = 'LOGOUT',
  ACCOUNT_LOCKED = 'ACCOUNT_LOCKED',
  PASSWORD_CHANGE = 'PASSWORD_CHANGE',
  MFA_ENABLED = 'MFA_ENABLED',
  MFA_DISABLED = 'MFA_DISABLED',
  SUSPICIOUS_ACTIVITY = 'SUSPICIOUS_ACTIVITY',
  RATE_LIMIT_EXCEEDED = 'RATE_LIMIT_EXCEEDED',
  UNAUTHORIZED_ACCESS = 'UNAUTHORIZED_ACCESS',
  DATA_ACCESS = 'DATA_ACCESS',
  DATA_MODIFICATION = 'DATA_MODIFICATION',
  SECURITY_SCAN = 'SECURITY_SCAN',
  INTRUSION_ATTEMPT = 'INTRUSION_ATTEMPT',
}

// Structured security logging functions
export const logSecurityEvent = (
  eventType: SecurityEventType,
  details: {
    userId?: string;
    ip?: string;
    userAgent?: string;
    path?: string;
    method?: string;
    success?: boolean;
    reason?: string;
    metadata?: any;
  }
) => {
  auditLogger.info('Security event', {
    eventType,
    ...details,
    timestamp: new Date().toISOString(),
  });
};

export const logDataAccess = (
  operation: 'READ' | 'write' | 'delete',
  resource: string,
  details: {
    userId?: string;
    ip?: string;
    recordId?: string;
    fields?: string[];
    success?: boolean;
    reason?: string;
  }
) => {
  auditLogger.info('Data access', {
    operation,
    resource,
    ...details,
    timestamp: new Date().toISOString(),
  });
};

export const logPerformanceMetric = (
  metric: string,
  value: number,
  unit: string,
  details?: any
) => {
  performanceLogger.info('Performance metric', {
    metric,
    value,
    unit,
    ...details,
    timestamp: new Date().toISOString(),
  });
};

// Log rotation and cleanup
export const setupLogRotation = () => {
  // Winston handles log rotation automatically with maxsize and maxFiles
  // Additional cleanup can be implemented here if needed
  
  logger.info('Log rotation configured', {
    logsDirectory: logsDir,
    maxFileSize: '10MB',
    maxFiles: 5,
  });
};

// Initialize logging system
export const initializeLogging = async () => {
  // Ensure logs directory exists
  try {
    const fs = await import('fs');
    if (!fs.existsSync(logsDir)) {
      fs.mkdirSync(logsDir, { recursive: true });
    }
  } catch (error) {
    console.error('Failed to create logs directory:', error);
  }
  
  setupLogRotation();
  
  logger.info('Logging system initialized', {
    logLevel: logger.level,
    environment: process.env.NODE_ENV,
    logsDirectory: logsDir,
  });
};

// Export default logger
export default logger;