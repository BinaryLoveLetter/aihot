import express from 'express';
import { categoryRepository } from '../models/repository.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const categories = await categoryRepository.getAll();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
