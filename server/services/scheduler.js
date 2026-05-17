import cron from 'node-cron';
import { refreshHotspots } from './crawler.js';
import { sendWechatNotification } from './wechat.js';
import { settingsRepository, hotspotRepository, notificationRepository, dbQuery } from '../models/repository.js';
import logger from '../utils/logger.js';

let currentJob = null;

async function getHotspots(settings) {
  let sql = 'SELECT * FROM hotspots WHERE credibility >= ?';
  const params = [settings.minCredibility];

  const categories = settings.categories || ['all'];
  if (!categories.includes('all')) {
    sql += ' AND category IN (' + categories.map(() => '?').join(',') + ')';
    params.push(...categories);
  }

  sql += ' ORDER BY hotIndex DESC LIMIT 20';
  return await dbQuery(sql, params);
}

async function doPush() {
  try {
    logger.info('执行定时推送任务...');
    const settings = await settingsRepository.get();

    if (!settings.pushEnabled) {
      logger.info('推送未启用');
      return;
    }

    await refreshHotspots();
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
  await refreshHotspots();

  startJob(settings);

  cron.schedule('0 * * * *', async () => {
    logger.info('执行整点热点刷新...');
    await refreshHotspots();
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
