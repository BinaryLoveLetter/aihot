import { createRssSource } from './rssSource.js';

export const ventureBeatSource = createRssSource({
  id: 'venturebeat',
  name: 'VentureBeat',
  url: 'https://venturebeat.com/category/ai/feed/',
  category: 'ai',
  credibility: 82
});
