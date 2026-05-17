import { useState } from 'react';
import { Bot, Rss, Code, Copy, CheckCircle2, FileText, ExternalLink } from 'lucide-react';

export const Agent = () => {
  const [activeTab, setActiveTab] = useState<'skill' | 'rss' | 'api'>('skill');
  const [copied, setCopied] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* 页面头部 */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-r from-green-400 to-cyan-500 rounded-full flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">把 AI HOT 接进你的工作流</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">测试版</p>
          </div>
        </div>

        {/* Tab 导航 */}
        <div className="flex gap-2 mb-6 border-b border-gray-200 dark:border-gray-700">
          <button
            onClick={() => setActiveTab('skill')}
            className={`px-4 py-3 font-medium transition-colors relative ${
              activeTab === 'skill'
                ? 'text-blue-600 dark:text-blue-400'
                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
            }`}
          >
            <div className="flex items-center gap-2">
              <Bot className="w-4 h-4" />
              Skill
            </div>
            {activeTab === 'skill' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('rss')}
            className={`px-4 py-3 font-medium transition-colors relative ${
              activeTab === 'rss'
                ? 'text-blue-600 dark:text-blue-400'
                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
            }`}
          >
            <div className="flex items-center gap-2">
              <Rss className="w-4 h-4" />
              RSS
            </div>
            {activeTab === 'rss' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400" />
            )}
          </button>
          <button
            onClick={() => setActiveTab('api')}
            className={`px-4 py-3 font-medium transition-colors relative ${
              activeTab === 'api'
                ? 'text-blue-600 dark:text-blue-400'
                : 'text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200'
            }`}
          >
            <div className="flex items-center gap-2">
              <Code className="w-4 h-4" />
              REST API
            </div>
            {activeTab === 'api' && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 dark:bg-blue-400" />
            )}
          </button>
        </div>

        {/* Tab 内容 */}
        <div className="space-y-6">
          {activeTab === 'skill' && <SkillContent handleCopy={handleCopy} copied={copied} />}
          {activeTab === 'rss' && <RSSContent handleCopy={handleCopy} copied={copied} />}
          {activeTab === 'api' && <APIContent handleCopy={handleCopy} copied={copied} />}
        </div>

        {/* 底部说明 */}
        <div className="mt-8 p-6 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl border border-yellow-200 dark:border-yellow-800">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
            <FileText className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
            原文为准 / 合理使用 / 测试版
          </h3>
          <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
              <span>原文为准 — 摘要由 LLM 生成，引用前请用 url 字段回原文核对。</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
              <span>合理使用 — 默认限流足够正常会话和 RSS reader 默认轮询频率使用。</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-orange-600 dark:text-orange-400 mt-0.5 flex-shrink-0" />
              <span>测试版 — 目前 RSS / API / Skill 三轨都处于测试阶段，如果服务器扛不住或出现滥用，可能会临时下线、调整接口、或加访问限制。生产业务请勿强依赖。</span>
            </li>
          </ul>
        </div>
      </main>
    </div>
  );
};

const SkillContent = ({ handleCopy, copied }: { handleCopy: (text: string) => void; copied: boolean }) => {
  const skillInstall = `KKKHzix/khazix-skills`;

  return (
    <div className="space-y-6">
      <section className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">一份 Skill，任何 Agent 都能用</h2>
        
        {/* 安装 */}
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">安装</h3>
          <div className="bg-gray-100 dark:bg-gray-900 rounded-lg p-4 flex items-center justify-between">
            <code className="text-sm text-gray-800 dark:text-gray-200">{skillInstall}</code>
            <button
              onClick={() => handleCopy(skillInstall)}
              className="ml-4 p-2 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              {copied ? (
                <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
              ) : (
                <Copy className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              )}
            </button>
          </div>
        </div>

        {/* 触发示例 */}
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">触发示例</h3>
          <div className="space-y-2">
            {[
              '"今天 AI 圈有什么新东西"',
              '"看一下今天的 AI 日报"',
              '"最近 OpenAI 有什么发布"',
              '"看下精选条目"',
              '"最近一周的 AI 论文"',
              '"AI 模型发布列表"',
              '"最近 3 天 AI 行业动态"',
              '"AI 圈昨天发生了什么"'
            ].map((example, idx) => (
              <div key={idx} className="bg-gray-50 dark:bg-gray-900 rounded-lg px-4 py-2 text-sm text-gray-700 dark:text-gray-300">
                {example}
              </div>
            ))}
          </div>
        </div>

        {/* Skill 内部能做的事 */}
        <div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-3">Skill 内部能做的事</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">用户意图</th>
                  <th className="text-left py-3 px-4 font-medium text-gray-900 dark:text-white">调用的端点</th>
                </tr>
              </thead>
              <tbody className="text-gray-600 dark:text-gray-400">
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-3 px-4">默认（宽问题）："今天 AI 圈"、"过去 24 小时"、"最近 AI 圈"</td>
                  <td className="py-3 px-4 font-mono text-xs">GET /api/public/items?mode=selected&since=&lt;语义窗&gt;</td>
                </tr>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-3 px-4">明确说"日报"："AI 日报"、"今天的日报"</td>
                  <td className="py-3 px-4 font-mono text-xs">GET /api/public/daily 或 /daily/{'{date}'}</td>
                </tr>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-3 px-4">明确说"全部 / 完整 / 所有 / 全量"</td>
                  <td className="py-3 px-4 font-mono text-xs">GET /api/public/items?mode=all</td>
                </tr>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-3 px-4">"AI 模型 / 产品 / 论文 / 技巧"（带分类）</td>
                  <td className="py-3 px-4 font-mono text-xs">GET /api/public/items?mode=selected&category=...</td>
                </tr>
                <tr className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-3 px-4">"最近 N 天 ..." 时间窗</td>
                  <td className="py-3 px-4 font-mono text-xs">GET /api/public/items?mode=selected&since=ISO-8601</td>
                </tr>
                <tr>
                  <td className="py-3 px-4">"OpenAI / Anthropic 最近发的" / 关键词搜索</td>
                  <td className="py-3 px-4 font-mono text-xs">GET /api/public/items?q=OpenAI</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};

const RSSContent = ({ handleCopy, copied }: { handleCopy: (text: string) => void; copied: boolean }) => {
  const rssUrl = 'https://aihot.virxact.com/rss';

  return (
    <div className="space-y-6">
      <section className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">零配置订阅</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          使用任意 RSS reader 订阅我们的 feeds，无需任何配置。
        </p>
        
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">精选 Feed</h3>
            <div className="bg-gray-100 dark:bg-gray-900 rounded-lg p-4 flex items-center justify-between">
              <code className="text-sm text-gray-800 dark:text-gray-200 break-all">{rssUrl}/selected.xml</code>
              <button
                onClick={() => handleCopy(`${rssUrl}/selected.xml`)}
                className="ml-4 p-2 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg transition-colors flex-shrink-0"
              >
                {copied ? (
                  <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
                ) : (
                  <Copy className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                )}
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">全部 Feed</h3>
            <div className="bg-gray-100 dark:bg-gray-900 rounded-lg p-4 flex items-center justify-between">
              <code className="text-sm text-gray-800 dark:text-gray-200 break-all">{rssUrl}/all.xml</code>
              <button
                onClick={() => handleCopy(`${rssUrl}/all.xml`)}
                className="ml-4 p-2 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg transition-colors flex-shrink-0"
              >
                {copied ? (
                  <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
                ) : (
                  <Copy className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                )}
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">分类 Feed</h3>
            <div className="space-y-2">
              {['模型', '产品', '行业', '论文', '技巧'].map((category) => (
                <div key={category} className="bg-gray-100 dark:bg-gray-900 rounded-lg p-3 flex items-center justify-between">
                  <code className="text-sm text-gray-800 dark:text-gray-200 break-all">
                    {rssUrl}/{category.toLowerCase()}.xml
                  </code>
                  <button
                    onClick={() => handleCopy(`${rssUrl}/${category.toLowerCase()}.xml`)}
                    className="ml-4 p-2 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg transition-colors flex-shrink-0"
                  >
                    {copied ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
                    ) : (
                      <Copy className="w-5 h-5 text-gray-600 dark:text-gray-400" />
                    )}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const APIContent = ({ handleCopy, copied }: { handleCopy: (text: string) => void; copied: boolean }) => {
  const apiBaseUrl = 'https://api.aihot.virxact.com/v1';

  return (
    <div className="space-y-6">
      <section className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">开发者 / 自定义集成</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          使用我们的 REST API 进行自定义集成。遵循 OpenAPI 3.1 规范。
        </p>
        
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Base URL</h3>
          <div className="bg-gray-100 dark:bg-gray-900 rounded-lg p-4 flex items-center justify-between">
            <code className="text-sm text-gray-800 dark:text-gray-200">{apiBaseUrl}</code>
            <button
              onClick={() => handleCopy(apiBaseUrl)}
              className="ml-4 p-2 hover:bg-gray-200 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              {copied ? (
                <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400" />
              ) : (
                <Copy className="w-5 h-5 text-gray-600 dark:text-gray-400" />
              )}
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">获取精选条目</h3>
            <div className="bg-gray-100 dark:bg-gray-900 rounded-lg p-4 font-mono text-sm text-gray-800 dark:text-gray-200">
              GET {apiBaseUrl}/items?mode=selected
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">获取全部条目</h3>
            <div className="bg-gray-100 dark:bg-gray-900 rounded-lg p-4 font-mono text-sm text-gray-800 dark:text-gray-200">
              GET {apiBaseUrl}/items?mode=all
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">获取日报</h3>
            <div className="bg-gray-100 dark:bg-gray-900 rounded-lg p-4 font-mono text-sm text-gray-800 dark:text-gray-200">
              GET {apiBaseUrl}/daily<br />
              GET {apiBaseUrl}/daily/{'{date}'}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">按分类筛选</h3>
            <div className="bg-gray-100 dark:bg-gray-900 rounded-lg p-4 font-mono text-sm text-gray-800 dark:text-gray-200">
              GET {apiBaseUrl}/items?mode=selected&category=模型<br />
              GET {apiBaseUrl}/items?mode=selected&category=产品
            </div>
          </div>

          <div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">搜索</h3>
            <div className="bg-gray-100 dark:bg-gray-900 rounded-lg p-4 font-mono text-sm text-gray-800 dark:text-gray-200">
              GET {apiBaseUrl}/items?q=OpenAI
            </div>
          </div>
        </div>

        <div className="mt-6">
          <a
            href={`${apiBaseUrl}/docs`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            查看完整 API 文档
          </a>
        </div>
      </section>
    </div>
  );
};
