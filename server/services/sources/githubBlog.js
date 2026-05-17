import { createRssSource } from './rssSource.js';

export const githubBlogSource = createRssSource({
  id: 'github-blog',
  name: 'GitHub Blog',
  url: 'https://github.blog/feed/',
  category: 'code',
  credibility: 90
});
