import { Info, Heart, Github, Mail } from 'lucide-react';

export const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* 页面头部 */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
            <Info className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">关于</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">了解 AI HOT</p>
          </div>
        </div>

        {/* 关于内容 */}
        <div className="space-y-6">
          <section className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              关于 AI HOT
            </h2>
            <div className="prose dark:prose-invert max-w-none">
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                AI HOT 是一个专注于 AI 领域的热点追踪平台，致力于为用户提供最新、最全面的 AI 行业动态。
              </p>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                我们聚合来自Twitter、GitHub、技术博客等多个渠道的内容，通过 AI 智能筛选和整理，
                为用户提供高质量的 AI 热点资讯。
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                无论你是 AI 研究者、开发者，还是对 AI 感兴趣的普通用户，AI HOT 都能帮助你快速了解 AI 圈的最新动态。
              </p>
            </div>
          </section>

          <section className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              核心功能
            </h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">实时热点</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  实时追踪 AI 圈最新动态，第一时间获取热点资讯
                </p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">智能分类</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  自动将内容分类为模型、产品、行业、论文、技巧等
                </p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">AI 日报</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  每日自动生成 AI 圈动态摘要，方便快速了解行业趋势
                </p>
              </div>
              <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
                <h3 className="font-semibold text-gray-900 dark:text-white mb-2">多端支持</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  支持 RSS、API、Skill 等多种接入方式，方便集成到你的工作流
                </p>
              </div>
            </div>
          </section>

          <section className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              技术栈
            </h2>
            <div className="flex flex-wrap gap-2">
              {['React', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Node.js', 'Express', 'SQLite'].map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          <section className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl p-6 text-white">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Heart className="w-5 h-5" />
              开源与贡献
            </h2>
            <p className="mb-4 opacity-90">
              AI HOT 是一个开源项目，我们欢迎社区的贡献和建议。
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg font-medium transition-colors"
              >
                <Github className="w-4 h-4" />
                GitHub
              </a>
              <a
                href="mailto:contact@aihot.virxact.com"
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 rounded-lg font-medium transition-colors"
              >
                <Mail className="w-4 h-4" />
                联系我们
              </a>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
};
