import { createRssSource } from './rssSource.js';

export const theNextWebSource = createRssSource({
  id: 'tnw',
  name: 'The Next Web',
  url: 'https://thenextweb.com/feed',
  category: 'tech',
  credibility: 80
});
