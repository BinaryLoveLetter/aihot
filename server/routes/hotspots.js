import express from 'express';
import { refreshHotspots } from '../services/crawler.js';
import { hotspotRepository } from '../models/repository.js';
import { validatePagination } from '../middleware/validator.js';

const router = express.Router();

function requireRefreshAuth(req, res, next) {
  const secret = process.env.REFRESH_SECRET;
  if (!secret) {
    return next();
  }
  const auth = req.headers.authorization;
  if (!auth || auth !== `Bearer ${secret}`) {
    return res.status(401).json({ error: '未授权，需要有效的 REFRESH_SECRET' });
  }
  next();
}

router.get('/', validatePagination, async (req, res) => {
  try {
    const { category, page = 1, limit = 20, timeRange } = req.query;
    const offset = (page - 1) * limit;

    const timeFilter = parseTimeRange(timeRange);

    const rows = await hotspotRepository.getAll(category, parseInt(limit), offset, timeFilter);
    const total = await hotspotRepository.count(category, timeFilter);
    const lastUpdate = await hotspotRepository.getLastUpdate();

    res.json({
      data: rows,
      total,
      page: parseInt(page),
      lastUpdate
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const row = await hotspotRepository.getById(id);
    if (!row) {
      res.status(404).json({ error: '热点不存在' });
      return;
    }

    const relatedRows = await hotspotRepository.getRelated(id, row.category);

    res.json({
      ...row,
      related: relatedRows || []
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/refresh', requireRefreshAuth, async (req, res) => {
  try {
    const { priority, concurrency } = req.body;
    const opts = {};
    if (priority === 1 || priority === 2 || priority === 3 || priority === 'all') {
      opts.priority = priority;
    }
    if (typeof concurrency === 'number' && concurrency >= 1 && concurrency <= 10) {
      opts.concurrency = concurrency;
    }
    const hotspots = await refreshHotspots(opts);
    res.json({ success: true, data: hotspots });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

function parseTimeRange(timeRange) {
  if (!timeRange) return null;

  const now = new Date();
  let startTime;

  switch (timeRange) {
    case 'today':
      startTime = new Date(now.setHours(0, 0, 0, 0)).toISOString();
      break;
    case 'week':
      const dayOfWeek = now.getDay();
      const monday = new Date(now);
      monday.setDate(now.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));
      monday.setHours(0, 0, 0, 0);
      startTime = monday.toISOString();
      break;
    case 'month':
      const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
      startTime = firstDay.toISOString();
      break;
    default:
      return null;
  }

  return startTime;
}

export default router;
