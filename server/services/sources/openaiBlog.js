import axios from 'axios';
import * as cheerio from 'cheerio';
import { createStableId, cleanText, estimateHotIndex } from './utils.js';

const BLOG_URL = 'https://openai.com/blog/';

export const openaiBlogSource = {
  id: 'openai-blog',
  name: 'OpenAI Blog',
  category: 'ai',
  priority: 1,
  enabled: true,
  timeoutMs: 10000,
  maxItems: 20,

  async fetch() {
    const { data: html } = await axios.get(BLOG_URL, {
      timeout: this.timeoutMs,
      headers: {
        'User-Agent': 'AihotBot/1.0'
      }
    });

    const $ = cheerio.load(html);
    const items = [];

    $('a[href^="/blog/"]').each((_, el) => {
      const $el = $(el);
      const href = $el.attr('href') || '';
      const title = cleanText($el.text());
      const sourceUrl = href.startsWith('https') ? href : `https://openai.com${href}`;

      if (title && href && href !== '/blog/' && title.length > 5) {
        items.push({
          id: createStableId('OpenAI Blog', title, sourceUrl),
          title,
          summary: '',
          content: '',
          source: 'OpenAI Blog',
          sourceUrl,
          category: 'ai',
          hotIndex: estimateHotIndex(new Date().toISOString()),
          trend: 'stable',
          credibility: 90,
          credibilityReason: 'OpenAI 官方博客',
          time: new Date().toISOString(),
          image: ''
        });
      }
    });

    const seen = new Set();
    return items.filter(item => {
      if (seen.has(item.sourceUrl)) return false;
      seen.add(item.sourceUrl);
      return true;
    }).slice(0, this.maxItems);
  }
};
