import axios from 'axios';
import { createStableId, cleanText, estimateHotIndex } from './utils.js';

const API = 'https://hacker-news.firebaseio.com/v0';

export const hackerNewsSource = {
  id: 'hacker-news',
  name: 'Hacker News',
  category: 'tech',
  priority: 1,
  enabled: true,
  timeoutMs: 10000,
  maxItems: 30,

  async fetch() {
    const { data: ids } = await axios.get(`${API}/topstories.json`, {
      timeout: this.timeoutMs
    });

    const topIds = ids.slice(0, this.maxItems);

    const items = await Promise.allSettled(
      topIds.map(id =>
        axios.get(`${API}/item/${id}.json`, { timeout: this.timeoutMs })
      )
    );

    return items
      .filter(r => r.status === 'fulfilled' && r.value.data)
      .map(r => r.value.data)
      .filter(item => item.title && (item.url || item.id))
      .map(item => {
        const title = cleanText(item.title);
        const sourceUrl = item.url || `https://news.ycombinator.com/item?id=${item.id}`;

        return {
          id: createStableId('Hacker News', title, sourceUrl),
          title,
          summary: '',
          content: '',
          source: 'Hacker News',
          sourceUrl,
          category: 'tech',
          hotIndex: item.score || estimateHotIndex(item.time ? item.time * 1000 : undefined),
          trend: 'stable',
          credibility: 75,
          credibilityReason: 'Hacker News top stories',
          time: item.time ? new Date(item.time * 1000).toISOString() : new Date().toISOString(),
          image: ''
        };
      });
  }
};
