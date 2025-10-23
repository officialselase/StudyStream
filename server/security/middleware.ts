import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import slowDown from 'express-slow-down';
import { body, validationResult, ValidationChain } from 'express-validator';
import hpp from 'hpp';
import cors from 'cors';
import { Request, Response, NextFunction } from 'express';
import { getSecurityConfig } from './config.js';
import { logger } from './logger.js';
import { SecurityError, ValidationError } from './errors.js';

const securityConfig = getSecurityConfig();

// Helmet configuration for security headers
export const helmetMiddleware = helmet({
  contentSecurityPolicy: {
    directives: securityConfig.csp.directives,
    reportOnly: process.env.NODE_ENV !== 'production',
  },
  hsts: {
    maxAge: 31536000, // 1 year
    includeSubDomains: true,
    preload: true,
  },
  noSniff: true,
  frameguard: { action: 'deny' },
  xssFilter: true,
  referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
  crossOriginEmbedderPolicy: false, // Disable for development compatibility
});

// Rate limiting middleware
export const rateLimitMiddleware = rateLimit({
  windowMs: securityConfig.rateLimiting.windowMs,
  max: securityConfig.rateLimiting.maxRequests,
  message: {
    error: 'Too many requests from this IP, please try again later.',
    code: 'RATE_LIMITED',
    retryAfter: Math.ceil(securityConfig.rateLimiting.windowMs / 1000),
  },
  standardHeaders: securityConfig.rateLimiting.standardHeaders,
  legacyHeaders: securityConfig.rateLimiting.legacyHeaders,
  skipSuccessfulRequests: securityConfig.rateLimiting.skipSuccessfulRequests,
  // Remove custom keyGenerator to use default IP-based limiting
  handler: (req: Request, res: Response) => {
    logger.warn('Rate limit exceeded', {
      ip: req.ip,
      userAgent: req.get('User-Agent'),
      path: req.path,
      method: req.method,
    });
    
    res.status(429).json({
      error: 'Too many requests from this IP, please try again later.',
      code: 'RATE_LIMITED',
      retryAfter: Math.ceil(securityConfig.rateLimiting.windowMs / 1000),
    });
  },
});

// Slow down middleware for additional protection
export const slowDownMiddleware = slowDown({
  windowMs: 15 * 60 * 1000, // 15 minutes
  delayAfter: 50, // Allow 50 requests per windowMs without delay
  delayMs: () => 500, // Add 500ms delay per request after delayAfter
  maxDelayMs: 20000, // Maximum delay of 20 seconds
  validate: { delayMs: false }, // Disable warning
});

// CORS middleware
export const corsMiddleware = cors({
  origin: securityConfig.cors.origin,
  credentials: securityConfig.cors.credentials,
  optionsSuccessStatus: securityConfig.cors.optionsSuccessStatus,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: [
    'Origin',
    'X-Requested-With',
    'Content-Type',
    'Accept',
    'Authorization',
    'X-CSRF-Token',
  ],
});

// HTTP Parameter Pollution protection
export const hppMiddleware = hpp({
  whitelist: ['tags', 'categories'], // Allow arrays for these parameters
});

// Input sanitization middleware
export const sanitizeInput = (req: Request, res: Response, next: NextFunction) => {
  // Sanitize request body
  if (req.body && typeof req.body === 'object') {
    req.body = sanitizeObject(req.body);
  }
  
  // Sanitize query parameters
  if (req.query && typeof req.query === 'object') {
    req.query = sanitizeObject(req.query);
  }
  
  // Sanitize URL parameters
  if (req.params && typeof req.params === 'object') {
    req.params = sanitizeObject(req.params);
  }
  
  next();
};

// Recursive object sanitization
function sanitizeObject(obj: any): any {
  if (obj === null || obj === undefined) {
    return obj;
  }
  
  if (typeof obj === 'string') {
    // Remove potential XSS vectors
    return obj
      .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
      .replace(/javascript:/gi, '')
      .replace(/on\w+\s*=/gi, '')
      .trim();
  }
  
  if (Array.isArray(obj)) {
    return obj.map(sanitizeObject);
  }
  
  if (typeof obj === 'object') {
    const sanitized: any = {};
    for (const [key, value] of Object.entries(obj)) {
      // Sanitize key names
      const cleanKey = key.replace(/[^\w\-_.]/g, '');
      if (cleanKey) {
        sanitized[cleanKey] = sanitizeObject(value);
      }
    }
    return sanitized;
  }
  
  return obj;
}

// Validation error handler
export const handleValidationErrors = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    const validationError = new ValidationError('Validation failed', errors.array());
    logger.warn('Validation error', {
      path: req.path,
      method: req.method,
      errors: errors.array(),
      ip: req.ip,
    });
    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      code: 'VALIDATION_ERROR',
      details: errors.array(),
    });
  }
  next();
};

// Common validation chains
export const validateUser = [
  body('username')
    .isLength({ min: 3, max: 50 })
    .matches(/^[a-zA-Z0-9_-]+$/)
    .withMessage('Username must be 3-50 characters and contain only letters, numbers, underscores, and hyphens'),
  body('displayName')
    .optional()
    .isLength({ min: 1, max: 100 })
    .withMessage('Display name must be 1-100 characters'),
  body('email')
    .optional()
    .isEmail()
    .normalizeEmail()
    .withMessage('Must be a valid email address'),
];

export const validateForumPost = [
  body('title')
    .isLength({ min: 5, max: 200 })
    .withMessage('Title must be 5-200 characters'),
  body('content')
    .isLength({ min: 10, max: 10000 })
    .withMessage('Content must be 10-10000 characters'),
  body('categoryId')
    .isUUID()
    .withMessage('Category ID must be a valid UUID'),
  body('authorId')
    .isUUID()
    .withMessage('Author ID must be a valid UUID'),
];

export const validateForumReply = [
  body('content')
    .isLength({ min: 1, max: 5000 })
    .withMessage('Reply content must be 1-5000 characters'),
  body('postId')
    .isUUID()
    .withMessage('Post ID must be a valid UUID'),
  body('authorId')
    .isUUID()
    .withMessage('Author ID must be a valid UUID'),
];

// Security monitoring middleware
export const securityMonitoring = (req: Request, res: Response, next: NextFunction) => {
  const startTime = Date.now();
  
  // Log security-relevant request information
  logger.info('Request received', {
    method: req.method,
    path: req.path,
    ip: req.ip,
    userAgent: req.get('User-Agent'),
    referer: req.get('Referer'),
    timestamp: new Date().toISOString(),
  });
  
  // Monitor response
  res.on('finish', () => {
    const duration = Date.now() - startTime;
    const logLevel = res.statusCode >= 400 ? 'warn' : 'info';
    
    logger[logLevel]('Request completed', {
      method: req.method,
      path: req.path,
      statusCode: res.statusCode,
      duration,
      ip: req.ip,
      timestamp: new Date().toISOString(),
    });
    
    // Alert on suspicious activity
    if (res.statusCode === 401 || res.statusCode === 403) {
      logger.warn('Unauthorized access attempt', {
        method: req.method,
        path: req.path,
        ip: req.ip,
        userAgent: req.get('User-Agent'),
        timestamp: new Date().toISOString(),
      });
    }
  });
  
  next();
};

// CSRF protection middleware (placeholder for future implementation)
export const csrfProtection = (req: Request, res: Response, next: NextFunction) => {
  // Skip CSRF for GET requests and API endpoints in development
  if (req.method === 'GET' || process.env.NODE_ENV !== 'production') {
    return next();
  }
  
  // TODO: Implement proper CSRF token validation
  // For now, just log and continue
  logger.info('CSRF check (placeholder)', {
    method: req.method,
    path: req.path,
    ip: req.ip,
  });
  
  next();
};