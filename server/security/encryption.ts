import crypto from 'crypto';
import { getSecurityConfig } from './config.js';
import { logger } from './logger.js';

const securityConfig = getSecurityConfig();

// Encryption key management
class EncryptionKeyManager {
  private static instance: EncryptionKeyManager;
  private masterKey: Buffer;
  private keyDerivationSalt: Buffer;

  private constructor() {
    // Initialize master key from environment or generate one
    const masterKeyHex = process.env.MASTER_ENCRYPTION_KEY;
    if (masterKeyHex) {
      this.masterKey = Buffer.from(masterKeyHex, 'hex');
    } else {
      // Generate a new master key (should be stored securely in production)
      this.masterKey = crypto.randomBytes(32);
      logger.warn('Generated new master encryption key - store this securely!', {
        key: this.masterKey.toString('hex'),
      });
    }

    // Key derivation salt
    const saltHex = process.env.KEY_DERIVATION_SALT;
    if (saltHex) {
      this.keyDerivationSalt = Buffer.from(saltHex, 'hex');
    } else {
      this.keyDerivationSalt = crypto.randomBytes(32);
      logger.warn('Generated new key derivation salt - store this securely!', {
        salt: this.keyDerivationSalt.toString('hex'),
      });
    }
  }

  public static getInstance(): EncryptionKeyManager {
    if (!EncryptionKeyManager.instance) {
      EncryptionKeyManager.instance = new EncryptionKeyManager();
    }
    return EncryptionKeyManager.instance;
  }

  // Derive encryption key for specific purpose
  public deriveKey(purpose: string): Buffer {
    return crypto.pbkdf2Sync(
      this.masterKey,
      Buffer.concat([this.keyDerivationSalt, Buffer.from(purpose, 'utf8')]),
      100000, // iterations
      32, // key length
      'sha256'
    );
  }

  // Get master key (use carefully)
  public getMasterKey(): Buffer {
    return this.masterKey;
  }
}

// Encryption service
export class EncryptionService {
  private keyManager: EncryptionKeyManager;

  constructor() {
    this.keyManager = EncryptionKeyManager.getInstance();
  }

  // Encrypt sensitive data
  public encrypt(data: string, purpose: string = 'general'): EncryptedData {
    try {
      const key = this.keyManager.deriveKey(purpose);
      const iv = crypto.randomBytes(16);
      
      const cipher = crypto.createCipheriv('aes-256-cbc', key, iv);
      
      let encrypted = cipher.update(data, 'utf8', 'hex');
      encrypted += cipher.final('hex');

      return {
        data: encrypted,
        iv: iv.toString('hex'),
        authTag: '', // Not used for CBC mode
        algorithm: 'aes-256-cbc',
        purpose,
      };
    } catch (error: any) {
      logger.error('Encryption failed', { purpose, error: error?.message || 'Unknown error' });
      throw new Error('Encryption failed');
    }
  }

  // Decrypt sensitive data
  public decrypt(encryptedData: EncryptedData): string {
    try {
      const key = this.keyManager.deriveKey(encryptedData.purpose);
      const iv = Buffer.from(encryptedData.iv, 'hex');

      const decipher = crypto.createDecipheriv('aes-256-cbc', key, iv);

      let decrypted = decipher.update(encryptedData.data, 'hex', 'utf8');
      decrypted += decipher.final('utf8');

      return decrypted;
    } catch (error: any) {
      logger.error('Decryption failed', { 
        purpose: encryptedData.purpose, 
        error: error?.message || 'Unknown error'
      });
      throw new Error('Decryption failed');
    }
  }

  // Hash passwords securely
  public async hashPassword(password: string): Promise<HashedPassword> {
    try {
      const salt = crypto.randomBytes(32);
      const hash = await new Promise<Buffer>((resolve, reject) => {
        crypto.pbkdf2(password, salt, 100000, 64, 'sha512', (err, derivedKey) => {
          if (err) reject(err);
          else resolve(derivedKey);
        });
      });

      return {
        hash: hash.toString('hex'),
        salt: salt.toString('hex'),
        algorithm: 'pbkdf2',
        iterations: 100000,
      };
    } catch (error: any) {
      logger.error('Password hashing failed', { error: error?.message || 'Unknown error' });
      throw new Error('Password hashing failed');
    }
  }

  // Verify password
  public async verifyPassword(password: string, hashedPassword: HashedPassword): Promise<boolean> {
    try {
      const salt = Buffer.from(hashedPassword.salt, 'hex');
      const hash = await new Promise<Buffer>((resolve, reject) => {
        crypto.pbkdf2(password, salt, hashedPassword.iterations, 64, 'sha512', (err, derivedKey) => {
          if (err) reject(err);
          else resolve(derivedKey);
        });
      });

      const expectedHash = Buffer.from(hashedPassword.hash, 'hex');
      return crypto.timingSafeEqual(hash, expectedHash);
    } catch (error: any) {
      logger.error('Password verification failed', { error: error?.message || 'Unknown error' });
      return false;
    }
  }

  // Generate secure random tokens
  public generateSecureToken(length: number = 32): string {
    return crypto.randomBytes(length).toString('hex');
  }

  // Generate cryptographically secure random strings
  public generateSecureString(length: number = 16, charset: string = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'): string {
    let result = '';
    const charsetLength = charset.length;
    
    for (let i = 0; i < length; i++) {
      const randomIndex = crypto.randomInt(0, charsetLength);
      result += charset[randomIndex];
    }
    
    return result;
  }

  // Create HMAC for data integrity
  public createHMAC(data: string, purpose: string = 'integrity'): string {
    const key = this.keyManager.deriveKey(purpose);
    return crypto.createHmac('sha256', key).update(data).digest('hex');
  }

  // Verify HMAC
  public verifyHMAC(data: string, hmac: string, purpose: string = 'integrity'): boolean {
    const expectedHmac = this.createHMAC(data, purpose);
    return crypto.timingSafeEqual(Buffer.from(hmac, 'hex'), Buffer.from(expectedHmac, 'hex'));
  }
}

// Type definitions
export interface EncryptedData {
  data: string;
  iv: string;
  authTag: string;
  algorithm: string;
  purpose: string;
}

export interface HashedPassword {
  hash: string;
  salt: string;
  algorithm: string;
  iterations: number;
}

// Singleton instance
export const encryptionService = new EncryptionService();

// Utility functions for common encryption tasks
export const encryptEmail = (email: string): EncryptedData => {
  return encryptionService.encrypt(email, 'email');
};

export const decryptEmail = (encryptedEmail: EncryptedData): string => {
  return encryptionService.decrypt(encryptedEmail);
};

export const encryptDisplayName = (displayName: string): EncryptedData => {
  return encryptionService.encrypt(displayName, 'displayName');
};

export const decryptDisplayName = (encryptedDisplayName: EncryptedData): string => {
  return encryptionService.decrypt(encryptedDisplayName);
};

export const encryptSensitiveContent = (content: string): EncryptedData => {
  return encryptionService.encrypt(content, 'content');
};

export const decryptSensitiveContent = (encryptedContent: EncryptedData): string => {
  return encryptionService.decrypt(encryptedContent);
};

// Initialize encryption system
export const initializeEncryption = () => {
  try {
    // Test encryption/decryption
    const testData = 'test-encryption-data';
    const encrypted = encryptionService.encrypt(testData);
    const decrypted = encryptionService.decrypt(encrypted);
    
    if (decrypted !== testData) {
      throw new Error('Encryption test failed');
    }
    
    logger.info('Encryption system initialized successfully');
  } catch (error: any) {
    logger.error('Failed to initialize encryption system', { error: error?.message || 'Unknown error' });
    throw error;
  }
};