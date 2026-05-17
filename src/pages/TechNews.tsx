import { useEffect } from 'react';
import { useHotspotStore } from '../store/hotspot';
import { Header } from '../components/Header';
import { TechNewsCard } from '../components/TechNewsCard';
import { RefreshCcw, Newspaper } from 'lucide-react';

export const TechNewsPage = () => {
  const { techNews, isLoading, fetchTechNews, refreshTechNews } = useHotspotStore();

  useEffect(() => {
    fetchTechNews();
  }, [fetchTechNews]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 py-6">
        {/* 页面标题区 */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
                <Newspaper className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">科技资讯</h1>
                <p className="text-sm text-gray-500 dark:text-gray-400">最新科技行业动态</p>
              </div>
            </div>
            <button
              onClick={() => refreshTechNews()}
              disabled={isLoading}
              className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <RefreshCcw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              刷新
            </button>
          </div>
        </div>

        {/* 资讯列表 */}
        <div className="space-y-4">
          {isLoading ? (
            <div className="text-center py-12">
              <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="text-gray-500 dark:text-gray-400 mt-4">加载中...</p>
            </div>
          ) : techNews.length === 0 ? (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-12 text-center">
              <Newspaper className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500 dark:text-gray-400">暂无资讯</p>
              <p className="text-sm text-gray-400 mt-1">点击刷新按钮获取最新资讯</p>
            </div>
          ) : (
            techNews.map((news, index) => (
              <TechNewsCard
                key={news.id}
                news={news}
                rank={index + 1}
                onClick={() => window.open(news.sourceUrl, '_blank')}
              />
            ))
          )}
        </div>
      </main>
    </div>
  );
};
