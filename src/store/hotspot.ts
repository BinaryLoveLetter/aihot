import { create } from 'zustand';
import { Hotspot, HotspotDetail, Category, UserSettings, Notification, BlogPost, GitHubProject, TechNews } from '../types';
import { hotspotsApi, blogsApi, githubApi, techNewsApi, searchApi, categoriesApi, settingsApi, notificationsApi } from '../api/client';
import { AxiosError } from 'axios';
import { storage } from '../utils/storage';

interface HotspotStore {
  hotspots: Hotspot[];
  blogs: BlogPost[];
  githubProjects: GitHubProject[];
  techNews: TechNews[];
  categories: Category[];
  selectedCategory: string;
  timeRange: 'all' | 'today' | 'week' | 'month';
  searchKeyword: string;
  currentHotspot: HotspotDetail | null;
  currentBlog: BlogPost | null;
  settings: UserSettings | null;
  notifications: Notification[];
  isLoading: boolean;
  total: number;
  page: number;
  lastUpdate: string | null;
  error: string | null;

  fetchHotspots: (category?: string, page?: number, timeRange?: string) => Promise<void>;
  search: (keyword: string) => Promise<void>;
  fetchHotspotDetail: (id: string) => Promise<void>;
  fetchCategories: () => Promise<void>;
  setSelectedCategory: (category: string) => void;
  setTimeRange: (timeRange: 'all' | 'today' | 'week' | 'month') => void;
  setSearchKeyword: (keyword: string) => void;
  clearHotspotDetail: () => void;
  refreshHotspots: () => Promise<void>;
  clearError: () => void;

  fetchSettings: () => Promise<void>;
  updateSettings: (settings: Partial<UserSettings>) => Promise<void>;
  testWechat: (webhook: string) => Promise<boolean>;
  testPush: () => Promise<void>;
  fetchNotifications: () => Promise<void>;

  fetchBlogs: (category?: string, page?: number) => Promise<void>;
  fetchHotBlogs: (limit?: number) => Promise<void>;
  fetchBlogDetail: (id: string) => Promise<void>;
  clearBlogDetail: () => void;
  refreshBlogs: () => Promise<void>;

  fetchGitHubProjects: () => Promise<void>;
  refreshGitHubProjects: () => Promise<void>;

  fetchTechNews: () => Promise<void>;
  refreshTechNews: () => Promise<void>;
}

const getErrorMessage = (error: unknown, fallback: string): string => {
  if (error instanceof AxiosError) {
    return error.response?.data?.message || error.message || fallback;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return fallback;
};

// 从本地存储恢复状态
const savedSelectedCategory = storage.get<string>('selectedCategory', 'all');
const legacyCategoryMap: Record<string, string> = {
  'ai-all': 'ai',
  'ai-agent': 'ai',
  'ai-model': 'ai',
  'ai-product': 'product',
  'ai-open': 'code',
  'ai-paper': 'research',
  'ai-tutorial': 'ai',
  'ai-industry': 'tech',
  'ai-view': 'ai',
  'ai-image': 'ai',
  'ai-video': 'ai',
  'ai-audio': 'ai',
  'ai-code': 'code',
  'ai-robot': 'ai'
};

const normalizeCategory = (category?: string) => {
  if (!category || category === 'all') return 'all';
  return legacyCategoryMap[category] || category;
};

const normalizeLastUpdate = (value: unknown): string | null => {
  if (!value) return null;
  if (typeof value === 'string') return value;
  if (typeof value === 'object' && 'time' in value) {
    const time = (value as { time?: unknown }).time;
    return typeof time === 'string' ? time : null;
  }
  return null;
};

const savedTimeRange = storage.get<'all' | 'today' | 'week' | 'month'>('timeRange', 'all');

export const useHotspotStore = create<HotspotStore>((set, get) => ({
  hotspots: [],
  blogs: [],
  githubProjects: [],
  techNews: [],
  categories: [],
  selectedCategory: savedSelectedCategory || 'all',
  timeRange: savedTimeRange || 'all',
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

  fetchHotspots: async (category, page = 1, timeRange) => {
    set({ isLoading: true, error: null });
    try {
      const selectedCat = normalizeCategory(category || get().selectedCategory);
      const selectedTimeRange = timeRange || get().timeRange;
      const apiTimeRange = selectedTimeRange === 'all' ? undefined : selectedTimeRange;
      const response = await hotspotsApi.getHotspots(selectedCat, page, 10, apiTimeRange);
      set({
        hotspots: response.data.data,
        total: response.data.total,
        page: response.data.page,
        lastUpdate: normalizeLastUpdate(response.data.lastUpdate),
        isLoading: false
      });
    } catch (err) {
      set({ isLoading: false, error: getErrorMessage(err, '获取热点失败') });
    }
  },

  search: async (keyword) => {
    set({ isLoading: true, searchKeyword: keyword, error: null });
    try {
      const response = await searchApi.search(keyword);
      set({
        hotspots: response.data.data,
        total: response.data.total,
        isLoading: false
      });
    } catch (err) {
      set({ isLoading: false, error: getErrorMessage(err, '搜索失败') });
    }
  },

  fetchHotspotDetail: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const response = await hotspotsApi.getHotspot(id);
      set({
        currentHotspot: response.data,
        isLoading: false
      });
    } catch (err) {
      set({ isLoading: false, error: getErrorMessage(err, '获取详情失败') });
    }
  },

  fetchCategories: async () => {
    set({ error: null });
    try {
      const response = await categoriesApi.getCategories();
      const categories = response.data;
      const selectedCategory = normalizeCategory(get().selectedCategory);
      const hasSelectedCategory = categories.some((category: Category) => category.id === selectedCategory);
      const nextSelectedCategory = hasSelectedCategory ? selectedCategory : 'all';

      set({
        categories,
        selectedCategory: nextSelectedCategory
      });
      storage.set('selectedCategory', nextSelectedCategory);
    } catch (err) {
      set({ error: getErrorMessage(err, '获取分类失败') });
    }
  },

  setSelectedCategory: (category) => {
    const normalizedCategory = normalizeCategory(category);
    set({ selectedCategory: normalizedCategory });
    storage.set('selectedCategory', normalizedCategory);
  },

  setTimeRange: (timeRange) => {
    set({ timeRange });
    storage.set('timeRange', timeRange);
  },

  setSearchKeyword: (keyword) => {
    set({ searchKeyword: keyword });
  },

  clearHotspotDetail: () => {
    set({ currentHotspot: null });
  },

  clearError: () => {
    set({ error: null });
  },

  refreshHotspots: async () => {
    set({ isLoading: true, error: null });
    try {
      try {
        await hotspotsApi.refresh({ priority: 1, concurrency: 4 });
      } catch (refreshErr) {
        const statusCode = typeof refreshErr === 'object' && refreshErr && 'statusCode' in refreshErr
          ? (refreshErr as { statusCode?: number }).statusCode
          : undefined;
        if (statusCode !== 401 && statusCode !== 403) {
          throw refreshErr;
        }
      }
      const selectedCat = normalizeCategory(get().selectedCategory);
      const selectedTimeRange = get().timeRange;
      const apiTimeRange = selectedTimeRange === 'all' ? undefined : selectedTimeRange;
      const response = await hotspotsApi.getHotspots(selectedCat, 1, 10, apiTimeRange);
      set({
        hotspots: response.data.data,
        total: response.data.total,
        lastUpdate: normalizeLastUpdate(response.data.lastUpdate),
        isLoading: false
      });
    } catch (err) {
      set({ isLoading: false, error: getErrorMessage(err, '刷新热点失败') });
    }
  },

  fetchSettings: async () => {
    set({ error: null });
    try {
      const response = await settingsApi.getSettings();
      set({ settings: response.data });
    } catch (err) {
      set({ error: getErrorMessage(err, '获取设置失败') });
    }
  },

  updateSettings: async (newSettings) => {
    set({ error: null });
    try {
      const currentSettings = get().settings;
      const updated = { ...currentSettings, ...newSettings };
      await settingsApi.updateSettings(updated);
      set({ settings: updated as UserSettings });
    } catch (err) {
      set({ error: getErrorMessage(err, '更新设置失败') });
    }
  },

  testWechat: async (webhook) => {
    try {
      const response = await settingsApi.testWechat(webhook);
      return response.data.success;
    } catch {
      return false;
    }
  },

  testPush: async () => {
    await settingsApi.testPush();
  },

  fetchBlogs: async (category?: string, page?: number) => {
    set({ isLoading: true, error: null });
    try {
      const response = await blogsApi.getBlogs(category, page, 10);
      set({
        blogs: response.data.data,
        total: response.data.total,
        page: response.data.page,
        isLoading: false
      });
    } catch (err) {
      set({ isLoading: false, error: getErrorMessage(err, '获取博客失败') });
    }
  },

  fetchHotBlogs: async (limit?: number) => {
    set({ isLoading: true, error: null });
    try {
      const response = await blogsApi.getHotBlogs(limit);
      set({
        blogs: response.data,
        isLoading: false
      });
    } catch (err) {
      set({ isLoading: false, error: getErrorMessage(err, '获取热门博客失败') });
    }
  },

  fetchBlogDetail: async (id: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await blogsApi.getBlog(id);
      set({
        currentBlog: response.data,
        isLoading: false
      });
    } catch (err) {
      set({ isLoading: false, error: getErrorMessage(err, '获取博客详情失败') });
    }
  },

  clearBlogDetail: () => {
    set({ currentBlog: null });
  },

  refreshBlogs: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await blogsApi.getHotBlogs(10);
      set({
        blogs: response.data,
        isLoading: false
      });
    } catch (err) {
      set({ isLoading: false, error: getErrorMessage(err, '刷新博客失败') });
    }
  },

  fetchGitHubProjects: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await githubApi.getProjects();
      set({
        githubProjects: response.data,
        isLoading: false
      });
    } catch (err) {
      set({ isLoading: false, error: getErrorMessage(err, '获取GitHub项目失败') });
    }
  },

  refreshGitHubProjects: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await githubApi.getProjects();
      set({
        githubProjects: response.data,
        isLoading: false
      });
    } catch (err) {
      set({ isLoading: false, error: getErrorMessage(err, '刷新GitHub项目失败') });
    }
  },

  fetchTechNews: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await techNewsApi.getNews();
      set({
        techNews: response.data,
        isLoading: false
      });
    } catch (err) {
      set({ isLoading: false, error: getErrorMessage(err, '获取技术新闻失败') });
    }
  },

  refreshTechNews: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await techNewsApi.getNews();
      set({
        techNews: response.data,
        isLoading: false
      });
    } catch (err) {
      set({ isLoading: false, error: getErrorMessage(err, '刷新技术新闻失败') });
    }
  },

  fetchNotifications: async () => {
    set({ error: null });
    try {
      const response = await notificationsApi.getNotifications();
      set({ notifications: response.data });
    } catch (err) {
      set({ error: getErrorMessage(err, '获取通知失败') });
    }
  }
}));
