// Main security module - exports all security functionality
export * from './config.js';
export * from './middleware.js';
export * from './errors.js';
export * from './logger.js';
export * from './encryption.js';
export * from './monitoring.js';

import { Express } from 'express';
import {
  helmetMiddleware,
  rateLimitMiddleware,
  slowDownMiddleware,
  corsMiddleware,
  hppMiddleware,
  sanitizeInput,
  securityMonitoring,
  csrfProtection,
} from './middleware.js';
import {
  securityErrorHandler,
  notFoundHandler,
  setupGlobalErrorHandlers,
} from './errors.js';
import { initializeLogging } from './logger.js';
import { initializeEncryption } from './encryption.js';
import { initializeSecurityMonitoring, securityMonitor } from './monitoring.js';
import { logger } from './logger.js';

// Initialize all security systems
export const initializeSecurity = async (): Promise<void> => {
  try {
    // Initialize logging first
    await initializeLogging();
    
    // Initialize encryption system
    initializeEncryption();
    
    // Initialize security monitoring
    initializeSecurityMonitoring();
    
    // Setup global error handlers
    setupGlobalErrorHandlers();
    
    logger.info('Security infrastructure initialized successfully');
  } catch (error) {
    logger.error('Failed to initialize security infrastructure', { error });
    throw error;
  }
};

// Apply security middleware to Express app
export const applySecurityMiddleware = (app: Express): void => {
  try {
    // Trust proxy for accurate IP addresses (important for rate limiting)
    app.set('trust proxy', 1);
    
    // Security headers (must be first)
    app.use(helmetMiddleware);
    
    // CORS protection
    app.use(corsMiddleware);
    
    // Rate limiting and slow down
    app.use(rateLimitMiddleware);
    app.use(slowDownMiddleware);
    
    // HTTP Parameter Pollution protection
    app.use(hppMiddleware);
    
    // Input sanitization
    app.use(sanitizeInput);
    
    // Security monitoring
    app.use(securityMonitor.monitor);
    
    // CSRF protection (for non-API routes)
    app.use(csrfProtection);
    
    // Security monitoring middleware
    app.use(securityMonitoring);
    
    logger.info('Security middleware applied successfully');
  } catch (error) {
    logger.error('Failed to apply security middleware', { error });
    throw error;
  }
};

// Apply error handling middleware (must be last)
export const applyErrorHandling = (app: Express): void => {
  try {
    // 404 handler
    app.use(notFoundHandler);
    
    // Global error handler (must be last)
    app.use(securityErrorHandler);
    
    logger.info('Error handling middleware applied successfully');
  } catch (error) {
    logger.error('Failed to apply error handling middleware', { error });
    throw error;
  }
};

// Security health check
export const getSecurityStatus = () => {
  return {
    timestamp: new Date().toISOString(),
    status: 'operational',
    components: {
      logging: 'operational',
      encryption: 'operational',
      monitoring: 'operational',
      rateLimit: 'operational',
      errorHandling: 'operational',
    },
    metrics: {
      suspiciousIPs: securityMonitor.getSuspiciousIPs().length,
      blockedIPs: securityMonitor.getBlockedIPs().length,
    },
  };
};

// Security configuration endpoint (for admin use)
export const getSecurityConfig = () => {
  return {
    rateLimiting: {
      enabled: true,
      windowMs: '15 minutes',
      maxRequests: 100,
    },
    monitoring: {
      enabled: true,
      patterns: 6,
      autoBlock: true,
    },
    encryption: {
      enabled: true,
      algorithm: 'aes-256-gcm',
    },
    headers: {
      helmet: true,
      csp: true,
      hsts: true,
    },
  };
};