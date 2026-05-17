import express from 'express';
import { hotspotRepository } from '../models/repository.js';

const router = express.Router();

const categoryMeta = {
  ai: { name: 'AI', icon: '🤖' },
  code: { name: '开源代码', icon: '💻' },
  tech: { name: '科技', icon: '💻' },
  product: { name: '产品', icon: '🚀' },
  research: { name: '研究', icon: '🗂️' },
  finance: { name: '金融', icon: '💰' },
  auto: { name: '汽车', icon: '🚗' },
  entertainment: { name: '娱乐', icon: '🎬' },
  sports: { name: '体育', icon: '⚽' }
};

router.get('/', async (req, res) => {
  try {
    const hotspots = await hotspotRepository.getAll('all', 1000, 0);
    const counts = new Map();

    for (const item of hotspots) {
      if (!item.category) continue;
      counts.set(item.category, (counts.get(item.category) || 0) + 1);
    }

    const categories = [
      { id: 'all', name: '全部', icon: '🔥', count: hotspots.length },
      ...Array.from(counts.entries())
        .sort((a, b) => b[1] - a[1])
        .map(([id, count]) => ({
          id,
          name: categoryMeta[id]?.name || id,
          icon: categoryMeta[id]?.icon || '🔥',
          count
        }))
    ];

    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
