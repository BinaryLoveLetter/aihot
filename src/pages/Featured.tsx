import { Sparkles, ExternalLink, Image as ImageIcon, Video, MessageCircle, ThumbsUp, TrendingUp, Clock } from 'lucide-react';
import { Hotspot } from '../types';

// 模拟精选数据 - 更接近原始网站
const mockFeaturedItems: Hotspot[] = [
  {
    id: '1',
    title: '智能体驱动系统Articraft实现3D资产生成自动化，开源万件数据集降低门槛',
    summary: '剑桥大学团队推出Articraft，这是一个由智能体驱动的编码系统，能全自动生成带关节、可运动的交互式3D资产。系统通过AI智能体自主编写代码、执行并接收物理反馈迭代优化，将以往需数日甚至数周的创作过程极大简化。',
    content: '团队同时开源了Articraft-10K数据集，包含超1万个物体，覆盖250个类别，所有资产均仿真就绪。此举显著降低了机器人训练和物理AI领域对高质量3D资产的数据门槛。',
    source: 'Berryxia.AI@berryxia',
    sourceUrl: 'https://x.com/berryxia',
    category: '智能体,具身智能,开源生态,论文/研究',
    hotIndex: 77,
    trend: 'up',
    credibility: 92,
    credibilityReason: '这个开源直接把物理AI训练的资产瓶颈打掉了一大半，agent全自动生成带关节的可交互3D，做仿真和机器人的可以立刻拉代码试试，诚意很足。',
    time: '08:54',
    isFeatured: true
  },
  {
    id: '2',
    title: 'Databricks将GPT-5.5引入企业智能体工作流',
    summary: 'Databricks宣布在企业智能体工作流中集成GPT-5.5模型。这一决策基于该模型在OfficeQA Pro专业基准测试中取得的突破性性能表现。',
    content: 'GPT-5.5的引入将提升企业自动化流程的准确性与效率。',
    source: 'OpenAI：官网动态',
    sourceUrl: 'https://openai.com/index/databricks',
    category: '智能体,OpenAI,行业动态',
    hotIndex: 67,
    trend: 'stable',
    credibility: 88,
    credibilityReason: 'Databricks用GPT-5.5跑企业代理，OfficeQA Pro刷榜，对数据平台是个信号，但这就是条合作新闻，没有可落地的细节。',
    time: '08:30',
    isFeatured: true
  },
  {
    id: '3',
    title: 'Claude Code v2.1.143 版本更新：插件管理与用户体验增强',
    summary: 'Claude Code 发布 v2.1.143 版本，重点增强了插件管理功能，包括强制执行插件依赖关系，并新增了插件市场的预估上下文成本显示。',
    content: '为方便直接编辑工作副本，增加了 `worktree.bgIsolation: "none"` 设置，多项体验得到改进。',
    source: 'Claude Code：GitHub Releases',
    sourceUrl: 'https://github.com/anthropics/claude-code/releases/tag/v2.1.143',
    category: '智能体,Anthropic,产品更新,编码',
    hotIndex: 61,
    trend: 'up',
    credibility: 95,
    credibilityReason: 'Claude Code 的 v2.1.143 是个纯修补版本，修了一大堆边缘 bug 外加几个小优化，对重度用户可能是救命稻草，其他人可以等下次大版本。',
    time: '06:57',
    isFeatured: true,
    images: ['https://picsum.photos/800/600?random=3']
  },
  {
    id: '4',
    title: '无视令牌成本，用百个AI实例自动化驱动开源项目',
    summary: '作者在OpenClaw项目中大规模运用AI，探索在"令牌成本无关紧要"的未来如何构建软件。团队持续运行约100个Codex实例，自动化处理多项核心工作。',
    content: '审查代码与安全问题、去重归类议题、自动重现复杂测试环境并录制验证视频、从会议讨论中主动创建任务、过滤垃圾评论以及监控性能回归。',
    source: 'Peter Steinberger 🦞@steipete',
    sourceUrl: 'https://x.com/steipete/status/2055405041843052792',
    category: '智能体,教程/实践,编码',
    hotIndex: 72,
    trend: 'up',
    credibility: 85,
    credibilityReason: 'Peter 这种「token 不要钱」的用法看似疯狂，但背后的自动化思路值得每个团队认真看看，尤其是 issue 自动闭环那一套，抄作业的门槛比想象中低。',
    time: '06:09',
    isFeatured: true
  },
  {
    id: '5',
    title: '英伟达CEO称技工前景优于计算机科学毕业生',
    summary: '英伟达CEO Jensen Huang在卡内基梅隆大学告诉2026届计算机科学毕业生，电工、水管工等技工比他们更有前景。',
    content: '数据支持这一观点：Randstad分析显示技工需求增长是白领职位的三倍，机器人技术员职位增长107%。',
    source: 'Chubby♨️@kimmonismus',
    sourceUrl: 'https://x.com/kimmonismus/status/2055403142913884288',
    category: '大佬观点,现象/趋势,行业动态',
    hotIndex: 71,
    trend: 'stable',
    credibility: 82,
    credibilityReason: 'Jensen Huang 的毕业演讲配上 Randstad 的数据，把 AI 时代的就业真相说透了——不是写 prompt 的，是拉电线的，这反转值得所有开发者关注。',
    time: '05:02',
    isFeatured: true
  },
  {
    id: '6',
    title: '将Grok接入Hermes智能体',
    summary: 'xAI宣布，用户现可将Grok订阅账户接入Nous Research的开源自改进智能体Hermes Agent。',
    content: '该集成对所有订阅层级开放，允许用户在Hermes环境中直接使用Grok 4.3进行文本对话与高级推理、调用其文本转语音功能生成语音回复，并利用Grok Imagine创建图像与视频。',
    source: 'xAI：News',
    sourceUrl: 'https://x.ai/news/grok-hermes',
    category: '智能体,xAI,产品更新,开源生态',
    hotIndex: 70,
    trend: 'up',
    credibility: 94,
    credibilityReason: '如果你已经在用或想尝试Nous Research的Hermes Agent，现在可以直接用Grok订阅，不必再多付一份模型API钱，而且Grok 4.3的推理和图像生成都能在agent里跑，对个人开发者挺友好。',
    time: '04:05',
    isFeatured: true,
    videoUrl: 'https://example.com/video.mp4',
    images: ['https://picsum.photos/800/600?random=6']
  },
  {
    id: '7',
    title: '从今天起，Krea 2 正式为 Pro 用户上线',
    summary: 'Krea 2为Pro用户带来全新功能，包括实时AI生成、高清渲染等。',
    content: 'Krea 2今日正式为Pro用户上线，带来革命性的AI设计体验。',
    source: 'Krea@krea_ai',
    sourceUrl: 'https://x.com/krea_ai/status/2055371934452642107',
    category: '产品更新,图像生成',
    hotIndex: 77,
    trend: 'up',
    credibility: 90,
    credibilityReason: 'Krea 2 终于向 Pro 用户开放，虽然更新细节暂未披露，但版本号的跃迁加上 Krea 一贯的实时生成野心，做图像视频的值得第一时间上手试试。',
    time: '04:02',
    isFeatured: true,
    images: ['https://picsum.photos/800/600?random=7']
  },
  {
    id: '8',
    title: 'Runway Agent 让你仅需一次会话，就能从产品照片和想法转变为完全制作完成的广告',
    summary: 'Runway推出全新Agent功能，简化广告制作流程。只需一次会话，就能从产品照片和想法转变为完全制作完成的广告。',
    content: 'Runway最新推出的Agent功能，让广告制作变得前所未有的简单。',
    source: 'Runway@runwayml',
    sourceUrl: 'https://x.com/runwayml/status/2055364605979869229',
    category: '产品更新,图像生成,视频',
    hotIndex: 78,
    trend: 'up',
    credibility: 91,
    credibilityReason: 'Runway Agent把广告制作压到一张产品图加一句话的极简流程，做电商和创意的值得上手测一下是不是真省时间。',
    time: '03:28',
    isFeatured: true,
    videoUrl: 'https://example.com/video2.mp4'
  }
];

export const Featured = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <main className="max-w-4xl mx-auto px-4 py-6">
        {/* 页面头部 */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">精选</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">AI 自动挑选的高价值内容</p>
          </div>
        </div>

        {/* 分类筛选 */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
          {['全部', '智能体', '产品更新', '开源生态', '论文/研究', '教程/实践', '行业动态', '大佬观点'].map((category, idx) => (
            <button
              key={idx}
              className={`px-4 py-2 rounded-full whitespace-nowrap transition-all text-sm font-medium ${
                idx === 0
                  ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-800'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* 精选内容列表 */}
        <div className="space-y-4">
          {mockFeaturedItems.map((item) => (
            <FeaturedCard key={item.id} item={item} />
          ))}
        </div>
      </main>
    </div>
  );
};

const FeaturedCard = ({ item }: { item: Hotspot }) => {
  const hasImages = item.images && item.images.length > 0;
  const hasVideo = !!item.videoUrl;
  const categories = item.category.split(',').map(c => c.trim());

  return (
    <article className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow group">
      <div className="flex gap-4">
        {/* 主内容区域 */}
        <div className="flex-1 min-w-0">
          {/* 元信息：时间 + 来源 */}
          <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
            <Clock className="w-3.5 h-3.5" />
            <span>{item.time}</span>
            <span>•</span>
            <span className="font-medium text-gray-700 dark:text-gray-300">{item.source}</span>
          </div>

          {/* 精选标记 */}
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-full text-xs font-bold mb-2">
            <span>精选</span>
            <span>{item.hotIndex}</span>
          </div>

          {/* 标题 */}
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors line-clamp-2">
            {item.title}
          </h3>

          {/* 摘要 */}
          <p className="text-gray-600 dark:text-gray-400 mb-3 line-clamp-3">
            {item.summary}
          </p>

          {/* 多级分类标签 */}
          <div className="flex flex-wrap gap-2 mb-3">
            {categories.map((tag, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 rounded text-xs font-medium"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* 推荐理由 */}
          {item.credibilityReason && (
            <div className="mb-3 p-3 bg-gray-50 dark:bg-gray-900/50 rounded-lg border-l-4 border-blue-500">
              <div className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">推荐理由</div>
              <p className="text-sm text-gray-700 dark:text-gray-300">{item.credibilityReason}</p>
            </div>
          )}

          {/* 关联讨论（随机） */}
          {item.hotIndex > 65 && (
            <div className="flex items-center gap-3 mb-3">
              <button className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                <MessageCircle className="w-4 h-4" />
                <span>关联讨论</span>
                <span className="bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 rounded text-xs">
                  {Math.floor(Math.random() * 5) + 1}
                </span>
              </button>
            </div>
          )}

          {/* 操作按钮 */}
          <div className="flex items-center gap-2">
            {item.sourceUrl && (
              <a
                href={item.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-100 hover:bg-blue-200 dark:bg-blue-900/50 dark:hover:bg-blue-900 text-blue-600 dark:text-blue-400 rounded-lg text-sm font-medium transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                查看原文
              </a>
            )}
            {hasVideo && (
              <button className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-100 hover:bg-red-200 dark:bg-red-900/50 dark:hover:bg-red-900 text-red-600 dark:text-red-400 rounded-lg text-sm font-medium transition-colors">
                <Video className="w-4 h-4" />
                播放视频
              </button>
            )}
            {hasImages && !hasVideo && (
              <button className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-purple-100 hover:bg-purple-200 dark:bg-purple-900/50 dark:hover:bg-purple-900 text-purple-600 dark:text-purple-400 rounded-lg text-sm font-medium transition-colors">
                <ImageIcon className="w-4 h-4" />
                {item.images!.length}张图
              </button>
            )}
          </div>
        </div>

        {/* 媒体预览（如果有图片） */}
        {hasImages && (
          <div className="hidden sm:block flex-shrink-0 relative">
            <img
              src={item.images![0]}
              alt={item.title}
              className="w-32 h-24 object-cover rounded-lg"
            />
            {hasVideo && (
              <div className="absolute inset-0 flex items-center justify-center bg-black/40 rounded-lg">
                <div className="bg-white/90 rounded-full p-2">
                  <Video className="w-5 h-5 text-red-600" />
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 底部统计信息 */}
      <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* 热度指数 */}
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-orange-500" />
              <span className="text-sm text-gray-600 dark:text-gray-400">热度</span>
              <div className="w-20 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-orange-400 to-red-500 rounded-full"
                  style={{ width: `${item.hotIndex}%` }}
                />
              </div>
              <span className="text-sm font-semibold text-orange-600 dark:text-orange-400">
                {item.hotIndex}
              </span>
            </div>

            {/* 可信度 */}
            <div className="flex items-center gap-2">
              <ThumbsUp className="w-4 h-4 text-green-500" />
              <span className="text-sm text-gray-600 dark:text-gray-400">可信度</span>
              <span className="text-sm font-semibold text-green-600 dark:text-green-400">
                {item.credibility}%
              </span>
            </div>
          </div>

          {/* 趋势指示 */}
          <div className={`flex items-center gap-1 text-sm font-medium ${
            item.trend === 'up' ? 'text-red-500' :
            item.trend === 'down' ? 'text-blue-500' :
            'text-gray-500'
          }`}>
            {item.trend === 'up' && '↑'}
            {item.trend === 'down' && '↓'}
            {item.trend === 'stable' && '→'}
          </div>
        </div>
      </div>
    </article>
  );
};
