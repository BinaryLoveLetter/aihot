import { createRssSource } from './rssSource.js';

export const nvidiaBlogSource = createRssSource({
  id: 'nvidia-blog',
  name: 'NVIDIA Blog',
  url: 'https://blogs.nvidia.com/feed/',
  category: 'ai',
  credibility: 92
});
