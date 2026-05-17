import cron from 'node-cron';
import { refreshHotspots } from './crawler.js';
import { sendWechatNotification } from './wechat.js';
import { settingsRepository, hotspotRepository, notificationRepository } from '../models/repository.js';
import logger from '../utils/logger.js';

let currentJob = null;

async function getHotspots(settings) {
  const categories = settings.categories || ['all'];
  const allHotspots = await hotspotRepository.getAll('all', 1000, 0);

  return allHotspots
    .filter((hotspot) => hotspot.credibility >= settings.minCredibility)
    .filter((hotspot) => categories.includes('all') || categories.includes(hotspot.category))
    .slice(0, 20);
}

async function doPush() {
  try {
    logger.info('执行定时推送任务...');
    const settings = await settingsRepository.get();

    if (!settings.pushEnabled) {
      logger.info('推送未启用');
      return;
    }

    await refreshHotspots({ priority: 1, concurrency: 4 });
    const hotspots = await getHotspots(settings);

    if (hotspots.length === 0) {
      logger.info('没有符合条件的热点');
      return;
    }

    let wechatResult = false;
    if (settings.wechatEnabled && settings.wechatWebhook) {
      wechatResult = await sendWechatNotification(settings.wechatWebhook, hotspots, settings);
    }

    await notificationRepository.create({
      id: 'notif_' + Date.now(),
      title: '热点推送',
      content: `共 ${hotspots.length} 条热点`,
      hotspots: JSON.stringify(hotspots),
      sentAt: new Date().toISOString(),
      status: wechatResult ? 'success' : 'failed'
    });

    logger.info('推送任务完成');
  } catch (error) {
    logger.error('推送任务失败:', error);
  }
}

function getCronExpression(settings) {
  const [hour, minute] = (settings.pushTime || '09:00').split(':').map(Number);

  switch (settings.pushFrequency) {
    case 'hourly':
      return `0 * * * *`;
    case 'twice-daily':
      return `0 ${hour},${hour + 12} * * *`;
    case 'daily':
    default:
      return `${minute} ${hour} * * *`;
  }
}

export async function initScheduler() {
  logger.info('初始化定时任务...');

  const settings = await settingsRepository.get();

  // Initial refresh: core sources only
  await refreshHotspots({ priority: 1, concurrency: 4 });

  startJob(settings);

  // Hourly cron: refresh core sources only, to keep within free-tier limits
  cron.schedule('0 * * * *', async () => {
    logger.info('执行整点热点刷新 (核心数据源)...');
    await refreshHotspots({ priority: 1, concurrency: 4 });
  });
}

export function restartJob() {
  settingsRepository.get().then(settings => {
    startJob(settings);
  });
}

function startJob(settings) {
  if (currentJob) {
    currentJob.stop();
  }

  const cronExpression = getCronExpression(settings);
  logger.info(`定时任务表达式: ${cronExpression}`);

  currentJob = cron.schedule(cronExpression, async () => {
    await doPush();
  });
}

export async function testPush() {
  await doPush();
}
