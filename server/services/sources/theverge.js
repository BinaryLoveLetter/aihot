import { createRssSource } from './rssSource.js';

export const theVergeSource = createRssSource({
  id: 'theverge',
  name: 'The Verge',
  url: 'https://www.theverge.com/rss/index.xml',
  category: 'tech',
  credibility: 85
});
