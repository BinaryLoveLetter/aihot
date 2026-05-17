import express from 'express';
import { testWechatWebhook } from '../services/wechat.js';
import { restartJob, testPush } from '../services/scheduler.js';
import { settingsRepository } from '../models/repository.js';
import { validateSettings } from '../middleware/validator.js';
import { requireAdminAuth } from '../middleware/adminAuth.js';

const router = express.Router();

router.get('/', requireAdminAuth, async (req, res) => {
  try {
    const settings = await settingsRepository.get();
    res.json(settings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/', requireAdminAuth, validateSettings, async (req, res) => {
  try {
    const settings = req.body;
    await settingsRepository.update(settings);
    restartJob();
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/wechat/test', requireAdminAuth, async (req, res) => {
  const { webhook } = req.body;

  if (!webhook) {
    res.status(400).json({ error: 'Webhook URL is required' });
    return;
  }

  const success = await testWechatWebhook(webhook);
  res.json({ success });
});

router.post('/push/test', requireAdminAuth, async (req, res) => {
  try {
    await testPush();
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
