import { createRssSource } from './rssSource.js';

export const infoqSource = createRssSource({
  id: 'infoq',
  name: 'InfoQ',
  url: 'https://feed.infoq.com/',
  category: 'tech',
  credibility: 82
});
