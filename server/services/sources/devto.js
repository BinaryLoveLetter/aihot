import { createRssSource } from './rssSource.js';

export const devtoSource = createRssSource({
  id: 'devto',
  name: 'Dev.to',
  url: 'https://dev.to/feed',
  category: 'code',
  priority: 3,
  enabled: false,
  credibility: 72
});
