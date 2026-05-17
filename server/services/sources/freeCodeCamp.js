import { createRssSource } from './rssSource.js';

export const freeCodeCampSource = createRssSource({
  id: 'freecodecamp',
  name: 'freeCodeCamp',
  url: 'https://www.freecodecamp.org/news/rss/',
  category: 'code',
  priority: 3,
  enabled: false,
  credibility: 78
});
