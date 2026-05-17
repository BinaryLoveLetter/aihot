import { createRssSource } from './rssSource.js';

export const huxiuSource = createRssSource({
  id: 'huxiu',
  name: '虎嗅',
  url: 'https://huxiu.com/rss',
  category: 'tech',
  credibility: 78
});
