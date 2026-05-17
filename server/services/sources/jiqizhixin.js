import { createRssSource } from './rssSource.js';

export const jiqizhixinSource = createRssSource({
  id: 'jiqizhixin',
  name: '机器之心',
  url: 'https://www.jiqizhixin.com/rss',
  category: 'ai',
  priority: 1,
  credibility: 82
});
