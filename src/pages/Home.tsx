import { useEffect } from 'react';
import { useHotspotStore } from '../store/hotspot';
import { CategoryFilter } from '../components/CategoryFilter';
import { HotspotList } from '../components/HotspotList';
import { Flame, RefreshCw, Clock } from 'lucide-react';

type TimeRangeType = 'all' | 'today' | 'week' | 'month';

export const Home = () => {
  const {
    hotspots,
    categories,
    selectedCategory,
    timeRange,
    isLoading,
    lastUpdate,
    fetchHotspots,
    fetchCategories,
    setSelectedCategory,
    setTimeRange,
    refreshHotspots
  } = useHotspotStore();

  useEffect(() => {
    fetchCategories();
    fetchHotspots('all', 1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    fetchHotspots(category, 1);
  };

  const handleTimeRangeChange = (range: TimeRangeType) => {
    setTimeRange(range);
    fetchHotspots(selectedCategory, 1, range);
  };

  const handleRefresh = async () => {
    await refreshHotspots();
  };

  const formatLastUpdate = (timeStr: string | null) => {
    if (!timeStr) return '从未更新';
    try {
      const date = new Date(timeStr);
      if (Number.isNaN(date.getTime())) {
        return '更新时间未知';
      }
      return date.toLocaleString('zh-CN', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return '更新时间未知';
    }
  };

  const timeRangeOptions: { value: TimeRangeType; label: string }[] = [
    { value: 'all', label: '全部' },
    { value: 'today', label: '今日' },
    { value: 'week', label: '今周' },
    { value: 'month', label: '今月' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* 页面头部 */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
              <Flame className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">AI 热点</h1>
              <p className="text-sm text-gray-500 dark:text-gray-400">实时追踪 AI 圈最新动态</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
              <Clock className="w-4 h-4" />
              <span>{formatLastUpdate(lastUpdate)}</span>
            </div>
            <button
              onClick={handleRefresh}
              disabled={isLoading}
              className="flex items-center gap-2 px-3 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              <span className="text-sm font-medium">刷新</span>
            </button>
          </div>
        </div>

        {/* 分类筛选 */}
        {categories.length > 0 && (
          <div className="mb-6">
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onSelect={handleCategoryChange}
            />
          </div>
        )}

        {/* 时间筛选 */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
          {timeRangeOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => handleTimeRangeChange(option.value)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors whitespace-nowrap ${
                timeRange === option.value
                  ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-800'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        {/* 内容列表 */}
        {isLoading ? (
          <div className="bg-white dark:bg-gray-800 rounded-xl p-12 shadow-sm">
            <div className="flex justify-center">
              <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
            <p className="text-center text-gray-500 dark:text-gray-400 mt-4">加载中...</p>
          </div>
        ) : (
          <HotspotList hotspots={hotspots} showRank={true} />
        )}
      </main>
    </div>
  );
};
