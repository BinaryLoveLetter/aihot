import { createStableId } from '../../utils/id.js';
import { normalizeTitle, deduplicateHotspots } from '../../utils/dedup.js';

export { createStableId, normalizeTitle };

export function cleanText(value = '') {
  return String(value)
    .replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

export function estimateHotIndex(dateLike) {
  if (!dateLike) return 100;

  const time = new Date(dateLike).getTime();
  if (Number.isNaN(time)) return 100;

  const ageHours = Math.max(1, (Date.now() - time) / 36e5);
  return Math.round(10000 / ageHours);
}

export function dedupeHotspots(items) {
  return deduplicateHotspots(items);
}
