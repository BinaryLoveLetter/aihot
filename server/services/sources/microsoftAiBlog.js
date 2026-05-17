import { createRssSource } from './rssSource.js';

export const microsoftAiBlogSource = createRssSource({
  id: 'microsoft-ai-blog',
  name: 'Microsoft AI Blog',
  url: 'https://blogs.microsoft.com/ai/feed/',
  category: 'ai',
  credibility: 90
});
