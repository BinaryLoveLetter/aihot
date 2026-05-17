import axios from 'axios';
import * as cheerio from 'cheerio';
import { createStableId, cleanText, estimateHotIndex } from './utils.js';

const NEWS_URL = 'https://www.anthropic.com/research';

export const anthropicNewsSource = {
  id: 'anthropic-news',
  name: 'Anthropic News',
  category: 'ai',
  priority: 1,
  enabled: true,
  timeoutMs: 10000,
  maxItems: 20,

  async fetch() {
    const { data: html } = await axios.get(NEWS_URL, {
      timeout: this.timeoutMs,
      headers: {
        'User-Agent': 'AihotBot/1.0'
      }
    });

    const $ = cheerio.load(html);
    const items = [];

    $('a').each((_, el) => {
      const $el = $(el);
      const href = $el.attr('href') || '';
      const title = cleanText($el.text());

      const isResearchLink =
        (href.startsWith('/research/') || href.includes('anthropic.com/research/')) &&
        href.length > 15 &&
        title.length > 10;

      if (isResearchLink) {
        const sourceUrl = href.startsWith('https') ? href : `https://www.anthropic.com${href}`;

        items.push({
          id: createStableId('Anthropic News', title, sourceUrl),
          title,
          summary: '',
          content: '',
          source: 'Anthropic News',
          sourceUrl,
          category: 'ai',
          hotIndex: estimateHotIndex(new Date().toISOString()),
          trend: 'stable',
          credibility: 90,
          credibilityReason: 'Anthropic 官方研究',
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
