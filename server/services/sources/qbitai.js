import { createRssSource } from './rssSource.js';

export const qbitaiSource = createRssSource({
  id: 'qbitai',
  name: '量子位',
  url: 'https://www.qbitai.com/feed',
  category: 'ai',
  priority: 1,
  credibility: 80
});
