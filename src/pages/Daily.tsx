import { useState } from 'react';
import { Calendar, ChevronLeft, ChevronRight } from 'lucide-react';
import { formatTimeAgo } from '../utils/formatters';
import { DailyReport, DailyItem } from '../types';

// 模拟数据
const mockDailyReports: DailyReport[] = [
  {
    id: '2026-05-15',
    date: '2026-05-15',
    title: 'AI HOT 日报 - 2026年5月15日',
    summary: '今天 AI 圈今日动态',
    createdAt: '2026-05-15T08:00:00Z',
    sections: [
      {
        id: 'models',
        title: '模型发布/更新',
        items: [
          {
            id: 'item-1',
            title: 'SenseNova U1技术报告发布，基于MoE架构开放模型权重',
            summary: '商汤今日发布SenseNova U1技术报告，详细介绍了其MoE混合专家架构的设计与实现',
            category: '模型',
            time: '2小时前',
          },
          {
            id: 'item-2',
            title: 'Granite Embedding Multilingual R2：开源多语言嵌入模型，具备32K上下文与领先检索性能',
            summary: 'IBM发布Granite Embedding Multilingual R2，支持32K上下文，在多个多语言检索任务表现优异',
            category: '模型',
            time: '4小时前',
          },
        ],
      },
      {
        id: 'products',
        title: '产品发布/更新',
        items: [
          {
            id: 'item-3',
            title: 'Kimi推出网页桥接扩展 支持多平台交互',
            summary: '月之暗面推出Kimi网页桥接扩展，支持多平台交互',
            category: '产品',
            time: '3小时前',
          },
          {
            id: 'item-4',
            title: 'OpenCode与Qwen 3.6 Plus再度免费开放',
            summary: 'OpenCode与Qwen 3.6 Plus再度免费开放，上次各位把我们的容量当成了自助餐',
            category: '产品',
            time: '5小时前',
          },
        ],
      },
    ],
  },
  {
    id: '2026-05-14',
    date: '2026-05-14',
    title: 'AI HOT 日报 - 2026年5月14日',
    summary: '昨日 AI 圈动态',
    createdAt: '2026-05-14T08:00:00Z',
    sections: [
      {
        id: 'models',
        title: '模型发布/更新',
        items: [
          {
            id: 'item-5',
            title: 'Hy3预览版登陆GMI，开源最强模型领跑',
            summary: 'Hy3预览版登陆GMI，开源最强模型领跑',
            category: '模型',
            time: '1天前',
          },
        ],
      },
    ],
  },
];

export const Daily = () => {
  const [currentDate, setCurrentDate] = useState('2026-05-15');
  const currentReport = mockDailyReports.find(r => r.date === currentDate) || mockDailyReports[0];

  const handlePrevDay = () => {
    const currentIndex = mockDailyReports.findIndex(r => r.date === currentDate);
    if (currentIndex < mockDailyReports.length - 1) {
      setCurrentDate(mockDailyReports[currentIndex + 1].date);
    }
  };

  const handleNextDay = () => {
    const currentIndex = mockDailyReports.findIndex(r => r.date === currentDate);
    if (currentIndex > 0) {
      setCurrentDate(mockDailyReports[currentIndex - 1].date);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* 日期选择器侧边栏 + 主内容 */}
        <div className="flex gap-8">
          {/* 日期列表 */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                历史日报
              </h3>
              <div className="space-y-1">
                {mockDailyReports.map((report) => (
                <button
                  key={report.id}
                  onClick={() => setCurrentDate(report.date)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition-colors ${
                    report.date === currentDate
                      ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400 font-medium'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-800'
                  }`}
                >
                  <div className="font-medium">{report.date}</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    {formatTimeAgo(report.createdAt)}
                  </div>
                </button>
              ))}
              <button className="w-full text-left px-3 py-2.5 text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 mt-2">
                全部日报 →
              </button>
              </div>
            </div>
          </div>

          {/* 主内容 */}
          <div className="flex-1">
            {/* 日期导航 */}
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={handlePrevDay}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                AI HOT 日报
              </h1>
              <button
                onClick={handleNextDay}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* 日期标题 */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 mb-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  {currentReport.title}
                </h2>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {formatTimeAgo(currentReport.createdAt)}
                </span>
              </div>
            </div>

            {/* 内容区域 */}
            <div className="space-y-6">
              {currentReport.sections.map((section) => (
                <section key={section.id} className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    {section.title}
                  </h3>
                  <div className="space-y-4">
                    {section.items.map((item) => (
                    <DailyItemCard key={item.id} item={item} />
                  ))}
                  </div>
                </section>
              ))}
            </div>

            {/* 移动端底部导航 */}
            <div className="lg:hidden mt-8 flex items-center justify-between">
              <button
                onClick={handlePrevDay}
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
                前一日
              </button>
              <button
                onClick={handleNextDay}
                className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                后一日
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const DailyItemCard = ({ item }: { item: DailyItem }) => {
  return (
    <article className="group">
      <div className="flex items-start gap-4">
        <div className="flex-1">
          <h4 className="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors cursor-pointer">
            {item.title}
          </h4>
          <p className="text-gray-600 dark:text-gray-400 mt-1 text-sm">
            {item.summary}
          </p>
          {item.time && (
            <span className="inline-block mt-2 text-xs text-gray-500 dark:text-gray-500">
              {item.time}
            </span>
          )}
        </div>
      </div>
    </article>
  );
};
