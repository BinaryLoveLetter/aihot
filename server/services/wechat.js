import axios from 'axios';
import { formatHotIndex } from '../utils/formatters.js';
import logger from '../utils/logger.js';

export async function sendWechatNotification(webhookUrl, hotspots, settings) {
  if (!webhookUrl) {
    logger.warn('未配置微信Webhook');
    return false;
  }

  try {
    const message = formatMessage(hotspots);
    const payload = {
      msgtype: 'markdown',
      markdown: {
        content: message
      }
    };

    const response = await axios.post(webhookUrl, payload, {
      timeout: 10000
    });

    if (response.data.errcode === 0) {
      logger.info('微信推送成功');
      return true;
    } else {
      logger.error('微信推送失败:', response.data);
      return false;
    }
  } catch (error) {
    logger.error('微信推送错误:', error.message);
    return false;
  }
}

export async function testWechatWebhook(webhookUrl) {
  try {
    const payload = {
      msgtype: 'text',
      text: {
        content: '🔔 热点追踪测试消息\n\n配置成功！现在可以接收热点推送了。'
      }
    };

    const response = await axios.post(webhookUrl, payload, {
      timeout: 10000
    });

    return response.data.errcode === 0;
  } catch (error) {
    logger.error('微信测试失败:', error);
    return false;
  }
}

function formatMessage(hotspots) {
  const now = new Date().toLocaleString('zh-CN');
  let message = `🔥 **实时热点推送** - ${now}\n\n`;

  hotspots.slice(0, 8).forEach((hotspot, index) => {
    const rankIcon = index === 0 ? '🥇' : index === 1 ? '🥈' : index === 2 ? '🥉' : `${index + 1}.`;
    const credibilityColor = hotspot.credibility >= 80 ? '🟢' : hotspot.credibility >= 50 ? '🟡' : '🟠';

    message += `${rankIcon} [${hotspot.source}] **${hotspot.title}**\n`;
    message += `   ${credibilityColor} 可信度: ${hotspot.credibility}% | 热度: ${formatHotIndex(hotspot.hotIndex)}\n`;
    message += `   ${hotspot.summary.substring(0, 50)}...\n`;
    if (hotspot.sourceUrl) {
      message += `   链接: ${hotspot.sourceUrl}\n`;
    }
    message += '\n';
  });

  message += `\n---\n📊 共 ${hotspots.length} 条热点`;

  return message;
}
