import { describe, it, expect } from 'vitest';
import {
  formatDate,
  getTimeAgo,
  getStartOfDay,
  getEndOfDay,
  getStartOfWeek,
  getStartOfMonth,
  isToday,
  isThisWeek,
  isThisMonth,
  getDaysDiff
} from './dateUtils.js';

describe('Date Utils', () => {
  describe('formatDate', () => {
    it('should format date with default format', () => {
      const date = new Date('2024-01-15T10:30:00');
      const result = formatDate(date);
      expect(result).toBe('2024-01-15 10:30:00');
    });

    it('should format date with custom format', () => {
      const date = new Date('2024-01-15T10:30:00');
      const result = formatDate(date, 'YYYY/MM/DD');
      expect(result).toBe('2024/01/15');
    });

    it('should handle string date input', () => {
      const result = formatDate('2024-01-15T10:30:00');
      expect(result).toContain('2024-01-15');
    });

    it('should pad single digit month and day', () => {
      const date = new Date('2024-03-05T08:05:03');
      const result = formatDate(date);
      expect(result).toBe('2024-03-05 08:05:03');
    });
  });

  describe('getTimeAgo', () => {
    it('should return "刚刚" for recent dates', () => {
      const now = new Date();
      const result = getTimeAgo(now);
      expect(result).toBe('刚刚');
    });

    it('should return minutes ago', () => {
      const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000);
      const result = getTimeAgo(fiveMinutesAgo);
      expect(result).toBe('5分钟前');
    });

    it('should return hours ago', () => {
      const threeHoursAgo = new Date(Date.now() - 3 * 60 * 60 * 1000);
      const result = getTimeAgo(threeHoursAgo);
      expect(result).toBe('3小时前');
    });

    it('should return days ago', () => {
      const twoDaysAgo = new Date(Date.now() - 2 * 24 * 60 * 60 * 1000);
      const result = getTimeAgo(twoDaysAgo);
      expect(result).toBe('2天前');
    });

    it('should return weeks ago', () => {
      const twoWeeksAgo = new Date(Date.now() - 14 * 24 * 60 * 60 * 1000);
      const result = getTimeAgo(twoWeeksAgo);
      expect(result).toBe('2周前');
    });

    it('should return months ago', () => {
      const twoMonthsAgo = new Date(Date.now() - 60 * 24 * 60 * 60 * 1000);
      const result = getTimeAgo(twoMonthsAgo);
      expect(result).toBe('2月前');
    });
  });

  describe('getStartOfDay', () => {
    it('should return date with time set to 00:00:00', () => {
      const date = new Date('2024-01-15T15:30:45');
      const result = getStartOfDay(date);

      expect(result.getHours()).toBe(0);
      expect(result.getMinutes()).toBe(0);
      expect(result.getSeconds()).toBe(0);
      expect(result.getMilliseconds()).toBe(0);
    });

    it('should default to current date if no argument', () => {
      const result = getStartOfDay();
      const now = new Date();

      expect(result.getFullYear()).toBe(now.getFullYear());
      expect(result.getMonth()).toBe(now.getMonth());
      expect(result.getDate()).toBe(now.getDate());
    });
  });

  describe('getEndOfDay', () => {
    it('should return date with time set to 23:59:59.999', () => {
      const date = new Date('2024-01-15T10:00:00');
      const result = getEndOfDay(date);

      expect(result.getHours()).toBe(23);
      expect(result.getMinutes()).toBe(59);
      expect(result.getSeconds()).toBe(59);
      expect(result.getMilliseconds()).toBe(999);
    });
  });

  describe('getStartOfWeek', () => {
    it('should return Monday of the week', () => {
      const wednesday = new Date('2024-01-17T12:00:00');
      const result = getStartOfWeek(wednesday);

      expect(result.getDay()).toBe(1);
    });

    it('should return Monday even for Sunday', () => {
      const sunday = new Date('2024-01-21T12:00:00');
      const result = getStartOfWeek(sunday);

      expect(result.getDay()).toBe(1);
    });
  });

  describe('getStartOfMonth', () => {
    it('should return first day of month', () => {
      const date = new Date('2024-01-15T12:00:00');
      const result = getStartOfMonth(date);

      expect(result.getDate()).toBe(1);
      expect(result.getHours()).toBe(0);
    });
  });

  describe('isToday', () => {
    it('should return true for today', () => {
      const today = new Date();
      expect(isToday(today)).toBe(true);
    });

    it('should return false for yesterday', () => {
      const yesterday = new Date(Date.now() - 24 * 60 * 60 * 1000);
      expect(isToday(yesterday)).toBe(false);
    });
  });

  describe('isThisWeek', () => {
    it('should return true for dates this week', () => {
      const today = new Date();
      expect(isThisWeek(today)).toBe(true);
    });

    it('should return false for dates last week', () => {
      const lastWeek = new Date(Date.now() - 8 * 24 * 60 * 60 * 1000);
      expect(isThisWeek(lastWeek)).toBe(false);
    });
  });

  describe('isThisMonth', () => {
    it('should return true for dates this month', () => {
      const today = new Date();
      expect(isThisMonth(today)).toBe(true);
    });

    it('should return false for dates last month', () => {
      const lastMonth = new Date(Date.now() - 35 * 24 * 60 * 60 * 1000);
      expect(isThisMonth(lastMonth)).toBe(false);
    });
  });

  describe('getDaysDiff', () => {
    it('should return 0 for same day', () => {
      const date = new Date('2024-01-15');
      expect(getDaysDiff(date, date)).toBe(0);
    });

    it('should return correct days difference', () => {
      const date1 = new Date('2024-01-15');
      const date2 = new Date('2024-01-20');
      expect(getDaysDiff(date1, date2)).toBe(5);
    });

    it('should return absolute difference regardless of order', () => {
      const date1 = new Date('2024-01-20');
      const date2 = new Date('2024-01-15');
      expect(getDaysDiff(date1, date2)).toBe(5);
    });
  });
});
