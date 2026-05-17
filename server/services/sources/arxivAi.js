import { createRssSource } from './rssSource.js';

export const arxivAiSource = createRssSource({
  id: 'arxiv-ai',
  name: 'arXiv AI',
  url: 'http://export.arxiv.org/rss/cs.AI',
  category: 'research',
  priority: 1,
  credibility: 88
});
