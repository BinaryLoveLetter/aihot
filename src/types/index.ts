export interface Hotspot {
  id: string;
  title: string;
  summary: string;
  content: string;
  source: string;
  sourceUrl?: string;
  category: string;
  hotIndex: number;
  trend: 'up' | 'down' | 'stable';
  credibility: number;
  credibilityReason: string;
  time: string;
  image?: string;
  images?: string[];
  videoUrl?: string;
  isFeatured?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  summary: string;
  content: string;
  source: string;
  sourceUrl?: string;
  category: string;
  author: string;
  readCount: number;
  likeCount: number;
  tags?: string[];
  credibility: number;
  credibilityReason: string;
  time: string;
  image?: string;
}

export interface GitHubProject {
  id: string;
  title: string;
  description: string;
  content: string;
  source: string;
  sourceUrl: string;
  category: string;
  author: string;
  stars: number;
  forks: number;
  language: string;
  languageColor?: string;
  todayStars: number;
  tags?: string[];
  credibility: number;
  credibilityReason: string;
  time: string;
}

export interface TechNews {
  id: string;
  title: string;
  summary: string;
  content: string;
  source: string;
  sourceUrl: string;
  category: string;
  author: string;
  readCount: number;
  comments: number;
  tags?: string[];
  credibility: number;
  credibilityReason: string;
  time: string;
  image?: string;
}

export type ContentItem = Hotspot | BlogPost | GitHubProject | TechNews;

export interface UserSettings {
  id: string;
  pushEnabled: boolean;
  pushTime: string;
  pushFrequency: 'daily' | 'twice-daily' | 'hourly';
  categories: string[];
  minCredibility: number;
  wechatEnabled: boolean;
  wechatWebhook: string;
  wechatKey?: string;
}

export interface Notification {
  id: string;
  title: string;
  content: string;
  hotspots: Hotspot[];
  sentAt: string;
  status: 'success' | 'failed';
}

export interface HotspotDetail extends Hotspot {
  content: string;
  related: Hotspot[];
}

export interface HotspotResponse {
  data: Hotspot[];
  total: number;
  page: number;
  lastUpdate?: string | { id?: number; time?: string };
}

export interface Category {
  id: string;
  name: string;
  icon: string;
  count: number;
}

export interface SearchParams {
  keyword: string;
  startTime?: string;
  endTime?: string;
}

export interface DailyReport {
  id: string;
  date: string;
  title: string;
  summary: string;
  sections: DailySection[];
  createdAt: string;
}

export interface DailySection {
  id: string;
  title: string;
  items: DailyItem[];
}

export interface DailyItem {
  id: string;
  title: string;
  summary: string;
  content?: string;
  sourceUrl?: string;
  category?: string;
  time?: string;
  image?: string;
  images?: string[];
  videoUrl?: string;
}

export type Theme = 'light' | 'dark' | 'system';
