import { createRssSource } from './rssSource.js';

export const techcrunchSource = createRssSource({
  id: 'techcrunch',
  name: 'TechCrunch',
  url: 'https://techcrunch.com/feed/',
  category: 'tech',
  credibility: 85
});
