export function normalizeTitle(title) {
  return title
    .toLowerCase()
    .replace(/\s+/g, '')
    .replace(/[^一-龥a-z0-9]/g, '');
}

export function dedupKey(hotspot) {
  if (hotspot.sourceUrl) {
    return `url:${hotspot.sourceUrl}`;
  }
  return `src:${hotspot.source}:${normalizeTitle(hotspot.title)}`;
}

export function deduplicateHotspots(hotspots) {
  const seen = new Set();
  const result = [];

  for (const item of hotspots) {
    const key = dedupKey(item);
    if (!seen.has(key)) {
      seen.add(key);
      result.push(item);
    }
  }

  return result;
}
