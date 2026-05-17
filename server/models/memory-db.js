import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import fs from 'fs';
import logger from '../utils/logger.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const dataDir = join(__dirname, '../../data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbFile = join(dataDir, 'hotspots.json');

function generateInitialData() {
  const now = new Date();
  return {
    hotspots: [
      {
        id: 'hot1',
        title: 'GPT-5 最新更新：推理能力大幅提升',
        summary: 'OpenAI 发布 GPT-5 模型在复杂推理任务上的性能提升显著...',
        content: '',
        source: 'OpenAI',
        sourceUrl: 'https://openai.com/blog/gpt-5',
        category: 'ai-model',
        hotIndex: 9500,
        trend: 'up',
        credibility: 95,
        credibilityReason: '官方发布',
        time: now.toISOString(),
        image: ''
      },
      {
        id: 'hot2',
        title: 'Claude 智能体框架开源',
        summary: 'Anthropic 发布开源智能体框架，支持多工具调用...',
        content: '',
        source: 'Anthropic',
        sourceUrl: 'https://anthropic.com',
        category: 'ai-agent',
        hotIndex: 8900,
        trend: 'up',
        credibility: 92,
        credibilityReason: '官方发布',
        time: now.toISOString(),
        image: ''
      },
      {
        id: 'hot3',
        title: 'Sora 新功能：视频生成质量提升',
        summary: 'OpenAI 更新 Sora，支持更长视频生成时长和更稳定输出...',
        content: '',
        source: 'OpenAI',
        sourceUrl: 'https://openai.com/sora',
        category: 'ai-video',
        hotIndex: 8500,
        trend: 'up',
        credibility: 90,
        credibilityReason: '官方发布',
        time: now.toISOString(),
        image: ''
      },
      {
        id: 'hot4',
        title: 'Stable Diffusion 4.0 发布',
        summary: '新的图像生成模型，分辨率大幅提升...',
        content: '',
        source: 'Stability AI',
        sourceUrl: 'https://stability.ai',
        category: 'ai-image',
        hotIndex: 8200,
        trend: 'up',
        credibility: 88,
        credibilityReason: '官方发布',
        time: new Date(now.getTime() - 3600000).toISOString(),
        image: ''
      },
      {
        id: 'hot5',
        title: 'GitHub Copilot X 重大更新',
        summary: 'AI 编程助手支持更智能的代码补全...',
        content: '',
        source: 'GitHub',
        sourceUrl: 'https://github.com/copilot',
        category: 'ai-code',
        hotIndex: 7800,
        trend: 'stable',
        credibility: 85,
        credibilityReason: '官方发布',
        time: new Date(now.getTime() - 3600000).toISOString(),
        image: ''
      },
      {
        id: 'hot6',
        title: '量子计算商业化加速',
        summary: '多家科技巨头宣布在量子计算领域的重大突破...',
        content: '',
        source: 'TechCrunch',
        sourceUrl: 'https://techcrunch.com',
        category: 'tech',
        hotIndex: 7500,
        trend: 'up',
        credibility: 80,
        credibilityReason: '权威媒体报道',
        time: new Date(now.getTime() - 3600000).toISOString(),
        image: ''
      },
      {
        id: 'hot7',
        title: '如何高效提示词工程指南',
        summary: '专业教程：掌握大模型提示词最佳实践...',
        content: '',
        source: 'Medium',
        sourceUrl: 'https://medium.com',
        category: 'ai-tutorial',
        hotIndex: 7200,
        trend: 'up',
        credibility: 82,
        credibilityReason: '知名技术博客',
        time: new Date(now.getTime() - 3600000).toISOString(),
        image: ''
      },
      {
        id: 'hot8',
        title: '李开复谈 AI 2025 趋势',
        summary: '知名 AI 产业领袖分享对 2025 年 AI 发展展望...',
        content: '',
        source: 'WeChat',
        sourceUrl: 'https://mp.weixin.qq.com',
        category: 'ai-view',
        hotIndex: 7000,
        trend: 'stable',
        credibility: 78,
        credibilityReason: '专家观点',
        time: new Date(now.getTime() - 7200000).toISOString(),
        image: ''
      }
    ],
    blogPosts: [
      {
        id: 'blog1',
        title: '深入理解 React 18 并发特性',
        summary: '本文将详细介绍 React 18 的并发渲染机制...',
        content: '',
        source: 'medium',
        sourceUrl: 'https://medium.com/example',
        category: 'tech',
        author: 'React Expert',
        readCount: 5200,
        likeCount: 380,
        tags: ['react', 'frontend'],
        credibility: 90,
        credibilityReason: '知名技术博客',
        time: new Date(now.getTime() - 7200000).toISOString(),
        image: ''
      },
      {
        id: 'blog2',
        title: 'Node.js 性能优化实战',
        summary: '如何将你的 Node.js 应用性能提升 2 倍...',
        content: '',
        source: 'dev.to',
        sourceUrl: 'https://dev.to/example',
        category: 'tech',
        author: 'Node Pro',
        readCount: 3800,
        likeCount: 250,
        tags: ['nodejs', 'performance'],
        credibility: 85,
        credibilityReason: '实战经验分享',
        time: new Date(now.getTime() - 86400000).toISOString(),
        image: ''
      }
    ],
    githubProjects: [
      {
        id: 'gh1',
        title: 'OpenChat - 开源聊天模型',
        description: '高性能开源大语言模型，专注于对话任务',
        content: '',
        source: 'github',
        sourceUrl: 'https://github.com/openchat/openchat',
        category: 'ai',
        author: 'openchat',
        stars: 45000,
        forks: 5200,
        language: 'Python',
        languageColor: '#3572A5',
        todayStars: 230,
        tags: ['llm', 'chatbot', 'open-source'],
        credibility: 95,
        credibilityReason: '高星开源项目',
        time: now.toISOString()
      },
      {
        id: 'gh2',
        title: 'Next.js 14 - React 框架',
        description: '现代化的 React 全栈开发框架',
        content: '',
        source: 'github',
        sourceUrl: 'https://github.com/vercel/next.js',
        category: 'web',
        author: 'vercel',
        stars: 120000,
        forks: 28000,
        language: 'TypeScript',
        languageColor: '#3178c6',
        todayStars: 450,
        tags: ['react', 'ssr', 'framework'],
        credibility: 98,
        credibilityReason: '官方维护',
        time: now.toISOString()
      },
      {
        id: 'gh3',
        title: 'VS Code Copilot 插件',
        description: 'AI 编程助手 VS Code 插件',
        content: '',
        source: 'github',
        sourceUrl: 'https://github.com/github/copilot-vscode',
        category: 'tool',
        author: 'github',
        stars: 85000,
        forks: 12000,
        language: 'TypeScript',
        languageColor: '#3178c6',
        todayStars: 320,
        tags: ['copilot', 'ai', 'vscode'],
        credibility: 99,
        credibilityReason: '官方插件',
        time: now.toISOString()
      },
      {
        id: 'gh4',
        title: 'Flutter 3.0',
        description: 'Google 开源跨平台 UI 框架',
        content: '',
        source: 'github',
        sourceUrl: 'https://github.com/flutter/flutter',
        category: 'mobile',
        author: 'flutter',
        stars: 168000,
        forks: 28000,
        language: 'Dart',
        languageColor: '#00B4AB',
        todayStars: 280,
        tags: ['flutter', 'mobile', 'ui'],
        credibility: 100,
        credibilityReason: 'Google 官方',
        time: now.toISOString()
      },
      {
        id: 'gh5',
        title: 'Pandas 2.0',
        description: '强大的 Python 数据分析库',
        content: '',
        source: 'github',
        sourceUrl: 'https://github.com/pandas-dev/pandas',
        category: 'data',
        author: 'pandas-dev',
        stars: 42000,
        forks: 19500,
        language: 'Python',
        languageColor: '#3572A5',
        todayStars: 180,
        tags: ['pandas', 'data-science', 'python'],
        credibility: 98,
        credibilityReason: '官方维护',
        time: now.toISOString()
      },
      {
        id: 'gh6',
        title: 'Docker 最新版本',
        description: '容器化平台',
        content: '',
        source: 'github',
        sourceUrl: 'https://github.com/moby/moby',
        category: 'devops',
        author: 'moby',
        stars: 31000,
        forks: 8500,
        language: 'Go',
        languageColor: '#00ADD8',
        todayStars: 120,
        tags: ['docker', 'container', 'devops'],
        credibility: 95,
        credibilityReason: '官方项目',
        time: now.toISOString()
      },
      {
        id: 'gh7',
        title: 'Ethereum 2.0',
        description: '去中心化智能合约平台',
        content: '',
        source: 'github',
        sourceUrl: 'https://github.com/ethereum/go-ethereum',
        category: 'blockchain',
        author: 'ethereum',
        stars: 36000,
        forks: 15000,
        language: 'Go',
        languageColor: '#00ADD8',
        todayStars: 95,
        tags: ['ethereum', 'blockchain', 'crypto'],
        credibility: 92,
        credibilityReason: '官方实现',
        time: now.toISOString()
      },
      {
        id: 'gh8',
        title: 'Awesome AI - AI 资源精选',
        description: '精选 AI 和机器学习资源列表',
        content: '',
        source: 'github',
        sourceUrl: 'https://github.com/owainlewis/awesome-artificial-intelligence',
        category: 'collection',
        author: 'owainlewis',
        stars: 12000,
        forks: 1800,
        language: 'Python',
        languageColor: '#3572A5',
        todayStars: 85,
        tags: ['awesome', 'ai', 'resources'],
        credibility: 88,
        credibilityReason: '精选列表',
        time: now.toISOString()
      }
    ],
    techNews: [
      {
        id: 'news1',
        title: '2026 年科技趋势报告发布',
        summary: '权威机构发布年度科技趋势预测报告...',
        content: '',
        source: 'techcrunch',
        sourceUrl: 'https://techcrunch.com/example',
        category: 'tech',
        author: 'Tech Team',
        readCount: 12000,
        comments: 280,
        tags: ['trends', 'tech'],
        credibility: 92,
        credibilityReason: '权威媒体报道',
        time: new Date(now.getTime() - 28800000).toISOString(),
        image: ''
      }
    ],
    categories: [
      { id: 'all', name: '全部', icon: '🔥', count: 100 },
      { id: 'ai-all', name: 'AI全部', icon: '🤖', count: 45 },
      { id: 'ai-agent', name: '智能体', icon: '🎯', count: 15 },
      { id: 'ai-model', name: '大模型', icon: '🧠', count: 12 },
      { id: 'ai-product', name: '产品更新', icon: '🚀', count: 18 },
      { id: 'ai-open', name: '开源生态', icon: '🔓', count: 10 },
      { id: 'ai-paper', name: '论文/研究', icon: '📄', count: 8 },
      { id: 'ai-tutorial', name: '教程/实践', icon: '📚', count: 14 },
      { id: 'ai-industry', name: '行业动态', icon: '🏭', count: 16 },
      { id: 'ai-view', name: '大佬观点', icon: '💬', count: 7 },
      { id: 'ai-image', name: '图像生成', icon: '🖼️', count: 9 },
      { id: 'ai-video', name: '视频生成', icon: '🎬', count: 6 },
      { id: 'ai-audio', name: '音频生成', icon: '🎵', count: 5 },
      { id: 'ai-code', name: '编码开发', icon: '💻', count: 11 },
      { id: 'ai-robot', name: '具身智能', icon: '🦾', count: 4 },
      { id: 'code', name: '开源代码', icon: '💻', count: 0 },
      { id: 'product', name: '产品', icon: '🚀', count: 0 },
      { id: 'research', name: '研究', icon: '🗂️', count: 0 },
      { id: 'finance', name: '金融', icon: '💰', count: 30 },
      { id: 'tech', name: '科技', icon: '💻', count: 60 },
      { id: 'auto', name: '汽车', icon: '🚗', count: 20 },
      { id: 'entertainment', name: '娱乐', icon: '🎬', count: 35 },
      { id: 'sports', name: '体育', icon: '⚽', count: 25 }
    ],
    userSettings: {
      id: 'default',
      pushEnabled: false,
      pushTime: '09:00',
      pushFrequency: 'daily',
      categories: ['all'],
      minCredibility: 50,
      wechatEnabled: false,
      wechatWebhook: null,
      wechatKey: null
    },
    notifications: [],
    lastUpdate: {
      id: 1,
      time: now.toISOString()
    }
  };
}

let db = generateInitialData();

function loadFromDisk() {
  try {
    if (fs.existsSync(dbFile)) {
      const data = fs.readFileSync(dbFile, 'utf8');
      const loadedDb = JSON.parse(data);
      db = { ...generateInitialData(), ...loadedDb };
      logger.info('数据库已从文件加载');
    } else {
      saveToDisk();
    }
  } catch (error) {
    logger.error('加载数据库失败:', error);
  }
}

function saveToDisk() {
  try {
    fs.writeFileSync(dbFile, JSON.stringify(db, null, 2));
  } catch (error) {
    logger.error('保存数据库失败:', error);
  }
}

loadFromDisk();
logger.info('已连接到内存数据库');

export default {
  getHotspots: () => db.hotspots,
  setHotspots: (hotspots) => {
    db.hotspots = hotspots;
    db.lastUpdate.time = new Date().toISOString();
    saveToDisk();
  },

  getBlogPosts: () => db.blogPosts,
  setBlogPosts: (posts) => {
    db.blogPosts = posts;
    db.lastUpdate.time = new Date().toISOString();
    saveToDisk();
  },

  getGithubProjects: () => db.githubProjects,
  setGithubProjects: (projects) => {
    db.githubProjects = projects;
    db.lastUpdate.time = new Date().toISOString();
    saveToDisk();
  },

  getTechNews: () => db.techNews,
  setTechNews: (news) => {
    db.techNews = news;
    db.lastUpdate.time = new Date().toISOString();
    saveToDisk();
  },

  getCategories: () => db.categories,
  setCategories: (categories) => {
    db.categories = categories;
    saveToDisk();
  },

  getUserSettings: () => db.userSettings,
  setUserSettings: (settings) => {
    db.userSettings = { ...db.userSettings, ...settings };
    saveToDisk();
  },

  getNotifications: () => db.notifications,
  addNotification: (notification) => {
    db.notifications.unshift(notification);
    if (db.notifications.length > 100) {
      db.notifications = db.notifications.slice(0, 100);
    }
    saveToDisk();
  },

  getLastUpdate: () => db.lastUpdate
};
