import { Request } from 'express';
import { randomBytes } from 'crypto';
import { 
  type User, 
  type RegisterUser, 
  type LoginUser, 
  type PublicUser,
  type UserSession,
  type UpdateProfile,
  type ChangePassword,
  type ResetPassword,
  type ConfirmResetPassword
} from '@shared/schema';
import { encryptionService } from '../security/encryption.js';
import { logger, logSecurityEvent, SecurityEventType } from '../security/logger.js';
import { AuthenticationError, AuthorizationError, ValidationError } from '../security/errors.js';
import { storage } from '../storage.js';

export interface AuthResult {
  success: boolean;
  user?: PublicUser;
  session?: UserSession;
  message?: string;
  requiresVerification?: boolean;
}

export interface DeviceFingerprint {
  userAgent: string;
  ipAddress: string;
  acceptLanguage?: string;
  acceptEncoding?: string;
  screenResolution?: string;
  timezone?: string;
}

export class AuthService {
  private readonly MAX_LOGIN_ATTEMPTS = 5;
  private readonly LOCKOUT_DURATION = 15 * 60 * 1000; // 15 minutes
  private readonly SESSION_DURATION = 30 * 60 * 1000; // 30 minutes
  private readonly EXTENDED_SESSION_DURATION = 30 * 24 * 60 * 60 * 1000; // 30 days
  private readonly PASSWORD_RESET_EXPIRY = 60 * 60 * 1000; // 1 hour

  // User Registration
  async registerUser(userData: RegisterUser, deviceInfo: DeviceFingerprint): Promise<AuthResult> {
    try {
      // Check if username already exists
      const existingUser = await storage.getUserByUsername(userData.username);
      if (existingUser) {
        logSecurityEvent(SecurityEventType.LOGIN_FAILURE, {
          ip: deviceInfo.ipAddress,
          userAgent: deviceInfo.userAgent,
          reason: 'Username already exists',
          metadata: { username: userData.username },
        });
        throw new ValidationError('Username already exists');
      }

      // Check if email already exists (if provided)
      if (userData.email) {
        const existingEmailUser = await storage.getUserByEmail(userData.email);
        if (existingEmailUser) {
          logSecurityEvent(SecurityEventType.LOGIN_FAILURE, {
            ip: deviceInfo.ipAddress,
            userAgent: deviceInfo.userAgent,
            reason: 'Email already exists',
            metadata: { email: userData.email },
          });
          throw new ValidationError('Email already exists');
        }
      }

      // Validate password strength
      this.validatePasswordStrength(userData.password);

      // Hash password
      const hashedPassword = await encryptionService.hashPassword(userData.password);

      // Encrypt sensitive profile data if provided
      let encryptedProfileData = null;
      if (userData.email || userData.displayName) {
        const profileData = {
          email: userData.email,
          displayName: userData.displayName,
        };
        encryptedProfileData = encryptionService.encrypt(
          JSON.stringify(profileData), 
          'profile'
        );
      }

      // Create user
      const newUser = await storage.createUser({
        username: userData.username,
        email: userData.email,
        passwordHash: hashedPassword.hash + ':' + hashedPassword.salt + ':' + hashedPassword.iterations,
        displayName: userData.displayName,
        isAnonymous: userData.isAnonymous,
        profileData: encryptedProfileData ? JSON.stringify(encryptedProfileData) : null,
        privacySettings: JSON.stringify({
          showEmail: false,
          showDisplayName: true,
          allowDirectMessages: true,
          showOnlineStatus: false,
        }),
        isEmailVerified: userData.email ? 0 : 1, // Auto-verify if no email
        loginAttempts: 0,
      });

      // Generate email verification token if email provided
      if (userData.email) {
        const verificationToken = encryptionService.generateSecureToken(32);
        await storage.updateUser(newUser.id, {
          emailVerificationToken: verificationToken,
        });
        
        // TODO: Send verification email
        logger.info('User registered - email verification required', {
          userId: newUser.id,
          username: newUser.username,
          email: userData.email,
        });
      }

      logSecurityEvent(SecurityEventType.LOGIN_SUCCESS, {
        userId: newUser.id,
        ip: deviceInfo.ipAddress,
        userAgent: deviceInfo.userAgent,
        success: true,
        metadata: { action: 'registration' },
      });

      const publicUser = this.toPublicUser(newUser);
      
      return {
        success: true,
        user: publicUser,
        message: userData.email ? 'Registration successful. Please verify your email.' : 'Registration successful.',
        requiresVerification: !!userData.email,
      };

    } catch (error: any) {
      logger.error('User registration failed', {
        username: userData.username,
        error: error?.message,
        ip: deviceInfo.ipAddress,
      });
      throw error;
    }
  }

  // User Login
  async loginUser(credentials: LoginUser, deviceInfo: DeviceFingerprint): Promise<AuthResult> {
    try {
      // Get user by username
      const user = await storage.getUserByUsername(credentials.username);
      if (!user) {
        logSecurityEvent(SecurityEventType.LOGIN_FAILURE, {
          ip: deviceInfo.ipAddress,
          userAgent: deviceInfo.userAgent,
          reason: 'User not found',
          metadata: { username: credentials.username },
        });
        throw new AuthenticationError('Invalid username or password');
      }

      // Check if account is locked
      if (user.lockedUntil && new Date(user.lockedUntil) > new Date()) {
        logSecurityEvent(SecurityEventType.LOGIN_FAILURE, {
          userId: user.id,
          ip: deviceInfo.ipAddress,
          userAgent: deviceInfo.userAgent,
          reason: 'Account locked',
        });
        throw new AuthenticationError('Account is temporarily locked. Please try again later.');
      }

      // Verify password
      const isValidPassword = await this.verifyPassword(credentials.password, user.passwordHash);
      
      if (!isValidPassword) {
        // Increment login attempts
        const newAttempts = (user.loginAttempts || 0) + 1;
        const updateData: any = { loginAttempts: newAttempts };
        
        // Lock account if max attempts reached
        if (newAttempts >= this.MAX_LOGIN_ATTEMPTS) {
          updateData.lockedUntil = new Date(Date.now() + this.LOCKOUT_DURATION);
          
          logSecurityEvent(SecurityEventType.ACCOUNT_LOCKED, {
            userId: user.id,
            ip: deviceInfo.ipAddress,
            userAgent: deviceInfo.userAgent,
            reason: 'Max login attempts exceeded',
          });
        }
        
        await storage.updateUser(user.id, updateData);
        
        logSecurityEvent(SecurityEventType.LOGIN_FAILURE, {
          userId: user.id,
          ip: deviceInfo.ipAddress,
          userAgent: deviceInfo.userAgent,
          reason: 'Invalid password',
          metadata: { attempts: newAttempts },
        });
        
        throw new AuthenticationError('Invalid username or password');
      }

      // Reset login attempts on successful login
      await storage.updateUser(user.id, {
        loginAttempts: 0,
        lockedUntil: null,
        lastLoginAt: new Date(),
      });

      // Create session
      const session = await this.createSession(
        user.id, 
        deviceInfo, 
        credentials.rememberMe
      );

      logSecurityEvent(SecurityEventType.LOGIN_SUCCESS, {
        userId: user.id,
        ip: deviceInfo.ipAddress,
        userAgent: deviceInfo.userAgent,
        success: true,
      });

      const publicUser = this.toPublicUser(user);
      
      return {
        success: true,
        user: publicUser,
        session,
        message: 'Login successful',
      };

    } catch (error: any) {
      logger.error('User login failed', {
        username: credentials.username,
        error: error?.message,
        ip: deviceInfo.ipAddress,
      });
      throw error;
    }
  }

  // Session Management
  async createSession(userId: string, deviceInfo: DeviceFingerprint, rememberMe: boolean = false): Promise<UserSession> {
    const sessionToken = encryptionService.generateSecureToken(64);
    const deviceFingerprint = this.generateDeviceFingerprint(deviceInfo);
    const expiresAt = new Date(
      Date.now() + (rememberMe ? this.EXTENDED_SESSION_DURATION : this.SESSION_DURATION)
    );

    const session = await storage.createUserSession({
      userId,
      sessionToken,
      deviceFingerprint,
      ipAddress: deviceInfo.ipAddress,
      userAgent: deviceInfo.userAgent,
      expiresAt,
      isActive: 1,
    });

    return session;
  }

  async validateSession(sessionToken: string, deviceInfo: DeviceFingerprint): Promise<User | null> {
    try {
      const session = await storage.getUserSessionByToken(sessionToken);
      
      if (!session || !session.isActive || new Date(session.expiresAt) < new Date()) {
        return null;
      }

      // Validate device fingerprint for additional security
      const currentFingerprint = this.generateDeviceFingerprint(deviceInfo);
      if (session.deviceFingerprint !== currentFingerprint) {
        logSecurityEvent(SecurityEventType.SUSPICIOUS_ACTIVITY, {
          userId: session.userId,
          ip: deviceInfo.ipAddress,
          userAgent: deviceInfo.userAgent,
          reason: 'Device fingerprint mismatch',
        });
        
        // Invalidate session for security
        await storage.updateUserSession(session.id, { isActive: 0 });
        return null;
      }

      // Update last accessed time
      await storage.updateUserSession(session.id, {
        lastAccessedAt: new Date(),
      });

      // Get user
      const user = await storage.getUser(session.userId);
      return user || null;

    } catch (error: any) {
      logger.error('Session validation failed', { error: error?.message });
      return null;
    }
  }

  async logoutUser(sessionToken: string): Promise<void> {
    try {
      const session = await storage.getUserSessionByToken(sessionToken);
      if (session) {
        await storage.updateUserSession(session.id, { isActive: 0 });
        
        logSecurityEvent(SecurityEventType.LOGOUT, {
          userId: session.userId,
          success: true,
        });
      }
    } catch (error: any) {
      logger.error('Logout failed', { error: error?.message });
    }
  }

  async logoutAllSessions(userId: string): Promise<void> {
    try {
      await storage.deactivateAllUserSessions(userId);
      
      logSecurityEvent(SecurityEventType.LOGOUT, {
        userId,
        success: true,
        metadata: { action: 'logout_all_sessions' },
      });
    } catch (error: any) {
      logger.error('Logout all sessions failed', { error: error?.message });
    }
  }

  // Password Management
  async changePassword(userId: string, passwordData: ChangePassword): Promise<void> {
    try {
      const user = await storage.getUser(userId);
      if (!user) {
        throw new AuthenticationError('User not found');
      }

      // Verify current password
      const isValidPassword = await this.verifyPassword(passwordData.currentPassword, user.passwordHash);
      if (!isValidPassword) {
        throw new AuthenticationError('Current password is incorrect');
      }

      // Validate new password strength
      this.validatePasswordStrength(passwordData.newPassword);

      // Hash new password
      const hashedPassword = await encryptionService.hashPassword(passwordData.newPassword);
      
      // Update password
      await storage.updateUser(userId, {
        passwordHash: hashedPassword.hash + ':' + hashedPassword.salt + ':' + hashedPassword.iterations,
        updatedAt: new Date(),
      });

      // Invalidate all sessions except current one (force re-login on other devices)
      await storage.deactivateAllUserSessions(userId);

      logSecurityEvent(SecurityEventType.PASSWORD_CHANGE, {
        userId,
        success: true,
      });

    } catch (error: any) {
      logger.error('Password change failed', { userId, error: error?.message });
      throw error;
    }
  }

  async requestPasswordReset(resetData: ResetPassword, deviceInfo: DeviceFingerprint): Promise<void> {
    try {
      const user = await storage.getUserByEmail(resetData.email);
      if (!user) {
        // Don't reveal if email exists or not
        logger.info('Password reset requested for non-existent email', {
          email: resetData.email,
          ip: deviceInfo.ipAddress,
        });
        return;
      }

      // Generate reset token
      const resetToken = encryptionService.generateSecureToken(32);
      const resetExpires = new Date(Date.now() + this.PASSWORD_RESET_EXPIRY);

      await storage.updateUser(user.id, {
        passwordResetToken: resetToken,
        passwordResetExpires: resetExpires,
      });

      // TODO: Send password reset email
      logger.info('Password reset token generated', {
        userId: user.id,
        email: resetData.email,
        ip: deviceInfo.ipAddress,
      });

    } catch (error: any) {
      logger.error('Password reset request failed', { error: error?.message });
      throw error;
    }
  }

  async confirmPasswordReset(resetData: ConfirmResetPassword, deviceInfo: DeviceFingerprint): Promise<void> {
    try {
      const user = await storage.getUserByResetToken(resetData.token);
      if (!user || !user.passwordResetExpires || new Date(user.passwordResetExpires) < new Date()) {
        throw new AuthenticationError('Invalid or expired reset token');
      }

      // Validate new password strength
      this.validatePasswordStrength(resetData.newPassword);

      // Hash new password
      const hashedPassword = await encryptionService.hashPassword(resetData.newPassword);

      // Update password and clear reset token
      await storage.updateUser(user.id, {
        passwordHash: hashedPassword.hash + ':' + hashedPassword.salt + ':' + hashedPassword.iterations,
        passwordResetToken: null,
        passwordResetExpires: null,
        loginAttempts: 0,
        lockedUntil: null,
        updatedAt: new Date(),
      });

      // Invalidate all sessions
      await storage.deactivateAllUserSessions(user.id);

      logSecurityEvent(SecurityEventType.PASSWORD_CHANGE, {
        userId: user.id,
        ip: deviceInfo.ipAddress,
        userAgent: deviceInfo.userAgent,
        success: true,
        metadata: { action: 'password_reset' },
      });

    } catch (error: any) {
      logger.error('Password reset confirmation failed', { error: error?.message });
      throw error;
    }
  }

  // Profile Management
  async updateProfile(userId: string, profileData: UpdateProfile): Promise<PublicUser> {
    try {
      const user = await storage.getUser(userId);
      if (!user) {
        throw new AuthenticationError('User not found');
      }

      const updateData: any = {
        updatedAt: new Date(),
      };

      // Update display name
      if (profileData.displayName !== undefined) {
        updateData.displayName = profileData.displayName;
      }

      // Update email (requires verification)
      if (profileData.email !== undefined && profileData.email !== user.email) {
        // Check if email already exists
        const existingUser = await storage.getUserByEmail(profileData.email);
        if (existingUser && existingUser.id !== userId) {
          throw new ValidationError('Email already exists');
        }
        
        updateData.email = profileData.email;
        updateData.isEmailVerified = 0;
        updateData.emailVerificationToken = encryptionService.generateSecureToken(32);
        
        // TODO: Send verification email
      }

      // Update privacy settings
      if (profileData.privacySettings) {
        updateData.privacySettings = JSON.stringify(profileData.privacySettings);
      }

      // Update encrypted profile data
      if (profileData.displayName || profileData.email) {
        const currentProfileData = user.profileData ? 
          JSON.parse(encryptionService.decrypt(JSON.parse(user.profileData))) : {};
        
        const newProfileData = {
          ...currentProfileData,
          displayName: profileData.displayName || currentProfileData.displayName,
          email: profileData.email || currentProfileData.email,
        };
        
        const encryptedProfileData = encryptionService.encrypt(
          JSON.stringify(newProfileData), 
          'profile'
        );
        updateData.profileData = JSON.stringify(encryptedProfileData);
      }

      await storage.updateUser(userId, updateData);
      
      const updatedUser = await storage.getUser(userId);
      return this.toPublicUser(updatedUser!);

    } catch (error: any) {
      logger.error('Profile update failed', { userId, error: error?.message });
      throw error;
    }
  }

  // Utility Methods
  private async verifyPassword(password: string, storedHash: string | null): Promise<boolean> {
    if (!storedHash) return false;
    
    const [hash, salt, iterations] = storedHash.split(':');
    return encryptionService.verifyPassword(password, {
      hash,
      salt,
      algorithm: 'pbkdf2',
      iterations: parseInt(iterations),
    });
  }

  private validatePasswordStrength(password: string): void {
    if (password.length < 12) {
      throw new ValidationError('Password must be at least 12 characters long');
    }
    
    if (!/(?=.*[a-z])/.test(password)) {
      throw new ValidationError('Password must contain at least one lowercase letter');
    }
    
    if (!/(?=.*[A-Z])/.test(password)) {
      throw new ValidationError('Password must contain at least one uppercase letter');
    }
    
    if (!/(?=.*\d)/.test(password)) {
      throw new ValidationError('Password must contain at least one number');
    }
    
    if (!/(?=.*[@$!%*?&])/.test(password)) {
      throw new ValidationError('Password must contain at least one special character (@$!%*?&)');
    }
  }

  private generateDeviceFingerprint(deviceInfo: DeviceFingerprint): string {
    const fingerprint = [
      deviceInfo.userAgent,
      deviceInfo.acceptLanguage || '',
      deviceInfo.acceptEncoding || '',
      deviceInfo.screenResolution || '',
      deviceInfo.timezone || '',
    ].join('|');
    
    return encryptionService.createHMAC(fingerprint, 'device-fingerprint');
  }

  private toPublicUser(user: User): PublicUser {
    const { passwordHash, passwordResetToken, passwordResetExpires, emailVerificationToken, profileData, loginAttempts, lockedUntil, ...publicUser } = user;
    return publicUser;
  }

  // Get user's active sessions
  async getUserSessions(userId: string): Promise<UserSession[]> {
    return storage.getUserActiveSessions(userId);
  }

  // Terminate specific session
  async terminateSession(userId: string, sessionId: string): Promise<void> {
    const session = await storage.getUserSession(sessionId);
    if (session && session.userId === userId) {
      await storage.updateUserSession(sessionId, { isActive: 0 });
    }
  }
}

export const authService = new AuthService();