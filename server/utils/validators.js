export function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

export function validateUrl(url) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

export function validateWebhook(webhook) {
  if (!webhook || typeof webhook !== 'string') return false;
  return webhook.startsWith('https://qyapi.weixin.qq.com/');
}

export function validateTime(time) {
  const re = /^([01]?[0-9]|2[0-3]):([0-5][0-9])$/;
  return re.test(time);
}

export function validateFrequency(frequency) {
  const validFrequencies = ['hourly', 'daily', 'twice-daily'];
  return validFrequencies.includes(frequency);
}

export function validateCredibility(credibility) {
  const num = Number(credibility);
  return !isNaN(num) && num >= 0 && num <= 100;
}

export function validateCategory(category) {
  const validCategories = ['all', 'ai', 'finance', 'tech', 'auto', 'entertainment', 'sports', 'weibo', 'zhihu', 'douyin', 'bilibili'];
  return validCategories.includes(category);
}

export function validatePagination(page, limit) {
  const pageNum = Number(page) || 1;
  const limitNum = Number(limit) || 20;
  return {
    page: Math.max(1, pageNum),
    limit: Math.min(100, Math.max(1, limitNum))
  };
}

export function sanitizeString(str) {
  if (typeof str !== 'string') return '';
  return str.trim().replace(/[<>]/g, '');
}

export function validateRequired(value, fieldName) {
  if (value === undefined || value === null || value === '') {
    throw new Error(`${fieldName}不能为空`);
  }
  return true;
}

export function validateLength(str, min, max) {
  const len = str.length;
  if (len < min || len > max) {
    throw new Error(`长度必须在${min}到${max}之间`);
  }
  return true;
}
