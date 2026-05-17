import axios from 'axios';
import * as cheerio from 'cheerio';
import { createStableId, cleanText } from './utils.js';

export const githubTrendingSource = {
  id: 'github-trending',
  name: 'GitHub Trending',
  category: 'code',
  priority: 1,
  enabled: true,
  timeoutMs: 10000,
  maxItems: 20,

  async fetch() {
    const { data: html } = await axios.get('https://github.com/trending?since=daily', {
      timeout: this.timeoutMs,
      headers: {
        'User-Agent': 'AihotBot/1.0'
      }
    });

    const $ = cheerio.load(html);

    return $('article.Box-row')
      .slice(0, this.maxItems)
      .map((_, el) => {
        const $el = $(el);
        const titleRaw = $el.find('h2 a').text().replace(/\s+/g, ' ').trim();
        const href = $el.find('h2 a').attr('href') || '';
        const description = cleanText($el.find('p').text());
        const starsText = $el.find('a[href$="/stargazers"]').text().trim();
        const stars = parseInt(starsText.replace(/[^\d]/g, ''), 10) || 0;
        const todayStarsText = $el.find('span.d-inline-block.float-sm-right').text().trim();
        const todayStars = parseInt(todayStarsText.replace(/[^\d]/g, ''), 10) || 0;

        const title = cleanText(titleRaw.replace(' / ', '/'));
        const sourceUrl = href ? `https://github.com${href}` : '';

        return {
          id: createStableId('GitHub Trending', title, sourceUrl),
          title,
          summary: description,
          content: description,
          source: 'GitHub Trending',
          sourceUrl,
          category: 'code',
          hotIndex: todayStars + stars,
          trend: 'up',
          credibility: 85,
          credibilityReason: 'GitHub Trending daily',
          time: new Date().toISOString(),
          image: ''
        };
      })
      .get()
      .filter(item => item.title && item.sourceUrl);
  }
};
