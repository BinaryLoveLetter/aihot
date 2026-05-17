import { createRssSource } from './rssSource.js';

export const deepmindBlogSource = createRssSource({
  id: 'deepmind-blog',
  name: 'Google DeepMind Blog',
  url: 'https://deepmind.google/blog/rss.xml',
  category: 'ai',
  priority: 1,
  credibility: 92
});
