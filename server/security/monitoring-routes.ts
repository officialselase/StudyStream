import { Router, Request, Response } from 'express';
import { body, param, validationResult } from 'express-validator';
import { securityMonitoringService } from './monitoring-service.js';
import { authenticateUser } from '../auth/auth-middleware.js';
import { logger } from './logger.js';
import { ValidationError, AuthorizationError } from './errors.js';
import { asyncErrorHandler } from './errors.js';

const router = Router();

// Middleware to check admin permissions (placeholder - implement proper role checking)
const requireAdmin = (req: Request, res: Response, next: Function) => {
  // TODO: Implement proper admin role checking
  if (!req.user) {
    throw new AuthorizationError('Authentication required');
  }
  
  // For now, allow all authenticated users to access monitoring
  // In production, check for admin role
  next();
};

// Handle validation errors
const handleValidationErrors = (req: Request, res: Response, next: Function) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      error: 'Validation failed',
      code: 'VALIDATION_ERROR',
      details: errors.array(),
    });
  }
  next();
};

// GET /security/dashboard - Get security dashboard data
router.get('/dashboard',
  authenticateUser,
  requireAdmin,
  asyncErrorHandler(async (req: Request, res: Response) => {
    const dashboard = await securityMonitoringService.getSecurityDashboard();

    res.json({
      success: true,
      dashboard,
    });
  })
);

// GET /security/metrics - Get current security metrics
router.get('/metrics',
  authenticateUser,
  requireAdmin,
  asyncErrorHandler(async (req: Request, res: Response) => {
    const metrics = await securityMonitoringService.getSecurityMetrics();

    res.json({
      success: true,
      metrics,
    });
  })
);

export { router as monitoringRoutes };