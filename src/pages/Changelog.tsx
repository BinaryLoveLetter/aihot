import { FileText, Calendar, ArrowUpRight } from 'lucide-react';

const changelogData = [
  {
    version: 'v1.2.0',
    date: '2026-05-15',
    changes: [
      {
        type: 'feature',
        title: '新增 Agent 接入功能',
        description: '支持 Skill、RSS、REST API 三种接入方式，方便集成到各种工作流'
      },
      {
        type: 'feature',
        title: '深色模式优化',
        description: '全面支持深色模式，支持跟随系统自动切换'
      },
      {
        type: 'improvement',
        title: 'UI 界面优化',
        description: '全新设计的导航栏和页面布局，提升用户体验'
      }
    ]
  },
  {
    version: 'v1.1.0',
    date: '2026-05-10',
    changes: [
      {
        type: 'feature',
        title: 'AI 日报功能',
        description: '新增每日 AI 动态摘要功能，方便快速了解行业趋势'
      },
      {
        type: 'feature',
        title: '分类筛选',
        description: '支持按模型、产品、行业、论文、技巧等分类浏览'
      },
      {
        type: 'improvement',
        title: '搜索功能增强',
        description: '支持标题和摘要搜索，快速定位感兴趣的内容'
      }
    ]
  },
  {
    version: 'v1.0.0',
    date: '2026-05-01',
    changes: [
      {
        type: 'feature',
        title: '初始版本发布',
        description: 'AI HOT 热点追踪平台正式上线'
      },
      {
        type: 'feature',
        title: '实时热点',
        description: '聚合多个渠道的 AI 热点资讯'
      },
      {
        type: 'feature',
        title: '精选内容',
        description: '编辑精选优质 AI 相关内容'
      }
    ]
  }
];

export const Changelog = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* 页面头部 */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">更新日志</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">产品迭代记录</p>
          </div>
        </div>

        {/* 更新日志内容 */}
        <div className="space-y-8">
          {changelogData.map((release, index) => (
            <section key={release.version} className="relative">
              {/* 时间线 */}
              {index < changelogData.length - 1 && (
                <div className="absolute left-5 top-12 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700" />
              )}

              {/* 版本卡片 */}
              <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                {/* 版本标题 */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/50 rounded-full flex items-center justify-center">
                      <span className="text-sm font-bold text-blue-600 dark:text-blue-400">
                        {release.version}
                      </span>
                    </div>
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                        {release.version}
                      </h2>
                      <div className="flex items-center gap-1 text-sm text-gray-500 dark:text-gray-400">
                        <Calendar className="w-4 h-4" />
                        {release.date}
                      </div>
                    </div>
                  </div>
                  {index === 0 && (
                    <span className="px-3 py-1 bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-400 rounded-full text-sm font-medium">
                      最新
                    </span>
                  )}
                </div>

                {/* 变更列表 */}
                <div className="space-y-4">
                  {release.changes.map((change, changeIndex) => (
                    <div key={changeIndex} className="flex gap-3">
                      <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${
                        change.type === 'feature' ? 'bg-blue-500' :
                        change.type === 'improvement' ? 'bg-green-500' :
                        change.type === 'bugfix' ? 'bg-red-500' :
                        'bg-gray-500'
                      }`} />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-medium text-gray-900 dark:text-white">
                            {change.title}
                          </h3>
                          <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                            change.type === 'feature' ? 'bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400' :
                            change.type === 'improvement' ? 'bg-green-100 dark:bg-green-900/50 text-green-600 dark:text-green-400' :
                            change.type === 'bugfix' ? 'bg-red-100 dark:bg-red-900/50 text-red-600 dark:text-red-400' :
                            'bg-gray-100 dark:bg-gray-900/50 text-gray-600 dark:text-gray-400'
                          }`}>
                            {change.type === 'feature' ? '新功能' :
                             change.type === 'improvement' ? '优化' :
                             change.type === 'bugfix' ? '修复' :
                             '其他'}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {change.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          ))}
        </div>

        {/* 查看更多 */}
        <div className="mt-8 text-center">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
          >
            在 GitHub 上查看完整历史
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </main>
    </div>
  );
};
