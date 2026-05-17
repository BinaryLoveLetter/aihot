export const categories = [
  { id: 'all', name: '全部', icon: 'Globe', count: 100 },
  { id: 'ai', name: 'AI圈', icon: 'Brain', count: 25 },
  { id: 'finance', name: '金融圈', icon: 'TrendingUp', count: 20 },
  { id: 'tech', name: '科技圈', icon: 'Cpu', count: 18 },
  { id: 'auto', name: '汽车圈', icon: 'Car', count: 12 },
  { id: 'entertainment', name: '娱乐圈', icon: 'Film', count: 10 },
  { id: 'sports', name: '体育圈', icon: 'Trophy', count: 8 },
  { id: 'weibo', name: '微博', icon: 'MessageCircle', count: 15 },
  { id: 'zhihu', name: '知乎', icon: 'BookOpen', count: 12 },
  { id: 'douyin', name: '抖音', icon: 'Video', count: 10 },
  { id: 'bilibili', name: 'B站', icon: 'Play', count: 8 }
];

export const generateHotspots = () => {
  const now = new Date();
  
  const aiHotspots = [
    {
      id: 'hot_ai_' + Date.now(),
      title: 'GPT-5即将发布，能力将大幅提升',
      summary: 'OpenAI CEO透露下一代模型将在年内发布，推理能力将提升10倍',
      content: 'OpenAI CEO Sam Altman 在最新访谈中透露，GPT-5 将在今年晚些时候发布。新模型在推理能力、多模态理解和代码生成方面将实现质的飞跃，预计整体能力提升10倍以上。',
      source: '知乎',
      sourceUrl: 'https://zhihu.com',
      category: 'ai',
      hotIndex: 1285600,
      trend: 'up',
      credibility: 95,
      credibilityReason: '官方消息，多平台验证',
      time: now.toISOString(),
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=AI%20neural%20network%20futuristic%20technology%20abstract&image_size=landscape_16_9'
    },
    {
      id: 'hot_ai_' + (Date.now() + 1),
      title: 'Sora视频生成模型开放测试',
      summary: 'OpenAI视频生成模型Sora开始向部分用户开放测试',
      content: 'OpenAI宣布其视频生成模型Sora开始向Reddit社区的部分用户开放测试。用户可以通过文本描述生成长达60秒的高质量视频，引发创作圈热议。',
      source: '微博',
      sourceUrl: 'https://weibo.com',
      category: 'ai',
      hotIndex: 985600,
      trend: 'up',
      credibility: 92,
      credibilityReason: '官方公告，技术社区确认',
      time: new Date(now.getTime() - 30 * 60 * 1000).toISOString(),
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=AI%20video%20generation%20digital%20art%20creative&image_size=landscape_16_9'
    },
    {
      id: 'hot_ai_' + (Date.now() + 2),
      title: 'Claude 4发布，编程能力超越GPT-4',
      summary: 'Anthropic发布新一代AI助手，在代码生成和推理方面表现优异',
      content: 'Anthropic正式发布Claude 4，新模型在编程任务上超越了GPT-4，在SWE-bench基准测试中取得了新的最高分。同时支持更长的上下文窗口，可达200K tokens。',
      source: '知乎',
      sourceUrl: 'https://zhihu.com',
      category: 'ai',
      hotIndex: 876500,
      trend: 'up',
      credibility: 90,
      credibilityReason: '官方发布，技术评测验证',
      time: new Date(now.getTime() - 60 * 60 * 1000).toISOString(),
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=AI%20coding%20programming%20developer%20workspace&image_size=landscape_16_9'
    },
    {
      id: 'hot_ai_' + (Date.now() + 3),
      title: '国产大模型价格战打响',
      summary: '多家国内AI公司宣布大幅降低API调用价格',
      content: '继字节跳动、阿里巴巴之后，百度、腾讯等科技巨头纷纷宣布降低大模型API调用价格，部分模型价格降幅超过90%，AI应用普及加速。',
      source: '微博',
      sourceUrl: 'https://weibo.com',
      category: 'ai',
      hotIndex: 765400,
      trend: 'up',
      credibility: 88,
      credibilityReason: '多家公司官方公告',
      time: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(),
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=AI%20competition%20business%20technology%20race&image_size=landscape_16_9'
    }
  ];

  const financeHotspots = [
    {
      id: 'hot_fin_' + Date.now(),
      title: '央行宣布降准0.5个百分点',
      summary: '为支持实体经济发展，央行决定下调存款准备金率',
      content: '中国人民银行宣布，自即日起下调金融机构存款准备金率0.5个百分点，释放长期资金约1万亿元，以支持实体经济发展。',
      source: '微博',
      sourceUrl: 'https://weibo.com',
      category: 'finance',
      hotIndex: 1156700,
      trend: 'up',
      credibility: 98,
      credibilityReason: '央行官方公告',
      time: new Date(now.getTime() - 15 * 60 * 1000).toISOString(),
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=central%20bank%20finance%20building%20professional&image_size=landscape_16_9'
    },
    {
      id: 'hot_fin_' + (Date.now() + 1),
      title: 'A股三大指数集体大涨',
      summary: '受政策利好刺激，今日A股市场全线飘红',
      content: '今日A股三大指数集体大涨，沪指涨2.5%，深成指涨3.2%，创业板指涨3.8%。北向资金净流入超200亿元，市场情绪明显回暖。',
      source: '知乎',
      sourceUrl: 'https://zhihu.com',
      category: 'finance',
      hotIndex: 987600,
      trend: 'up',
      credibility: 92,
      credibilityReason: '交易所官方数据',
      time: new Date(now.getTime() - 45 * 60 * 1000).toISOString(),
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=stock%20market%20bull%20green%20charts%20trading&image_size=landscape_16_9'
    },
    {
      id: 'hot_fin_' + (Date.now() + 2),
      title: '比特币突破10万美元大关',
      summary: '加密货币市场持续火爆，比特币创历史新高',
      content: '比特币价格今日突破10万美元大关，创历史新高。市场分析认为，机构资金持续流入和减半周期是主要推动因素。',
      source: 'Twitter',
      sourceUrl: 'https://twitter.com',
      category: 'finance',
      hotIndex: 856700,
      trend: 'up',
      credibility: 85,
      credibilityReason: '交易所数据可验证',
      time: new Date(now.getTime() - 90 * 60 * 1000).toISOString(),
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=bitcoin%20cryptocurrency%20digital%20gold%20futuristic&image_size=landscape_16_9'
    },
    {
      id: 'hot_fin_' + (Date.now() + 3),
      title: '房地产新政出台，首付比例下调',
      summary: '多部门联合发布房地产市场调控新政策',
      content: '住建部、央行等多部门联合发布新政，首套房首付比例下调至15%，二套房首付比例下调至25%，同时降低贷款利率，支持刚需购房。',
      source: '微博',
      sourceUrl: 'https://weibo.com',
      category: 'finance',
      hotIndex: 745600,
      trend: 'up',
      credibility: 95,
      credibilityReason: '政府部门官方发布',
      time: new Date(now.getTime() - 3 * 60 * 60 * 1000).toISOString(),
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=real%20estate%20housing%20property%20modern%20buildings&image_size=landscape_16_9'
    }
  ];

  const techHotspots = [
    {
      id: 'hot_tech_' + Date.now(),
      title: '华为Mate 70系列发布，搭载纯血鸿蒙',
      summary: '华为年度旗舰手机发布，全面采用自研操作系统',
      content: '华为正式发布Mate 70系列旗舰手机，全面搭载HarmonyOS NEXT纯血鸿蒙系统，不再兼容安卓应用。新机在影像、性能和AI能力方面均有重大突破。',
      source: '微博',
      sourceUrl: 'https://weibo.com',
      category: 'tech',
      hotIndex: 1089600,
      trend: 'up',
      credibility: 96,
      credibilityReason: '官方发布会，多家媒体确认',
      time: new Date(now.getTime() - 20 * 60 * 1000).toISOString(),
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smartphone%20launch%20event%20technology%20product&image_size=landscape_16_9'
    },
    {
      id: 'hot_tech_' + (Date.now() + 1),
      title: '苹果Vision Pro国行版开售',
      summary: '苹果空间计算设备正式登陆中国市场',
      content: '苹果Vision Pro国行版今日正式开售，起售价29999元。首批备货在短时间内售罄，黄牛加价幅度高达50%，显示市场对空间计算设备的强烈需求。',
      source: '知乎',
      sourceUrl: 'https://zhihu.com',
      category: 'tech',
      hotIndex: 897600,
      trend: 'up',
      credibility: 94,
      credibilityReason: '官方发售，销售数据可查',
      time: new Date(now.getTime() - 50 * 60 * 1000).toISOString(),
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=VR%20AR%20headset%20spatial%20computing%20future&image_size=landscape_16_9'
    },
    {
      id: 'hot_tech_' + (Date.now() + 2),
      title: '6G技术研发取得重大突破',
      summary: '我国6G关键技术指标测试达到预期目标',
      content: '工信部宣布，我国6G技术研发取得重大突破，太赫兹通信、智能超表面等关键技术测试达到预期目标，预计2030年左右实现商用。',
      source: '微博',
      sourceUrl: 'https://weibo.com',
      category: 'tech',
      hotIndex: 786500,
      trend: 'up',
      credibility: 93,
      credibilityReason: '工信部官方发布',
      time: new Date(now.getTime() - 2 * 60 * 60 * 1000).toISOString(),
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=6G%20network%20telecommunications%20future%20technology&image_size=landscape_16_9'
    }
  ];

  const autoHotspots = [
    {
      id: 'hot_auto_' + Date.now(),
      title: '小米SU7交付量突破10万辆',
      summary: '小米汽车创造新势力交付速度新纪录',
      content: '小米汽车宣布SU7累计交付量突破10万辆，仅用不到一年时间，创造了造车新势力交付速度的新纪录。雷军表示明年目标交付30万辆。',
      source: '微博',
      sourceUrl: 'https://weibo.com',
      category: 'auto',
      hotIndex: 956700,
      trend: 'up',
      credibility: 94,
      credibilityReason: '官方数据发布',
      time: new Date(now.getTime() - 25 * 60 * 1000).toISOString(),
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=electric%20car%20modern%20vehicle%20sleek%20design&image_size=landscape_16_9'
    },
    {
      id: 'hot_auto_' + (Date.now() + 1),
      title: '特斯拉FSD正式入华',
      summary: '特斯拉完全自动驾驶能力在中国市场开放',
      content: '特斯拉宣布FSD（完全自动驾驶能力）正式在中国市场开放，首批面向部分Model 3和Model Y车主推送。这是特斯拉自动驾驶技术首次在中国道路环境中应用。',
      source: '知乎',
      sourceUrl: 'https://zhihu.com',
      category: 'auto',
      hotIndex: 867500,
      trend: 'up',
      credibility: 93,
      credibilityReason: '特斯拉官方公告',
      time: new Date(now.getTime() - 70 * 60 * 1000).toISOString(),
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=self%20driving%20car%20autonomous%20vehicle%20technology&image_size=landscape_16_9'
    }
  ];

  const entertainmentHotspots = [
    {
      id: 'hot_ent_' + Date.now(),
      title: '春节档电影票房破纪录',
      summary: '多部大片齐上阵，春节档总票房创新高',
      content: '2024年春节档电影市场表现强劲，总票房突破80亿元，创历史新高。《热辣滚烫》《飞驰人生2》等影片口碑票房双丰收。',
      source: '微博',
      sourceUrl: 'https://weibo.com',
      category: 'entertainment',
      hotIndex: 876500,
      trend: 'up',
      credibility: 91,
      credibilityReason: '票房数据公开可查',
      time: new Date(now.getTime() - 4 * 60 * 60 * 1000).toISOString(),
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=movie%20theater%20cinema%20entertainment%20film&image_size=landscape_16_9'
    },
    {
      id: 'hot_ent_' + (Date.now() + 1),
      title: '某顶流明星官宣结婚',
      summary: '娱乐圈再传喜讯，引发粉丝热议',
      content: '知名演员XXX今日在社交平台上宣布结婚喜讯，晒出结婚证和婚纱照，引发全网祝福。该话题迅速登上热搜榜首。',
      source: '微博',
      sourceUrl: 'https://weibo.com',
      category: 'entertainment',
      hotIndex: 1256800,
      trend: 'up',
      credibility: 85,
      credibilityReason: '本人官方账号发布',
      time: new Date(now.getTime() - 10 * 60 * 1000).toISOString(),
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=wedding%20celebration%20romantic%20flowers%20elegant&image_size=landscape_16_9'
    }
  ];

  const sportsHotspots = [
    {
      id: 'hot_sport_' + Date.now(),
      title: '国足世预赛关键战告捷',
      summary: '中国男足在世预赛中战胜强敌，保留出线希望',
      content: '在2026世界杯亚洲区预选赛中，中国男足主场2:1战胜对手，取得关键三分，保留了出线希望。武磊梅开二度成为全场最佳。',
      source: '微博',
      sourceUrl: 'https://weibo.com',
      category: 'sports',
      hotIndex: 987600,
      trend: 'up',
      credibility: 95,
      credibilityReason: '官方比赛结果',
      time: new Date(now.getTime() - 5 * 60 * 60 * 1000).toISOString(),
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=football%20soccer%20stadium%20match%20goal%20celebration&image_size=landscape_16_9'
    },
    {
      id: 'hot_sport_' + (Date.now() + 1),
      title: '巴黎奥运会中国队金牌榜第一',
      summary: '中国体育代表团创境外参赛最好成绩',
      content: '2024巴黎奥运会落下帷幕，中国体育代表团以40金27银24铜的成绩位列金牌榜第一，创造了境外参赛的最好成绩。',
      source: '知乎',
      sourceUrl: 'https://zhihu.com',
      category: 'sports',
      hotIndex: 765400,
      trend: 'stable',
      credibility: 98,
      credibilityReason: '奥委会官方数据',
      time: new Date(now.getTime() - 12 * 60 * 60 * 1000).toISOString(),
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=olympics%20gold%20medal%20victory%20podium%20celebration&image_size=landscape_16_9'
    }
  ];

  return [
    ...aiHotspots,
    ...financeHotspots,
    ...techHotspots,
    ...autoHotspots,
    ...entertainmentHotspots,
    ...sportsHotspots
  ];
};
