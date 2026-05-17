import { createRssSource } from './rssSource.js';

export const productHuntSource = createRssSource({
  id: 'product-hunt',
  name: 'Product Hunt',
  url: 'https://www.producthunt.com/feed',
  category: 'product',
  credibility: 78
});
