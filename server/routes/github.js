import express from 'express';
import { githubRepository } from '../models/repository.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const projects = await githubRepository.getAll();
    res.json(projects);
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
