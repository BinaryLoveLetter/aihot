import { createRssSource } from './rssSource.js';

export const kr36Source = createRssSource({
  id: '36kr',
  name: '36氪',
  url: 'https://36kr.com/feed',
  category: 'tech',
  priority: 1,
  credibility: 75
});
