import { createRssSource } from './rssSource.js';

export const wiredSource = createRssSource({
  id: 'wired',
  name: 'Wired',
  url: 'https://www.wired.com/feed/rss',
  category: 'tech',
  credibility: 85
});
