import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

vi.mock('../utils/logger.js', () => ({
  default: { info: vi.fn(), warn: vi.fn(), error: vi.fn(), debug: vi.fn() }
}));

function makeSource(id, name, priority, fail = false, itemCount = 3, delayMs = 0) {
  return {
    id,
    name,
    category: 'test',
    priority,
    enabled: true,
    timeoutMs: 5000,
    maxItems: 20,
    async fetch() {
      if (fail) throw new Error(`Simulated failure for ${name}`);
      if (delayMs) await new Promise(r => setTimeout(r, delayMs));
      return Array.from({ length: itemCount }, (_, i) => ({
        id: `${id}-${i}`,
        title: `${name} item ${i}`,
        summary: '',
        content: '',
        source: name,
        sourceUrl: `https://${id}.com/item/${i}`,
        category: 'test',
        hotIndex: 100 - i,
        trend: 'stable',
        credibility: 80,
        credibilityReason: 'test',
        time: new Date().toISOString(),
        image: ''
      }));
    }
  };
}

describe('Crawler concurrency & caching', () => {
  let originalEnv;

  beforeEach(() => {
    originalEnv = process.env.NODE_ENV;
    vi.resetModules();
  });

  afterEach(() => {
    process.env.NODE_ENV = originalEnv;
  });

  describe('refreshHotspots partial failure handling', () => {
    it('should handle when all sources fail gracefully (dev falls back to mock)', async () => {
      process.env.NODE_ENV = 'development';

      vi.doMock('./sources/index.js', () => ({
        sources: [
          makeSource('fail1', 'Fail 1', 1, true),
          makeSource('fail2', 'Fail 2', 1, true)
        ]
      }));

      const { refreshHotspots } = await import('./crawler.js');
      const result = await refreshHotspots({ priority: 'all', concurrency: 2 });
      expect(Array.isArray(result)).toBe(true);
    });

    it('should return results from successful sources when some fail', async () => {
      process.env.NODE_ENV = 'development';

      vi.doMock('./sources/index.js', () => ({
        sources: [
          makeSource('good', 'Good Source', 1, false, 2),
          makeSource('fail', 'Fail Source', 1, true)
        ]
      }));

      const { refreshHotspots } = await import('./crawler.js');
      const result = await refreshHotspots({ priority: 'all', concurrency: 2 });
      const goodItems = result.filter(item => item.source === 'Good Source');
      expect(goodItems.length).toBeGreaterThanOrEqual(1);
    });
  });

  describe('refreshHotspots priority filter', () => {
    it('should only run sources matching the requested priority', async () => {
      process.env.NODE_ENV = 'development';

      vi.doMock('./sources/index.js', () => ({
        sources: [
          makeSource('core', 'Core Source', 1, false, 1),
          makeSource('ext', 'Extended Source', 2, false, 5)
        ]
      }));

      const { refreshHotspots } = await import('./crawler.js');
      const result = await refreshHotspots({ priority: 1, concurrency: 2 });
      const coreItems = result.filter(item => item.source === 'Core Source');
      expect(coreItems.length).toBe(1);
      const extItems = result.filter(item => item.source === 'Extended Source');
      expect(extItems.length).toBe(0);
    });
  });

  describe('refreshHotspots concurrency', () => {
    it('should complete with concurrency limiting', async () => {
      process.env.NODE_ENV = 'development';

      vi.doMock('./sources/index.js', () => ({
        sources: [
          makeSource('a', 'Source A', 1, false, 2, 50),
          makeSource('b', 'Source B', 1, false, 2, 50),
          makeSource('c', 'Source C', 1, false, 2, 50),
          makeSource('d', 'Source D', 1, false, 2, 50)
        ]
      }));

      const { refreshHotspots } = await import('./crawler.js');
      const result = await refreshHotspots({ priority: 'all', concurrency: 2 });
      expect(result.length).toBe(8); // 4 sources x 2 items
    });
  });

  describe('refreshHotspots disabled sources', () => {
    it('should skip disabled sources', async () => {
      process.env.NODE_ENV = 'development';

      const disabledSource = makeSource('off', 'Disabled', 1, false, 3);
      disabledSource.enabled = false;

      vi.doMock('./sources/index.js', () => ({
        sources: [
          makeSource('on', 'Enabled', 1, false, 2),
          disabledSource
        ]
      }));

      const { refreshHotspots } = await import('./crawler.js');
      const result = await refreshHotspots({ priority: 'all', concurrency: 2 });
      const offItems = result.filter(item => item.source === 'Disabled');
      expect(offItems.length).toBe(0);
    });
  });
});
