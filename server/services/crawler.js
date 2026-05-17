import axios from 'axios';
import * as cheerio from 'cheerio';
import { generateHotspots } from '../data/mockData.js';
import { generateBlogPosts } from '../data/mockBlogData.js';
import { analyzeCredibility } from './credibility.js';
import { hotspotRepository, blogPostRepository } from '../models/repository.js';
import logger from '../utils/logger.js';

async function fetchWeiboHotspots() {
  logger.debug('开始抓取微博热点...');
  try {
    return [];
  } catch (error) {
    logger.warn('微博抓取失败:', error.message);
    return [];
  }
}

async function fetchZhihuHotspots() {
  logger.debug('开始抓取知乎热点...');
  try {
    return [];
  } catch (error) {
    logger.warn('知乎抓取失败:', error.message);
    return [];
  }
}

async function fetchDouyinHotspots() {
  logger.debug('开始抓取抖音热点...');
  try {
    return [];
  } catch (error) {
    logger.warn('抖音抓取失败:', error.message);
    return [];
  }
}

async function fetchBilibiliHotspots() {
  logger.debug('开始抓取B站热点...');
  try {
    return [];
  } catch (error) {
    logger.warn('B站抓取失败:', error.message);
    return [];
  }
}

async function fetchTwitterHotspots() {
  logger.debug('开始抓取Twitter热点...');
  try {
    return [];
  } catch (error) {
    logger.warn('Twitter抓取失败:', error.message);
    return [];
  }
}

async function fetchTechBlogs() {
  logger.debug('开始抓取技术博客...');
  try {
    return [];
  } catch (error) {
    logger.warn('博客抓取失败:', error.message);
    return [];
  }
}

export async function refreshHotspots() {
  logger.info('开始刷新热点数据...');

  try {
    const [weibo, zhihu, douyin, bilibili, twitter] = await Promise.allSettled([
      fetchWeiboHotspots(),
      fetchZhihuHotspots(),
      fetchDouyinHotspots(),
      fetchBilibiliHotspots(),
      fetchTwitterHotspots()
    ]);

    const fetchedHotspots = [];
    const results = [weibo, zhihu, douyin, bilibili, twitter];
    results.forEach(result => {
      if (result.status === 'fulfilled' && result.value.length > 0) {
        fetchedHotspots.push(...result.value);
      }
    });

    let hotspots = fetchedHotspots;
    if (hotspots.length === 0) {
      logger.info('未抓取到实时热点，使用模拟数据');
      hotspots = generateHotspots();
    }

    for (const hotspot of hotspots) {
      const { credibility, credibilityReason } = analyzeCredibility(hotspot, hotspots);
      hotspot.credibility = credibility;
      hotspot.credibilityReason = credibilityReason;
    }

    await hotspotRepository.insertMany(hotspots);

    logger.info(`成功刷新 ${hotspots.length} 条热点`);
    return hotspots;
  } catch (error) {
    logger.error('刷新热点失败:', error);
    throw error;
  }
}

export async function refreshBlogPosts() {
  logger.info('开始刷新博客数据...');

  try {
    const fetchedPosts = await fetchTechBlogs();

    let posts = fetchedPosts;
    if (posts.length === 0) {
      logger.info('未抓取到博客文章，使用模拟数据');
      posts = generateBlogPosts();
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
