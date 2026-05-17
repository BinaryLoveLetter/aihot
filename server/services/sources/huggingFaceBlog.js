import { createRssSource } from './rssSource.js';

export const huggingFaceBlogSource = createRssSource({
  id: 'huggingface-blog',
  name: 'Hugging Face Blog',
  url: 'https://huggingface.co/blog/feed.xml',
  category: 'ai',
  priority: 1,
  credibility: 80
});
