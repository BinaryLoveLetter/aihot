import { describe, it, expect } from 'vitest';
import { createStableId, cleanText, normalizeTitle, estimateHotIndex, dedupeHotspots } from './utils.js';

describe('Sources Utils', () => {
  describe('createStableId', () => {
    it('should produce same id for same input', () => {
      const id1 = createStableId('Hacker News', 'Test Title', 'https://example.com');
      const id2 = createStableId('Hacker News', 'Test Title', 'https://example.com');
      expect(id1).toBe(id2);
    });

    it('should produce different id for different source', () => {
      const id1 = createStableId('Source A', 'Title', 'https://example.com');
      const id2 = createStableId('Source B', 'Title', 'https://example.com');
      expect(id1).not.toBe(id2);
    });

    it('should produce different id for different title', () => {
      const id1 = createStableId('Source', 'Title A', 'https://example.com');
      const id2 = createStableId('Source', 'Title B', 'https://example.com');
      expect(id1).not.toBe(id2);
    });

    it('should produce different id for different URL', () => {
      const id1 = createStableId('Source', 'Title', 'https://a.com');
      const id2 = createStableId('Source', 'Title', 'https://b.com');
      expect(id1).not.toBe(id2);
    });

    it('should handle empty URL', () => {
      const id = createStableId('Source', 'Title', '');
      expect(id).toBeDefined();
    });

    it('should be 16 chars hex', () => {
      const id = createStableId('S', 'T', 'U');
      expect(id).toHaveLength(16);
      expect(id).toMatch(/^[a-f0-9]+$/);
    });
  });

  describe('cleanText', () => {
    it('should strip HTML tags', () => {
      expect(cleanText('<p>Hello</p>')).toBe('Hello');
    });

    it('should decode HTML entities', () => {
      expect(cleanText('A &amp; B &lt; C')).toBe('A & B < C');
    });

    it('should collapse whitespace', () => {
      expect(cleanText('  hello   world  ')).toBe('hello world');
    });

    it('should handle empty input', () => {
      expect(cleanText('')).toBe('');
      expect(cleanText()).toBe('');
    });
  });

  describe('normalizeTitle', () => {
    it('should lowercase and remove punctuation', () => {
      expect(normalizeTitle('Hello, World!')).toBe('helloworld');
    });

    it('should handle Chinese text', () => {
      expect(normalizeTitle('AI大模型发布！')).toBe('ai大模型发布');
    });
  });

  describe('estimateHotIndex', () => {
    it('should return 100 for undefined date', () => {
      expect(estimateHotIndex(undefined)).toBe(100);
    });

    it('should return 100 for null date', () => {
      expect(estimateHotIndex(null)).toBe(100);
    });

    it('should return higher index for recent dates', () => {
      const recent = new Date(Date.now() - 60 * 60 * 1000).toISOString(); // 1 hour ago
      const old = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(); // 1 day ago
      expect(estimateHotIndex(recent)).toBeGreaterThan(estimateHotIndex(old));
    });
  });

  describe('dedupeHotspots', () => {
    it('should deduplicate by sourceUrl', () => {
      const items = [
        { id: 'a', title: 'Test', source: 'S', sourceUrl: 'https://same.com' },
        { id: 'b', title: 'Test', source: 'S', sourceUrl: 'https://same.com' }
      ];
      const result = dedupeHotspots(items);
      expect(result).toHaveLength(1);
    });

    it('should deduplicate by source + normalized title when no URL', () => {
      const items = [
        { id: 'a', title: 'Same Title!', source: 'Source A', sourceUrl: '' },
        { id: 'b', title: 'Same  Title?', source: 'Source A', sourceUrl: '' }
      ];
      const result = dedupeHotspots(items);
      expect(result).toHaveLength(1);
    });

    it('should keep different items', () => {
      const items = [
        { id: 'a', title: 'Title A', source: 'S', sourceUrl: 'https://a.com' },
        { id: 'b', title: 'Title B', source: 'S', sourceUrl: 'https://b.com' }
      ];
      const result = dedupeHotspots(items);
      expect(result).toHaveLength(2);
    });

    it('should handle empty array', () => {
      expect(dedupeHotspots([])).toEqual([]);
    });
  });
});
