import { createRssSource } from './rssSource.js';

export const cloudflareBlogSource = createRssSource({
  id: 'cloudflare-blog',
  name: 'Cloudflare Blog',
  url: 'https://blog.cloudflare.com/rss/',
  category: 'tech',
  credibility: 90
});
