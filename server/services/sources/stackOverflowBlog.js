import { createRssSource } from './rssSource.js';

export const stackOverflowBlogSource = createRssSource({
  id: 'stackoverflow-blog',
  name: 'Stack Overflow Blog',
  url: 'https://stackoverflow.blog/feed/',
  category: 'code',
  credibility: 85
});
