import express from 'express';
import { techNewsRepository } from '../models/repository.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const news = await techNewsRepository.getAll();
    res.json(news);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/refresh', async (req, res) => {
  try {
    res.json({ success: true, data: [] });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
