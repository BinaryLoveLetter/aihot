import express from 'express';
import { hotspotRepository } from '../models/repository.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { keyword, startTime, endTime } = req.query;

    if (!keyword) {
      res.json({ data: [], total: 0, page: 1 });
      return;
    }

    let hotspots = await hotspotRepository.getAll();
    
    hotspots = hotspots.filter(h => 
      h.title.toLowerCase().includes(keyword.toLowerCase()) || 
      h.summary.toLowerCase().includes(keyword.toLowerCase())
    );

    if (startTime) {
      hotspots = hotspots.filter(h => new Date(h.time) >= new Date(startTime));
    }

    if (endTime) {
      hotspots = hotspots.filter(h => new Date(h.time) <= new Date(endTime));
    }

    hotspots.sort((a, b) => (b.hotIndex || 0) - (a.hotIndex || 0));

    res.json({
      data: hotspots,
      total: hotspots.length,
      page: 1
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
