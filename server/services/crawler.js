import { generateHotspots } from '../data/mockData.js';
import { generateBlogPosts } from '../data/mockBlogData.js';
import { analyzeCredibility } from './credibility.js';
import { hotspotRepository, blogPostRepository } from '../models/repository.js';
import { sources } from './sources/index.js';
import { dedupeHotspots } from './sources/utils.js';
import logger from '../utils/logger.js';

const isProduction = process.env.NODE_ENV === 'production';

// ── per-source cache ──────────────────────────────────────────────
const sourceCache = new Map();

const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

function getCached(sourceId) {
  const entry = sourceCache.get(sourceId);
  if (!entry) return null;
  if (Date.now() - entry.timestamp > CACHE_TTL_MS) {
    sourceCache.delete(sourceId);
    return null;
  }
  return entry.data;
}

function setCache(sourceId, data) {
  sourceCache.set(sourceId, { data, timestamp: Date.now() });
}

// ── run a single source with timeout & cache fallback ─────────────
async function fetchSource(source) {
  const timeoutMs = source.timeoutMs || 10000;

  try {
    const promise = source.fetch();
    const result = await Promise.race([
      promise,
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error(`Timeout after ${timeoutMs}ms`)), timeoutMs)
      )
    ]);

    if (Array.isArray(result) && result.length > 0) {
      setCache(source.id, result);
      return { source, data: result, ok: true };
    }

    // empty result — try cache
    const cached = getCached(source.id);
    if (cached && cached.length > 0) {
      logger.info(`${source.name} 返回空数据，使用缓存 (${cached.length} 条)`);
      return { source, data: cached, ok: true };
    }

    return { source, data: [], ok: true };
  } catch (err) {
    logger.warn(`${source.name} 抓取失败:`, err.message || err);

    const cached = getCached(source.id);
    if (cached && cached.length > 0) {
      logger.info(`${source.name} 降级使用缓存 (${cached.length} 条)`);
      return { source, data: cached, ok: true };
    }

    return { source, data: [], ok: false, error: err };
  }
}

// ── run a batch of sources concurrently ───────────────────────────
async function runBatch(sourceList, concurrency) {
  const results = [];
  const queue = [...sourceList];

  async function worker() {
    while (queue.length > 0) {
      const source = queue.shift();
      if (!source) break;
      const result = await fetchSource(source);
      results.push(result);
    }
  }

  const workers = Array.from({ length: Math.min(concurrency, queue.length) }, () => worker());
  await Promise.all(workers);

  return results;
}

// ── main refresh entry ────────────────────────────────────────────
export async function refreshHotspots(options = {}) {
  const {
    priority = 'all',
    concurrency = 5
  } = options;

  logger.info(`开始刷新热点数据 (priority=${priority}, concurrency=${concurrency})...`);

  try {
    // filter
    let targets = sources;
    if (priority !== 'all') {
      targets = sources.filter(s => s.priority === priority);
    }
    targets = targets.filter(s => s.enabled !== false);

    if (targets.length === 0) {
      logger.info('没有可用的数据源');
      return [];
    }

    // sort by priority (ascending) for deterministic order
    targets.sort((a, b) => (a.priority || 99) - (b.priority || 99));

    const results = await runBatch(targets, concurrency);

    // collect successful data
    const fetchedHotspots = [];
    let successCount = 0;
    let failCount = 0;

    for (const { source, data, ok } of results) {
      if (ok && data.length > 0) {
        fetchedHotspots.push(...data);
        successCount++;
        logger.info(`${source.name} ✓ ${data.length} 条`);
      } else if (ok) {
        successCount++;
        logger.info(`${source.name} ✓ 0 条`);
      } else {
        failCount++;
      }
    }

    logger.info(`抓取完成: ${successCount} 成功, ${failCount} 失败`);

    // dedup
    let hotspots = dedupeHotspots(fetchedHotspots);

    // fallback to mock only in dev when nothing at all
    if (hotspots.length === 0) {
      if (!isProduction) {
        logger.info('未抓取到实时热点，开发环境使用模拟数据');
        hotspots = generateHotspots();
      } else {
        logger.info('未抓取到实时热点，生产环境不生成模拟数据');
      }
    }

    // credibility
    for (const hotspot of hotspots) {
      const { credibility, credibilityReason } = analyzeCredibility(hotspot, hotspots);
      hotspot.credibility = credibility;
      hotspot.credibilityReason = credibilityReason;
    }

    // store
    await hotspotRepository.insertMany(hotspots);

    logger.info(`成功刷新 ${hotspots.length} 条热点`);
    return hotspots;
  } catch (error) {
    logger.error('刷新热点失败:', error);
    throw error;
  }
}

// ── blogs (unchanged skeleton — real blog sources not wired yet) ──
async function fetchTechBlogs() {
  return [];
}

export async function refreshBlogPosts() {
  logger.info('开始刷新博客数据...');

  try {
    const fetchedPosts = await fetchTechBlogs();

    let posts = fetchedPosts;
    if (posts.length === 0) {
      if (!isProduction) {
        logger.info('未抓取到博客文章，开发环境使用模拟数据');
        posts = generateBlogPosts();
      } else {
        logger.info('未抓取到博客文章，生产环境不生成模拟数据');
      }
    }

    const authoritativeBlogs = ['OpenAI官方博客', 'Apple Developer', 'AWS官方博客', 'Microsoft Azure', 'Google DeepMind', 'Meta AI', '阿里云开发者', '腾讯技术工程', 'NVIDIA Developer', 'Tesla'];

    for (const post of posts) {
      let score = 60;
      let reasons = [];

      if (authoritativeBlogs.includes(post.source)) {
        score += 25;
        reasons.push('来源权威');
      }

      if (post.readCount > 50000) {
        score += 10;
        reasons.push('阅读量大');
      }

      if (post.author && post.author.includes('Team')) {
        score += 5;
        reasons.push('官方团队发布');
      }

      post.credibility = Math.min(100, score);
      post.credibilityReason = reasons.join('，');
    }

    await blogPostRepository.insertMany(posts);

    logger.info(`成功刷新 ${posts.length} 篇博客`);
    return posts;
  } catch (error) {
    logger.error('刷新博客失败:', error);
    throw error;
  }
}

export async function refreshAll() {
  await refreshHotspots();
  await refreshBlogPosts();
}
