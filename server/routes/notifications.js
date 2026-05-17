import express from 'express';
import { notificationRepository } from '../models/repository.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const notifications = await notificationRepository.getAll();
    res.json(notifications);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
