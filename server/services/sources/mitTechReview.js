import { createRssSource } from './rssSource.js';

export const mitTechReviewSource = createRssSource({
  id: 'mit-tech-review',
  name: 'MIT Technology Review',
  url: 'https://www.technologyreview.com/feed/',
  category: 'tech',
  credibility: 90
});
