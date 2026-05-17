import { describe, it, expect } from 'vitest';
import { encrypt, decrypt, hash, generateToken } from './crypto.js';

describe('Crypto Utils', () => {
  describe('encrypt & decrypt', () => {
    it('should encrypt and decrypt a simple string', () => {
      const original = 'Hello, World!';
      const encrypted = encrypt(original);
      const decrypted = decrypt(encrypted);

      expect(encrypted).not.toBe(original);
      expect(decrypted).toBe(original);
    });

    it('should encrypt and decrypt Chinese text', () => {
      const original = '微信Webhook测试文本';
      const encrypted = encrypt(original);
      const decrypted = decrypt(encrypted);

      expect(decrypted).toBe(original);
    });

    it('should encrypt and decrypt with custom password', () => {
      const original = 'Secret message';
      const password = 'custom-password-123';
      const encrypted = encrypt(original, password);
      const decrypted = decrypt(encrypted, password);

      expect(decrypted).toBe(original);
    });

    it('should produce different ciphertext for same plaintext (random IV)', () => {
      const original = 'Same message';
      const encrypted1 = encrypt(original);
      const encrypted2 = encrypt(original);

      expect(encrypted1).not.toBe(encrypted2);
    });

    it('should return original text when decrypting with wrong password', () => {
      const original = 'Test message';
      const encrypted = encrypt(original, 'correct-password');
      const decrypted = decrypt(encrypted, 'wrong-password');

      expect(decrypted).toBe(encrypted);
    });

    it('should handle empty string', () => {
      const original = '';
      const encrypted = encrypt(original);
      const decrypted = decrypt(encrypted);

      expect(decrypted).toBe(original);
    });

    it('should handle long text', () => {
      const original = 'A'.repeat(10000);
      const encrypted = encrypt(original);
      const decrypted = decrypt(encrypted);

      expect(decrypted).toBe(original);
    });
  });

  describe('hash', () => {
    it('should produce consistent hash for same input', () => {
      const text = 'test-input';
      const hash1 = hash(text);
      const hash2 = hash(text);

      expect(hash1).toBe(hash2);
    });

    it('should produce different hash for different input', () => {
      const hash1 = hash('input1');
      const hash2 = hash('input2');

      expect(hash1).not.toBe(hash2);
    });

    it('should produce 64 character hex string (SHA-256)', () => {
      const result = hash('test');
      expect(result).toHaveLength(64);
      expect(result).toMatch(/^[a-f0-9]+$/);
    });

    it('should handle Chinese text', () => {
      const result = hash('中文测试');
      expect(result).toHaveLength(64);
    });
  });

  describe('generateToken', () => {
    it('should generate token with default length (32 bytes = 64 chars)', () => {
      const token = generateToken();
      expect(token).toHaveLength(64);
      expect(token).toMatch(/^[a-f0-9]+$/);
    });

    it('should generate token with custom length', () => {
      const token = generateToken(16);
      expect(token).toHaveLength(32);
    });

    it('should generate unique tokens', () => {
      const token1 = generateToken();
      const token2 = generateToken();

      expect(token1).not.toBe(token2);
    });
  });
});
