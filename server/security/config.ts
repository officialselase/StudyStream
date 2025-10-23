import { z } from "zod";

// Security configuration schema
export const securityConfigSchema = z.object({
  // Rate limiting configuration
  rateLimiting: z.object({
    windowMs: z.number().default(15 * 60 * 1000), // 15 minutes
    maxRequests: z.number().default(100),
    skipSuccessfulRequests: z.boolean().default(false),
    standardHeaders: z.boolean().default(true),
    legacyHeaders: z.boolean().default(false),
  }),
  
  // Authentication configuration
  authentication: z.object({
    sessionSecret: z.string().min(32),
    sessionMaxAge: z.number().default(30 * 60 * 1000), // 30 minutes
    maxLoginAttempts: z.number().default(5),
    lockoutDuration: z.number().default(15 * 60 * 1000), // 15 minutes
    passwordMinLength: z.number().default(12),
    mfaRequired: z.boolean().default(false),
  }),
  
  // CORS configuration
  cors: z.object({
    origin: z.union([z.string(), z.array(z.string()), z.boolean()]).default(false),
    credentials: z.boolean().default(true),
    optionsSuccessStatus: z.number().default(200),
  }),
  
  // Content Security Policy
  csp: z.object({
    directives: z.object({
      defaultSrc: z.array(z.string()).default(["'self'"]),
      scriptSrc: z.array(z.string()).default(["'self'", "'unsafe-inline'"]),
      styleSrc: z.array(z.string()).default(["'self'", "'unsafe-inline'"]),
      imgSrc: z.array(z.string()).default(["'self'", "data:", "https:"]),
      connectSrc: z.array(z.string()).default(["'self'"]),
      fontSrc: z.array(z.string()).default(["'self'"]),
      objectSrc: z.array(z.string()).default(["'none'"]),
      mediaSrc: z.array(z.string()).default(["'self'"]),
      frameSrc: z.array(z.string()).default(["'none'"]),
    }),
  }),
  
  // Encryption configuration
  encryption: z.object({
    algorithm: z.string().default('aes-256-gcm'),
    keyLength: z.number().default(32),
    ivLength: z.number().default(16),
    tagLength: z.number().default(16),
  }),
});

export type SecurityConfig = z.infer<typeof securityConfigSchema>;

// Default security configuration
export const defaultSecurityConfig: SecurityConfig = {
  rateLimiting: {
    windowMs: 15 * 60 * 1000, // 15 minutes
    maxRequests: 100,
    skipSuccessfulRequests: false,
    standardHeaders: true,
    legacyHeaders: false,
  },
  authentication: {
    sessionSecret: process.env.SESSION_SECRET || 'your-super-secret-session-key-change-this-in-production',
    sessionMaxAge: 30 * 60 * 1000, // 30 minutes
    maxLoginAttempts: 5,
    lockoutDuration: 15 * 60 * 1000, // 15 minutes
    passwordMinLength: 12,
    mfaRequired: false,
  },
  cors: {
    origin: process.env.NODE_ENV === 'production' ? false : true,
    credentials: true,
    optionsSuccessStatus: 200,
  },
  csp: {
    directives: {
      defaultSrc: ["'self'"],
      scriptSrc: ["'self'", "'unsafe-inline'", "'unsafe-eval'"],
      styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
      imgSrc: ["'self'", "data:", "https:", "blob:"],
      connectSrc: ["'self'", "ws:", "wss:"],
      fontSrc: ["'self'", "https://fonts.gstatic.com"],
      objectSrc: ["'none'"],
      mediaSrc: ["'self'"],
      frameSrc: ["'none'"],
    },
  },
  encryption: {
    algorithm: 'aes-256-gcm',
    keyLength: 32,
    ivLength: 16,
    tagLength: 16,
  },
};

// Environment-based configuration
export function getSecurityConfig(): SecurityConfig {
  const config = { ...defaultSecurityConfig };
  
  // Override with environment variables
  if (process.env.SESSION_SECRET) {
    config.authentication.sessionSecret = process.env.SESSION_SECRET;
  }
  
  if (process.env.NODE_ENV === 'production') {
    // Production-specific security settings
    config.rateLimiting.maxRequests = 50; // Stricter rate limiting
    config.authentication.sessionMaxAge = 15 * 60 * 1000; // Shorter sessions
    config.cors.origin = process.env.ALLOWED_ORIGINS?.split(',') || false;
    
    // Stricter CSP for production
    config.csp.directives.scriptSrc = ["'self'"];
    config.csp.directives.styleSrc = ["'self'", "https://fonts.googleapis.com"];
  }
  
  return securityConfigSchema.parse(config);
}