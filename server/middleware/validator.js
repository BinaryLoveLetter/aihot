export const validateSettings = (req, res, next) => {
  const errors = [];

  if (req.body.pushEnabled !== undefined && typeof req.body.pushEnabled !== 'boolean') {
    errors.push('pushEnabled 必须是布尔值');
  }

  if (req.body.pushTime && !/^\d{2}:\d{2}$/.test(req.body.pushTime)) {
    errors.push('pushTime 格式错误，应为 HH:mm');
  }

  if (req.body.pushFrequency && !['hourly', 'daily', 'twice-daily'].includes(req.body.pushFrequency)) {
    errors.push('pushFrequency 必须是 hourly, daily 或 twice-daily');
  }

  if (req.body.categories && !Array.isArray(req.body.categories)) {
    errors.push('categories 必须是数组');
  }

  if (req.body.minCredibility !== undefined) {
    const val = Number(req.body.minCredibility);
    if (isNaN(val) || val < 0 || val > 100) {
      errors.push('minCredibility 必须在 0-100 之间');
    }
  }

  if (req.body.wechatEnabled !== undefined && typeof req.body.wechatEnabled !== 'boolean') {
    errors.push('wechatEnabled 必须是布尔值');
  }

  if (req.body.wechatWebhook && !isValidUrl(req.body.wechatWebhook)) {
    errors.push('wechatWebhook 必须是有效的URL');
  }

  if (errors.length > 0) {
    return res.status(400).json({ error: '验证失败', details: errors });
  }

  next();
};

export const validateSearch = (req, res, next) => {
  if (!req.query.keyword || typeof req.query.keyword !== 'string') {
    return res.status(400).json({ error: 'keyword 参数是必填的' });
  }

  if (req.query.keyword.length > 100) {
    return res.status(400).json({ error: 'keyword 长度不能超过100个字符' });
  }

  if (req.query.startTime && !isValidDate(req.query.startTime)) {
    return res.status(400).json({ error: 'startTime 格式错误' });
  }

  if (req.query.endTime && !isValidDate(req.query.endTime)) {
    return res.status(400).json({ error: 'endTime 格式错误' });
  }

  next();
};

export const validatePagination = (req, res, next) => {
  const { page, limit } = req.query;

  if (page && (isNaN(Number(page)) || Number(page) < 1)) {
    return res.status(400).json({ error: 'page 必须是正整数' });
  }

  if (limit && (isNaN(Number(limit)) || Number(limit) < 1 || Number(limit) > 100)) {
    return res.status(400).json({ error: 'limit 必须在 1-100 之间' });
  }

  next();
};

function isValidUrl(str) {
  try {
    new URL(str);
    return true;
  } catch {
    return false;
  }
}

function isValidDate(str) {
  const date = new Date(str);
  return date instanceof Date && !isNaN(date);
}
