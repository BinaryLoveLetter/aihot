import { createRssSource } from './rssSource.js';

export const geekparkSource = createRssSource({
  id: 'geekpark',
  name: '极客公园',
  url: 'https://www.geekpark.net/rss',
  category: 'tech',
  credibility: 78
});
