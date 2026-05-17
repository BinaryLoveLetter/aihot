import crypto from 'crypto';

export function createStableId(source, title, sourceUrl) {
  return crypto
    .createHash('sha256')
    .update(`${source}|${title}|${sourceUrl || ''}`)
    .digest('hex')
    .slice(0, 16);
}
