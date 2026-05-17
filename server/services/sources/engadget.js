import { createRssSource } from './rssSource.js';

export const engadgetSource = createRssSource({
  id: 'engadget',
  name: 'Engadget',
  url: 'https://www.engadget.com/rss.xml',
  category: 'tech',
  credibility: 82
});
