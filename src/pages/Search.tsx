import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useHotspotStore } from '../store/hotspot';
import { HotspotList } from '../components/HotspotList';
import { Search as SearchIcon, Calendar, X } from 'lucide-react';

export const SearchPage = () => {
  const [searchParams] = useSearchParams();
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const { hotspots, isLoading, search } = useHotspotStore();

  const keyword = searchParams.get('keyword') || '';

  useEffect(() => {
    if (keyword) {
      search(keyword);
    }
  }, [keyword, search]);

  const handleTimeFilter = () => {
    search(keyword);
  };

  const handleClear = () => {
    setStartTime('');
    setEndTime('');
    search(keyword);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <div className="flex items-center gap-3 mb-6">
        <SearchIcon className="w-6 h-6 text-blue-600" />
        <div>
          <h2 className="text-xl font-bold text-gray-800 dark:text-white">搜索结果</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            关键词: <span className="text-blue-600 font-medium">{keyword}</span>
            {hotspots.length > 0 && ` | 共 ${hotspots.length} 条结果`}
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-4 mb-6">
        <div className="flex items-center gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-600 dark:text-gray-300">时间范围:</span>
          </div>

          <input
            type="datetime-local"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
            className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:border-blue-500"
          />

          <span className="text-gray-400">至</span>

          <input
            type="datetime-local"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
            className="px-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg text-sm focus:outline-none focus:border-blue-500"
          />

          <button
            onClick={handleTimeFilter}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
          >
            筛选
          </button>

          {(startTime || endTime) && (
            <button
              onClick={handleClear}
              className="flex items-center gap-1 px-3 py-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
            >
              <X className="w-4 h-4" />
              <span className="text-sm">清除筛选</span>
            </button>
          )}
        </div>
      </div>

      {isLoading ? (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-12">
          <div className="flex justify-center">
            <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          </div>
          <p className="text-center text-gray-500 dark:text-gray-400 mt-4">搜索中...</p>
        </div>
      ) : (
        <HotspotList hotspots={hotspots} showRank={false} />
      )}

      {!isLoading && hotspots.length === 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-12 text-center">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <SearchIcon className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-800 dark:text-white mb-2">未找到相关热点</h3>
          <p className="text-gray-500 dark:text-gray-400">请尝试其他关键词</p>
        </div>
      )}
    </div>
  );
};