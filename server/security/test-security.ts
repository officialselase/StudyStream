// Simple security infrastructure test
import { encryptionService } from './encryption.js';
import { logger } from './logger.js';

export async function testSecurityInfrastructure(): Promise<boolean> {
  try {
    // Test encryption/decryption
    const testData = 'sensitive-test-data';
    const encrypted = encryptionService.encrypt(testData, 'test');
    const decrypted = encryptionService.decrypt(encrypted);
    
    if (decrypted !== testData) {
      logger.error('Encryption test failed: data mismatch');
      return false;
    }
    
    // Test password hashing
    const password = 'test-password-123';
    const hashedPassword = await encryptionService.hashPassword(password);
    const isValid = await encryptionService.verifyPassword(password, hashedPassword);
    
    if (!isValid) {
      logger.error('Password hashing test failed');
      return false;
    }
    
    // Test secure token generation
    const token = encryptionService.generateSecureToken(32);
    if (token.length !== 64) { // 32 bytes = 64 hex chars
      logger.error('Token generation test failed');
      return false;
    }
    
    logger.info('All security infrastructure tests passed');
    return true;
  } catch (error: any) {
    logger.error('Security infrastructure test failed', { error: error?.message });
    return false;
  }
}