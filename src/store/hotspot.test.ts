import { describe, it, expect, beforeEach } from 'vitest';
import { useHotspotStore } from './hotspot';

describe('Hotspot Store', () => {
  let store: ReturnType<typeof useHotspotStore.getState>;

  beforeEach(() => {
    useHotspotStore.setState({
      hotspots: [],
      blogs: [],
      githubProjects: [],
      techNews: [],
      categories: [],
      selectedCategory: 'all',
      timeRange: 'all',
      searchKeyword: '',
      currentHotspot: null,
      currentBlog: null,
      settings: null,
      notifications: [],
      isLoading: false,
      total: 0,
      page: 1,
      lastUpdate: null,
      error: null,
    });
    store = useHotspotStore.getState();
  });

  describe('Initial State', () => {
    it('should have correct initial state', () => {
      expect(store.hotspots).toEqual([]);
      expect(store.blogs).toEqual([]);
      expect(store.githubProjects).toEqual([]);
      expect(store.techNews).toEqual([]);
      expect(store.categories).toEqual([]);
      expect(store.selectedCategory).toBe('all');
      expect(store.timeRange).toBe('all');
      expect(store.isLoading).toBe(false);
      expect(store.error).toBeNull();
    });
  });

  describe('setSelectedCategory', () => {
    it('should update selected category', () => {
      store.setSelectedCategory('ai');
      expect(useHotspotStore.getState().selectedCategory).toBe('ai');
    });
  });

  describe('setTimeRange', () => {
    it('should update time range', () => {
      store.setTimeRange('today');
      expect(useHotspotStore.getState().timeRange).toBe('today');
    });

    it('should accept all valid time ranges', () => {
      const ranges: Array<'all' | 'today' | 'week' | 'month'> = ['all', 'today', 'week', 'month'];
      ranges.forEach(range => {
        store.setTimeRange(range);
        expect(useHotspotStore.getState().timeRange).toBe(range);
      });
    });
  });

  describe('setSearchKeyword', () => {
    it('should update search keyword', () => {
      store.setSearchKeyword('test query');
      expect(useHotspotStore.getState().searchKeyword).toBe('test query');
    });
  });

  describe('clearHotspotDetail', () => {
    it('should clear current hotspot', () => {
      useHotspotStore.setState({
        currentHotspot: {
          id: '1',
          title: 'Test',
          summary: 'Summary',
          content: 'Content',
          source: 'weibo',
          category: 'tech',
          hotIndex: 100,
          trend: 'up',
          credibility: 80,
          credibilityReason: 'High authority',
          time: new Date().toISOString(),
          related: []
        }
      });

      store.clearHotspotDetail();
      expect(useHotspotStore.getState().currentHotspot).toBeNull();
    });
  });

  describe('clearBlogDetail', () => {
    it('should clear current blog', () => {
      useHotspotStore.setState({
        currentBlog: {
          id: '1',
          title: 'Test Blog',
          summary: 'Summary',
          content: 'Content',
          source: 'medium',
          sourceUrl: 'https://example.com',
          category: 'tech',
          author: 'Test Author',
          readCount: 100,
          likeCount: 10,
          tags: ['test'],
          credibility: 80,
          credibilityReason: 'Authoritative',
          time: new Date().toISOString()
        }
      });

      store.clearBlogDetail();
      expect(useHotspotStore.getState().currentBlog).toBeNull();
    });
  });

  describe('clearError', () => {
    it('should clear error', () => {
      useHotspotStore.setState({ error: 'Test error' });
      store.clearError();
      expect(useHotspotStore.getState().error).toBeNull();
    });
  });

  describe('State Updates', () => {
    it('should update hotspots and loading state', async () => {
      useHotspotStore.setState({
        isLoading: true,
        hotspots: []
      });

      const mockHotspots = [
        {
          id: '1',
          title: 'Hotspot 1',
          summary: 'Summary 1',
          content: 'Content 1',
          source: 'weibo',
          category: 'tech',
          hotIndex: 100,
          trend: 'up' as const,
          credibility: 80,
          credibilityReason: 'High authority',
          time: new Date().toISOString()
        }
      ];

      useHotspotStore.setState({
        hotspots: mockHotspots,
        isLoading: false,
        total: 1
      });

      expect(useHotspotStore.getState().hotspots).toEqual(mockHotspots);
      expect(useHotspotStore.getState().isLoading).toBe(false);
      expect(useHotspotStore.getState().total).toBe(1);
    });

    it('should update categories', () => {
      const mockCategories = [
        { id: 'all', name: '全部', icon: '🔥', count: 100 },
        { id: 'tech', name: '科技', icon: '💻', count: 50 }
      ];

      useHotspotStore.setState({ categories: mockCategories });
      expect(useHotspotStore.getState().categories).toEqual(mockCategories);
    });

    it('should update settings', () => {
      const mockSettings = {
        id: 'default',
        pushEnabled: true,
        pushTime: '09:00',
        pushFrequency: 'daily' as const,
        categories: ['all'],
        minCredibility: 50,
        wechatEnabled: true,
        wechatWebhook: 'https://qyapi.weixin.qq.com/'
      };

      useHotspotStore.setState({ settings: mockSettings });
      expect(useHotspotStore.getState().settings).toEqual(mockSettings);
      expect(useHotspotStore.getState().settings?.pushEnabled).toBe(true);
    });

    it('should update notifications', () => {
      const mockNotifications = [
        {
          id: '1',
          title: 'Daily Update',
          content: 'Your daily hotspots',
          hotspots: [],
          sentAt: new Date().toISOString(),
          status: 'success' as const
        }
      ];

      useHotspotStore.setState({ notifications: mockNotifications });
      expect(useHotspotStore.getState().notifications).toEqual(mockNotifications);
    });
  });

  describe('GitHub Projects', () => {
    it('should update GitHub projects', () => {
      const mockProjects = [
        {
          id: '1',
          title: 'awesome-project',
          description: 'An awesome project',
          content: '',
          source: 'github',
          sourceUrl: 'https://github.com/user/awesome-project',
          category: 'ai',
          author: 'user',
          stars: 10000,
          forks: 1000,
          language: 'TypeScript',
          languageColor: '#3178c6',
          todayStars: 500,
          tags: ['ai', 'ml'],
          credibility: 90,
          credibilityReason: 'Popular repository',
          time: new Date().toISOString()
        }
      ];

      useHotspotStore.setState({ githubProjects: mockProjects });
      expect(useHotspotStore.getState().githubProjects).toEqual(mockProjects);
    });
  });

  describe('Tech News', () => {
    it('should update tech news', () => {
      const mockNews = [
        {
          id: '1',
          title: 'Big Tech News',
          summary: 'Important news',
          content: 'Full content',
          source: 'techcrunch',
          sourceUrl: 'https://techcrunch.com/article',
          category: 'tech',
          author: 'Tech Reporter',
          readCount: 5000,
          comments: 100,
          tags: ['tech', 'startup'],
          credibility: 85,
          credibilityReason: 'Established source',
          time: new Date().toISOString(),
          image: 'https://example.com/image.jpg'
        }
      ];

      useHotspotStore.setState({ techNews: mockNews });
      expect(useHotspotStore.getState().techNews).toEqual(mockNews);
    });
  });
});
