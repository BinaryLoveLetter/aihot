import { Hotspot, Category } from '../types';

export const categories: Category[] = [
  { id: 'all', name: '全部', icon: 'Globe', count: 50 },
  { id: 'weibo', name: '微博', icon: 'MessageCircle', count: 15 },
  { id: 'douyin', name: '抖音', icon: 'Video', count: 12 },
  { id: 'zhihu', name: '知乎', icon: 'BookOpen', count: 10 },
  { id: 'bilibili', name: 'B站', icon: 'Play', count: 8 },
  { id: 'twitter', name: 'Twitter', icon: 'Twitter', count: 5 },
];

export const hotspots: Hotspot[] = [
  {
    id: '1',
    title: '2024年科技峰会在上海盛大开幕',
    summary: '来自全球的科技巨头齐聚上海，共同探讨人工智能、量子计算等前沿技术的发展趋势。',
    content: '2024年科技峰会于1月15日在上海世博中心盛大开幕。本次峰会汇聚了来自全球各地的科技精英，包括微软、谷歌、华为、阿里等知名企业的高管和技术专家。',
    source: '微博',
    category: 'weibo',
    hotIndex: 985672,
    trend: 'up',
    credibility: 95,
    credibilityReason: '来源权威，内容真实可信',
    time: '2024-01-15 14:30',
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=technology%20conference%20in%20modern%20hall%20with%20large%20screens&image_size=landscape_16_9'
  },
  {
    id: '2',
    title: '新能源汽车销量突破千万大关',
    summary: '中国新能源汽车市场持续火爆，年销量首次突破千万辆，同比增长超过50%。',
    content: '据中国汽车工业协会最新数据显示，2023年我国新能源汽车销量首次突破千万辆大关，达到1050万辆，同比增长52.3%。',
    source: '抖音',
    category: 'douyin',
    hotIndex: 876543,
    trend: 'up',
    credibility: 90,
    credibilityReason: '数据来源可靠，内容真实',
    time: '2024-01-15 12:15',
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=electric%20vehicles%20charging%20station%20modern%20city&image_size=landscape_16_9'
  },
  {
    id: '3',
    title: '人工智能写作工具引发行业热议',
    summary: 'AI写作工具的广泛应用引发了内容创作行业的大讨论，专家称这将改变传统写作模式。',
    content: '随着ChatGPT等人工智能写作工具的普及，内容创作行业正在经历一场深刻的变革。',
    source: '知乎',
    category: 'zhihu',
    hotIndex: 765432,
    trend: 'stable',
    credibility: 85,
    credibilityReason: '内容有深度，讨论有价值',
    time: '2024-01-15 10:00',
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=AI%20robot%20writing%20on%20digital%20screen%20futuristic&image_size=landscape_16_9'
  },
  {
    id: '4',
    title: '国产大飞机C919完成首次商业飞行',
    summary: '我国自主研发的大型客机C919成功完成首次商业载客飞行，标志着我国航空工业取得重大突破。',
    content: '2024年1月14日，我国自主研发的大型客机C919成功完成了首次商业载客飞行。',
    source: '微博',
    category: 'weibo',
    hotIndex: 654321,
    trend: 'up',
    credibility: 98,
    credibilityReason: '官方媒体报道，内容高度可信',
    time: '2024-01-14 18:45',
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=modern%20commercial%20airplane%20taking%20off%20blue%20sky&image_size=landscape_16_9'
  },
  {
    id: '5',
    title: '冬季寒潮席卷全国多地',
    summary: '强冷空气持续南下，全国多地气温骤降，部分地区出现暴雪天气，交通受到严重影响。',
    content: '一股强冷空气正在影响我国大部分地区，中央气象台已连续发布寒潮预警。',
    source: '抖音',
    category: 'douyin',
    hotIndex: 543210,
    trend: 'down',
    credibility: 92,
    credibilityReason: '气象部门权威发布',
    time: '2024-01-14 16:30',
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=winter%20snowstorm%20city%20street%20cold%20weather&image_size=landscape_16_9'
  },
  {
    id: '6',
    title: '电竞亚运会中国队斩获多项金牌',
    summary: '在杭州亚运会上，中国电竞队表现出色，在多个项目中获得金牌，展现了我国电竞产业的强大实力。',
    content: '在刚刚结束的杭州亚运会上，中国电竞代表队表现出色，共获得4枚金牌、1枚银牌，位列电竞项目奖牌榜首位。',
    source: 'B站',
    category: 'bilibili',
    hotIndex: 432109,
    trend: 'up',
    credibility: 88,
    credibilityReason: '体育赛事官方信息',
    time: '2024-01-14 14:00',
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=esports%20gaming%20tournament%20champion%20celebration&image_size=landscape_16_9'
  },
  {
    id: '7',
    title: '全球首个元宇宙主题公园开业',
    summary: '全球首个元宇宙主题公园在深圳正式开业，游客可以通过VR设备体验沉浸式虚拟世界。',
    content: '全球首个元宇宙主题公园"MetaLand"于1月13日在深圳正式开业。',
    source: '微博',
    category: 'weibo',
    hotIndex: 321098,
    trend: 'stable',
    credibility: 80,
    credibilityReason: '商业活动报道',
    time: '2024-01-13 20:00',
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=metaverse%20virtual%20reality%20theme%20park%20futuristic&image_size=landscape_16_9'
  },
  {
    id: '8',
    title: '知名演员宣布息影引发粉丝热议',
    summary: '某一线男演员突然宣布将暂时息影，专注于家庭生活，消息一出立即登上各大社交平台热搜。',
    content: '知名男演员张明于1月13日通过社交媒体宣布，将暂时息影一段时间，专注于家庭生活。',
    source: '微博',
    category: 'weibo',
    hotIndex: 210987,
    trend: 'down',
    credibility: 75,
    credibilityReason: '娱乐新闻，需谨慎看待',
    time: '2024-01-13 18:30',
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=celebrity%20press%20conference%20media%20event&image_size=landscape_16_9'
  },
  {
    id: '9',
    title: '新型抗癌药物临床试验取得重大突破',
    summary: '我国自主研发的新型抗癌药物在临床试验中取得显著效果，为癌症治疗带来新的希望。',
    content: '我国自主研发的新型抗癌药物"康泰宁"在最新的临床试验中取得了重大突破。',
    source: '知乎',
    category: 'zhihu',
    hotIndex: 109876,
    trend: 'up',
    credibility: 93,
    credibilityReason: '医学研究成果，内容可信',
    time: '2024-01-13 12:00',
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=medical%20research%20laboratory%20scientists%20working&image_size=landscape_16_9'
  },
  {
    id: '10',
    title: '世界杯预选赛国足大胜对手',
    summary: '在世界杯预选赛中，中国男足以3:0大胜对手，取得关键胜利，球迷们欢欣鼓舞。',
    content: '在1月12日进行的世界杯预选赛亚洲区比赛中，中国男足以3:0大胜越南队，取得了关键的三分。',
    source: 'B站',
    category: 'bilibili',
    hotIndex: 98765,
    trend: 'up',
    credibility: 87,
    credibilityReason: '体育赛事报道',
    time: '2024-01-12 22:00',
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=soccer%20team%20celebrating%20victory%20on%20field&image_size=landscape_16_9'
  },
  {
    id: '11',
    title: '数字人民币试点范围扩大',
    summary: '数字人民币试点城市再添新成员，越来越多的市民开始体验数字人民币带来的便捷支付。',
    content: '中国人民银行宣布，数字人民币试点范围将进一步扩大，新增天津、重庆、广州、深圳等多个城市。',
    source: '知乎',
    category: 'zhihu',
    hotIndex: 87654,
    trend: 'stable',
    credibility: 91,
    credibilityReason: '官方政策发布',
    time: '2024-01-12 10:30',
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=digital%20currency%20mobile%20payment%20technology&image_size=landscape_16_9'
  },
  {
    id: '12',
    title: 'TikTok海外版下载量突破30亿',
    summary: 'TikTok海外版在全球范围内持续火爆，累计下载量突破30亿次，成为最受欢迎的短视频平台。',
    content: '据Sensor Tower最新数据显示，TikTok海外版在全球范围内的累计下载量已经突破30亿次。',
    source: 'Twitter',
    category: 'twitter',
    hotIndex: 76543,
    trend: 'up',
    credibility: 82,
    credibilityReason: '数据机构统计',
    time: '2024-01-11 16:00',
    image: 'https://neeko-copilot.bytedance.net/api/text_to_image?prompt=social%20media%20app%20popular%20video%20platform&image_size=landscape_16_9'
  },
];

export const hotspotDetails: Record<string, { content: string; relatedIds: string[] }> = {
  '1': {
    content: '2024年科技峰会于1月15日在上海世博中心盛大开幕。本次峰会汇聚了来自全球各地的科技精英，包括微软、谷歌、华为、阿里等知名企业的高管和技术专家。\n\n峰会主题为"科技创新，引领未来"，重点讨论了人工智能、量子计算、元宇宙、新能源等前沿技术领域的发展趋势。多位专家表示，人工智能将在未来十年深刻改变人类生活的方方面面。\n\n开幕式上，科技部部长发表了重要讲话，强调了我国在科技创新方面取得的成就，并鼓励更多年轻人投身科技事业。',
    relatedIds: ['3', '7']
  },
  '2': {
    content: '据中国汽车工业协会最新数据显示，2023年我国新能源汽车销量首次突破千万辆大关，达到1050万辆，同比增长52.3%。这一成绩标志着我国新能源汽车产业进入了一个新的发展阶段。\n\n从车型来看，纯电动汽车占比超过70%，插电混动车型也保持了较快增长。比亚迪、特斯拉、蔚来、小鹏等品牌表现亮眼。\n\n业内专家分析，新能源汽车的快速发展得益于政策支持、技术进步和消费者观念的转变。预计未来几年，新能源汽车市场将继续保持高速增长。',
    relatedIds: ['9']
  },
  '3': {
    content: '随着ChatGPT等人工智能写作工具的普及，内容创作行业正在经历一场深刻的变革。越来越多的媒体、广告和营销公司开始使用AI工具辅助内容创作。\n\n在知乎上，关于"AI写作是否会取代人类作家"的讨论持续升温。支持方认为AI可以提高效率，反对方则担心这会导致内容同质化和原创性下降。\n\n一些作家表示，AI更像是一个助手，可以帮助完成初稿、收集资料等工作，但最终的创意和情感表达仍需要人类来完成。',
    relatedIds: ['1', '7']
  },
  '4': {
    content: '2024年1月14日，我国自主研发的大型客机C919成功完成了首次商业载客飞行。这架编号为B-919A的飞机从上海虹桥机场起飞，经过2小时5分钟的飞行，顺利抵达北京首都机场。\n\nC919是我国首款按照国际通行适航标准自行研制的大型客机，具有完全自主知识产权。它的成功投入商业运营，标志着我国在大型民用客机领域实现了零的突破。\n\n据悉，目前已有多家航空公司订购了C919客机，未来它将成为我国民航运输市场的重要力量。',
    relatedIds: ['9']
  },
  '5': {
    content: '一股强冷空气正在影响我国大部分地区，中央气象台已连续发布寒潮预警。北京、天津、河北等地出现了大幅降温，部分地区气温下降超过15摄氏度。\n\n受降雪影响，多条高速公路临时封闭，部分航班延误或取消。气象部门提醒市民注意防寒保暖，尽量减少户外活动。\n\n此次寒潮是今冬以来最强的一次冷空气过程，预计将持续影响到本周末。',
    relatedIds: []
  },
  '6': {
    content: '在刚刚结束的杭州亚运会上，中国电竞代表队表现出色，共获得4枚金牌、1枚银牌，位列电竞项目奖牌榜首位。\n\n在备受关注的英雄联盟项目中，中国队以3:1战胜韩国队，夺得金牌。这是中国电竞在亚运会上的又一历史性突破。\n\n随着电竞被正式纳入亚运会比赛项目，越来越多的人开始关注这个新兴的体育领域。',
    relatedIds: ['10']
  },
  '7': {
    content: '全球首个元宇宙主题公园"MetaLand"于1月13日在深圳正式开业。这个占地超过10万平方米的主题公园融合了虚拟现实、增强现实等前沿技术。\n\n游客可以佩戴VR设备，进入一个充满想象力的虚拟世界，与虚拟角色互动，体验各种刺激的冒险游戏。公园还设有多个主题区域，包括科幻世界、奇幻森林、未来都市等。\n\n据公园负责人介绍，MetaLand旨在为游客提供一种全新的娱乐体验，让人们提前感受未来数字生活的可能性。',
    relatedIds: ['1', '3']
  },
  '8': {
    content: '知名男演员张明于1月13日通过社交媒体宣布，将暂时息影一段时间，专注于家庭生活。这位曾出演过多部热门影视剧的演员表示，近年来工作繁忙，错过了很多陪伴家人的时光。\n\n消息一出，立即引发了粉丝们的热议。许多粉丝表示理解和支持，希望他能好好休息，享受家庭时光。也有不少网友猜测，这可能与近期的一些负面新闻有关。\n\n张明的经纪公司表示，尊重他的决定，并期待他早日回归。',
    relatedIds: []
  },
  '9': {
    content: '我国自主研发的新型抗癌药物"康泰宁"在最新的临床试验中取得了重大突破。据研究人员介绍，这款药物在治疗晚期肺癌方面表现出了显著的疗效。\n\n临床试验结果显示，接受"康泰宁"治疗的患者，肿瘤缩小率达到了65%，远高于传统化疗药物。同时，这款药物的副作用也相对较小，患者的生活质量得到了明显改善。\n\n目前，"康泰宁"已提交上市申请，预计不久后将正式投入临床使用。',
    relatedIds: ['2', '4']
  },
  '10': {
    content: '在1月12日进行的世界杯预选赛亚洲区比赛中，中国男足以3:0大胜越南队，取得了关键的三分。这场胜利让中国队在小组积分榜上的排名上升到了第二位。\n\n比赛中，前锋王磊表现出色，完成了帽子戏法。赛后，主教练李铁表示，球队在进攻端的表现有所改善，但仍需继续努力。\n\n接下来，中国队将迎来与澳大利亚队的关键对决，这场比赛的结果将直接影响中国队的出线前景。',
    relatedIds: ['6']
  },
  '11': {
    content: '中国人民银行宣布，数字人民币试点范围将进一步扩大，新增天津、重庆、广州、深圳等多个城市。截至目前，数字人民币试点已经覆盖了全国大部分地区。\n\n数字人民币是我国自主研发的数字货币，具有安全、便捷、高效等特点。用户可以通过手机APP进行转账、支付等操作，无需绑定银行卡。\n\n随着试点范围的扩大，数字人民币的应用场景也在不断丰富，包括商场购物、餐饮消费、交通出行等多个领域。',
    relatedIds: ['12']
  },
  '12': {
    content: '据Sensor Tower最新数据显示，TikTok海外版在全球范围内的累计下载量已经突破30亿次。这款短视频应用在全球150多个国家和地区都拥有庞大的用户群体。\n\nTikTok的成功得益于其强大的算法推荐系统和丰富的内容生态。无论是娱乐、教育还是生活技巧，用户都能在上面找到感兴趣的内容。\n\n尽管面临一些国家的监管压力，但TikTok依然保持着强劲的增长势头，成为全球最受欢迎的移动应用之一。',
    relatedIds: ['3']
  }
};
