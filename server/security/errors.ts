import { Request, Response, NextFunction } from 'express';
import { logger } from './logger.js';

// Custom error classes
export class SecurityError extends Error {
  public readonly statusCode: number;
  public readonly code: string;
  public readonly isOperational: boolean;
  public readonly timestamp: Date;
  public readonly requestId?: string;

  constructor(
    message: string,
    statusCode: number = 500,
    code: string = 'SECURITY_ERROR',
    isOperational: boolean = true
  ) {
    super(message);
    this.name = 'SecurityError';
    this.statusCode = statusCode;
    this.code = code;
    this.isOperational = isOperational;
    this.timestamp = new Date();
    
    Error.captureStackTrace(this, this.constructor);
  }
}

export class ValidationError extends SecurityError {
  public readonly details: any[];

  constructor(message: string, details: any[] = []) {
    super(message, 400, 'VALIDATION_ERROR');
    this.name = 'ValidationError';
    this.details = details;
  }
}

export class AuthenticationError extends SecurityError {
  constructor(message: string = 'Authentication failed') {
    super(message, 401, 'AUTHENTICATION_ERROR');
    this.name = 'AuthenticationError';
  }
}

export class AuthorizationError extends SecurityError {
  constructor(message: string = 'Access denied') {
    super(message, 403, 'AUTHORIZATION_ERROR');
    this.name = 'AuthorizationError';
  }
}

export class RateLimitError extends SecurityError {
  public readonly retryAfter: number;

  constructor(message: string = 'Rate limit exceeded', retryAfter: number = 60) {
    super(message, 429, 'RATE_LIMITED');
    this.name = 'RateLimitError';
    this.retryAfter = retryAfter;
  }
}

export class InputValidationError extends SecurityError {
  constructor(message: string = 'Invalid input detected') {
    super(message, 400, 'INVALID_INPUT');
    this.name = 'InputValidationError';
  }
}

// Security-focused error handler
export const securityErrorHandler = (
  error: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  // Generate unique request ID for tracking
  const requestId = req.headers['x-request-id'] as string || generateRequestId();
  
  // Log the error with security context
  const errorContext = {
    requestId,
    method: req.method,
    path: req.path,
    ip: req.ip,
    userAgent: req.get('User-Agent'),
    timestamp: new Date().toISOString(),
    error: {
      name: error.name,
      message: error.message,
      stack: error.stack,
    },
  };

  if (error instanceof SecurityError) {
    // Log security errors with appropriate level
    const logLevel = error.statusCode >= 500 ? 'error' : 'warn';
    logger[logLevel]('Security error occurred', errorContext);

    // Return sanitized error response
    return res.status(error.statusCode).json({
      success: false,
      error: sanitizeErrorMessage(error.message, error.statusCode),
      code: error.code,
      requestId,
      timestamp: error.timestamp.toISOString(),
      ...(error instanceof ValidationError && { details: error.details }),
      ...(error instanceof RateLimitError && { retryAfter: error.retryAfter }),
    });
  }

  // Handle unexpected errors
  logger.error('Unexpected error occurred', errorContext);

  // Don't expose internal error details in production
  const isDevelopment = process.env.NODE_ENV !== 'production';
  const errorMessage = isDevelopment 
    ? error.message 
    : 'An unexpected error occurred';

  res.status(500).json({
    success: false,
    error: errorMessage,
    code: 'INTERNAL_ERROR',
    requestId,
    timestamp: new Date().toISOString(),
    ...(isDevelopment && { stack: error.stack }),
  });
};

// Sanitize error messages to prevent information disclosure
function sanitizeErrorMessage(message: string, statusCode: number): string {
  // In production, use generic messages for security errors
  if (process.env.NODE_ENV === 'production') {
    switch (statusCode) {
      case 401:
        return 'Authentication required';
      case 403:
        return 'Access denied';
      case 404:
        return 'Resource not found';
      case 429:
        return 'Too many requests';
      case 500:
        return 'Internal server error';
      default:
        return 'An error occurred';
    }
  }
  
  // In development, return the actual message but sanitized
  return message
    .replace(/password/gi, '[REDACTED]')
    .replace(/token/gi, '[REDACTED]')
    .replace(/secret/gi, '[REDACTED]')
    .replace(/key/gi, '[REDACTED]');
}

// Generate unique request ID
function generateRequestId(): string {
  return `req_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// Async error wrapper for route handlers
export const asyncErrorHandler = (fn: Function) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

// 404 handler
export const notFoundHandler = (req: Request, res: Response, next: NextFunction) => {
  const error = new SecurityError(
    `Route ${req.method} ${req.path} not found`,
    404,
    'NOT_FOUND'
  );
  next(error);
};

// Unhandled rejection and exception handlers
export const setupGlobalErrorHandlers = () => {
  process.on('unhandledRejection', (reason: any, promise: Promise<any>) => {
    logger.error('Unhandled Promise Rejection', {
      reason: reason?.message || reason,
      stack: reason?.stack,
      promise: promise.toString(),
    });
    
    // Graceful shutdown in production
    if (process.env.NODE_ENV === 'production') {
      process.exit(1);
    }
  });

  process.on('uncaughtException', (error: Error) => {
    logger.error('Uncaught Exception', {
      message: error.message,
      stack: error.stack,
    });
    
    // Graceful shutdown
    process.exit(1);
  });
};

// Security incident alerting (placeholder for future implementation)
export const alertSecurityIncident = (
  type: string,
  details: any,
  severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL' = 'MEDIUM'
) => {
  logger.error('Security incident detected', {
    type,
    severity,
    details,
    timestamp: new Date().toISOString(),
  });
  
  // TODO: Implement actual alerting mechanism (email, Slack, etc.)
  if (severity === 'CRITICAL') {
    console.error(`🚨 CRITICAL SECURITY INCIDENT: ${type}`, details);
  }
};