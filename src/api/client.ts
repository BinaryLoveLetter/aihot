import axios, { AxiosError, AxiosResponse } from 'axios';
import { UserSettings } from '../types';

type Settings = Partial<UserSettings> & {
  wechatWebhook?: string;
  wechatKey?: string;
};

export interface ApiErrorResponse {
  message: string;
  code?: string;
  details?: unknown;
}

export class ApiError extends Error {
  statusCode?: number;
  code?: string;
  details?: unknown;

  constructor(message: string, statusCode?: number, code?: string, details?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api',
  timeout: Number(import.meta.env.VITE_API_TIMEOUT) || 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    // 可以在这里添加认证token
    // const token = localStorage.getItem('token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error: AxiosError) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// 响应拦截器
api.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error: AxiosError<ApiErrorResponse>) => {
    let errorMessage = '网络请求失败，请稍后重试';
    let statusCode: number | undefined;
    let errorCode: string | undefined;

    if (error.response) {
      statusCode = error.response.status;
      const errorData = error.response.data;

      switch (statusCode) {
        case 400:
          errorMessage = errorData?.message || '请求参数错误';
          break;
        case 401:
          errorMessage = '未授权，请重新登录';
          break;
        case 403:
          errorMessage = '拒绝访问';
          break;
        case 404:
          errorMessage = '请求的资源不存在';
          break;
        case 408:
          errorMessage = '请求超时';
          break;
        case 500:
          errorMessage = '服务器内部错误';
          break;
        case 501:
          errorMessage = '服务未实现';
          break;
        case 502:
          errorMessage = '网关错误';
          break;
        case 503:
          errorMessage = '服务不可用';
          break;
        case 504:
          errorMessage = '网关超时';
          break;
        case 505:
          errorMessage = 'HTTP版本不受支持';
          break;
        default:
          errorMessage = errorData?.message || `连接失败 (${statusCode})`;
      }

      errorCode = errorData?.code;
    } else if (error.request) {
      errorMessage = '网络连接失败，请检查网络';
    } else {
      errorMessage = error.message || '请求配置错误';
    }

    const apiError = new ApiError(
      errorMessage,
      statusCode,
      errorCode,
      error.response?.data?.details
    );

    console.error('API Error:', apiError);
    return Promise.reject(apiError);
  }
);

export const hotspotsApi = {
  getHotspots: (category?: string, page?: number, limit?: number, timeRange?: string) =>
    api.get('/hotspots', { params: { category, page, limit, timeRange } }),
  getHotspot: (id: string) => api.get(`/hotspots/${id}`),
  refresh: (options?: { priority?: 1 | 2 | 3 | 'all'; concurrency?: number }) =>
    api.post('/hotspots/refresh', options || {}),
};

export const blogsApi = {
  getBlogs: (category?: string, page?: number, limit?: number) =>
    api.get('/blogs', { params: { category, page, limit } }),
  getBlog: (id: string) => api.get(`/blogs/${id}`),
  getHotBlogs: (limit?: number) => api.get('/blogs/hot/list', { params: { limit } }),
  refresh: () => api.post('/blogs/refresh'),
};

export const githubApi = {
  getProjects: () => api.get('/github'),
  refresh: () => api.post('/github/refresh'),
};

export const techNewsApi = {
  getNews: () => api.get('/technews'),
  refresh: () => api.post('/technews/refresh'),
};

export const searchApi = {
  search: (keyword: string, startTime?: string, endTime?: string) =>
    api.get('/search', { params: { keyword, startTime, endTime } }),
};

export const categoriesApi = {
  getCategories: () => api.get('/categories'),
};

export const settingsApi = {
  getSettings: () => api.get('/settings'),
  updateSettings: (settings: Settings) => api.put('/settings', settings),
  testWechat: (webhook: string) => api.post('/settings/wechat/test', { webhook }),
  testPush: () => api.post('/settings/push/test'),
};

export const notificationsApi = {
  getNotifications: () => api.get('/notifications'),
};

export default api;
