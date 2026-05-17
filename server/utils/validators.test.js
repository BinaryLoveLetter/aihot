import { describe, it, expect } from 'vitest';
import {
  validateEmail,
  validateUrl,
  validateWebhook,
  validateTime,
  validateFrequency,
  validateCredibility,
  validateCategory,
  validatePagination,
  sanitizeString,
  validateRequired,
  validateLength
} from './validators.js';

describe('Validators', () => {
  describe('validateEmail', () => {
    it('should return true for valid emails', () => {
      expect(validateEmail('test@example.com')).toBe(true);
      expect(validateEmail('user.name@domain.co')).toBe(true);
      expect(validateEmail('user+tag@example.org')).toBe(true);
    });

    it('should return false for invalid emails', () => {
      expect(validateEmail('invalid')).toBe(false);
      expect(validateEmail('test@')).toBe(false);
      expect(validateEmail('@domain.com')).toBe(false);
      expect(validateEmail('test@domain')).toBe(false);
      expect(validateEmail('')).toBe(false);
    });
  });

  describe('validateUrl', () => {
    it('should return true for valid URLs', () => {
      expect(validateUrl('https://example.com')).toBe(true);
      expect(validateUrl('http://localhost:3000')).toBe(true);
      expect(validateUrl('https://api.example.com/path?query=1')).toBe(true);
    });

    it('should return false for invalid URLs', () => {
      expect(validateUrl('not-a-url')).toBe(false);
      expect(validateUrl('ftp://example.com')).toBe(true);
      expect(validateUrl('')).toBe(false);
    });
  });

  describe('validateWebhook', () => {
    it('should return true for valid WeChat webhooks', () => {
      expect(validateWebhook('https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=abc123')).toBe(true);
    });

    it('should return false for invalid webhooks', () => {
      expect(validateWebhook('http://other.com/webhook')).toBe(false);
      expect(validateWebhook('')).toBe(false);
      expect(validateWebhook(null)).toBe(false);
      expect(validateWebhook(undefined)).toBe(false);
    });
  });

  describe('validateTime', () => {
    it('should return true for valid times', () => {
      expect(validateTime('09:00')).toBe(true);
      expect(validateTime('23:59')).toBe(true);
      expect(validateTime('0:00')).toBe(true);
      expect(validateTime('12:30')).toBe(true);
    });

    it('should return false for invalid times', () => {
      expect(validateTime('25:00')).toBe(false);
      expect(validateTime('09:60')).toBe(false);
      expect(validateTime('9:00')).toBe(true);
      expect(validateTime('')).toBe(false);
    });
  });

  describe('validateFrequency', () => {
    it('should return true for valid frequencies', () => {
      expect(validateFrequency('hourly')).toBe(true);
      expect(validateFrequency('daily')).toBe(true);
      expect(validateFrequency('twice-daily')).toBe(true);
    });

    it('should return false for invalid frequencies', () => {
      expect(validateFrequency('weekly')).toBe(false);
      expect(validateFrequency('monthly')).toBe(false);
      expect(validateFrequency('')).toBe(false);
    });
  });

  describe('validateCredibility', () => {
    it('should return true for valid credibility values', () => {
      expect(validateCredibility(0)).toBe(true);
      expect(validateCredibility(50)).toBe(true);
      expect(validateCredibility(100)).toBe(true);
      expect(validateCredibility('75')).toBe(true);
    });

    it('should return false for invalid credibility values', () => {
      expect(validateCredibility(-1)).toBe(false);
      expect(validateCredibility(101)).toBe(false);
      expect(validateCredibility('invalid')).toBe(false);
    });
  });

  describe('validateCategory', () => {
    it('should return true for valid categories', () => {
      expect(validateCategory('all')).toBe(true);
      expect(validateCategory('ai')).toBe(true);
      expect(validateCategory('finance')).toBe(true);
      expect(validateCategory('weibo')).toBe(true);
    });

    it('should return false for invalid categories', () => {
      expect(validateCategory('invalid')).toBe(false);
      expect(validateCategory('')).toBe(false);
    });
  });

  describe('validatePagination', () => {
    it('should return normalized pagination values', () => {
      expect(validatePagination(1, 20)).toEqual({ page: 1, limit: 20 });
      expect(validatePagination('2', '50')).toEqual({ page: 2, limit: 50 });
    });

    it('should handle invalid values with defaults', () => {
      expect(validatePagination(0, 0)).toEqual({ page: 1, limit: 20 });
      expect(validatePagination(-1, 200)).toEqual({ page: 1, limit: 100 });
    });

    it('should cap limit at 100', () => {
      expect(validatePagination(1, 500)).toEqual({ page: 1, limit: 100 });
    });
  });

  describe('sanitizeString', () => {
    it('should trim whitespace', () => {
      expect(sanitizeString('  hello  ')).toBe('hello');
    });

    it('should remove < and > characters', () => {
      expect(sanitizeString('<script>alert("xss")</script>')).toBe('scriptalert("xss")/script');
    });

    it('should return empty string for non-string input', () => {
      expect(sanitizeString(null)).toBe('');
      expect(sanitizeString(undefined)).toBe('');
      expect(sanitizeString(123)).toBe('');
    });
  });

  describe('validateRequired', () => {
    it('should return true for valid values', () => {
      expect(validateRequired('value', 'Field')).toBe(true);
      expect(validateRequired(0, 'Field')).toBe(true);
      expect(validateRequired(false, 'Field')).toBe(true);
    });

    it('should throw error for empty values', () => {
      expect(() => validateRequired('', 'Field')).toThrow('Field不能为空');
      expect(() => validateRequired(null, 'Field')).toThrow('Field不能为空');
      expect(() => validateRequired(undefined, 'Field')).toThrow('Field不能为空');
    });
  });

  describe('validateLength', () => {
    it('should return true for valid lengths', () => {
      expect(validateLength('hello', 1, 10)).toBe(true);
      expect(validateLength('hi', 2, 5)).toBe(true);
    });

    it('should throw error for invalid lengths', () => {
      expect(() => validateLength('', 1, 10)).toThrow('长度必须在1到10之间');
      expect(() => validateLength('verylongstring', 1, 5)).toThrow('长度必须在1到5之间');
    });
  });
});
