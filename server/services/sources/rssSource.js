import Parser from 'rss-parser';
import { createStableId, cleanText, estimateHotIndex } from './utils.js';

const parser = new Parser({
  timeout: 10000,
  headers: {
    'User-Agent': 'AihotBot/1.0'
  }
});

export function createRssSource({
  id,
  name,
  url,
  category,
  credibility = 80,
  priority = 2,
  enabled = true,
  timeoutMs = 10000,
  maxItems = 20
}) {
  return {
    id,
    name,
    category,
    priority,
    enabled,
    timeoutMs,
    maxItems,
    credibility,

    async fetch() {
      const feed = await parser.parseURL(url);

      return feed.items.slice(0, maxItems).map(item => {
        const title = cleanText(item.title || '');
        const sourceUrl = item.link || '';

        return {
          id: createStableId(name, title, sourceUrl),
          title,
          summary: cleanText(item.contentSnippet || item.summary || ''),
          content: cleanText(item.content || item['content:encoded'] || item.contentSnippet || ''),
          source: name,
          sourceUrl,
          category,
          hotIndex: estimateHotIndex(item.isoDate || item.pubDate),
          trend: 'stable',
          credibility,
          credibilityReason: `${name} RSS`,
          time: item.isoDate || item.pubDate || new Date().toISOString(),
          image: ''
        };
      }).filter(item => item.title && item.sourceUrl);
    }
  };
}
