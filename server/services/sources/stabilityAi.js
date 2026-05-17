import { createRssSource } from './rssSource.js';

export const stabilityAiBlogSource = createRssSource({
  id: 'stability-ai-blog',
  name: 'Stability AI',
  url: 'https://stability.ai/news/rss',
  category: 'ai',
  credibility: 85
});
