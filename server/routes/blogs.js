import express from 'express';
import { refreshBlogPosts } from '../services/crawler.js';
import { blogPostRepository } from '../models/repository.js';
import { validatePagination } from '../middleware/validator.js';
import { requireAdminAuth } from '../middleware/adminAuth.js';

const router = express.Router();

router.get('/', validatePagination, async (req, res) => {
  try {
    const { category, page = 1, limit = 20 } = req.query;
    const offset = (page - 1) * limit;

    const rows = await blogPostRepository.getAll(category, parseInt(limit), offset);

    res.json({
      data: rows,
      total: rows.length,
      page: parseInt(page)
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const post = await blogPostRepository.getById(id);

    if (!post) {
      res.status(404).json({ error: '博客文章不存在' });
      return;
    }

    res.json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/hot/list', async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    const posts = await blogPostRepository.getHotList(parseInt(limit));
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/refresh', requireAdminAuth, async (req, res) => {
  try {
    const posts = await refreshBlogPosts();
    res.json({ success: true, data: posts });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
