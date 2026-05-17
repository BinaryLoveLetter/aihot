import { createRssSource } from './rssSource.js';

export const arsTechnicaSource = createRssSource({
  id: 'ars-technica',
  name: 'Ars Technica',
  url: 'https://feeds.arstechnica.com/arstechnica/index',
  category: 'tech',
  credibility: 86
});
