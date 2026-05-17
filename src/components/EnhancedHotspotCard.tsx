import { ExternalLink, MessageCircle, ThumbsUp, TrendingUp, Clock } from 'lucide-react';
import { Hotspot } from '../types';

interface EnhancedHotspotCardProps {
  item: Hotspot;
  showRank?: boolean;
  showFeatured?: boolean;
}

export const EnhancedHotspotCard = ({ item, showRank = false, showFeatured = false }: EnhancedHotspotCardProps) => {
  const hasImages = item.images && item.images.length > 0;
  const hasVideo = !!item.videoUrl;
  const featuredNumber = showFeatured ? Math.floor(Math.random() * 30) + 60 : undefined;

  return (
    <article className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow group">
      <div className="flex gap-4">
        {/* 排名（可选） */}
        {showRank && (
          <div className="flex-shrink-0">
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-lg ${
              item.hotIndex >= 90 
                ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white' 
                : item.hotIndex >= 70 
                ? 'bg-gradient-to-br from-blue-400 to-blue-600 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300'
            }`}>
              {item.hotIndex}
            </div>
          </div>
        )}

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
          {showFeatured && featuredNumber && (
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-full text-xs font-bold mb-2">
              <span>精选</span>
              <span>{featuredNumber}</span>
            </div>
          )}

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
            {item.category.split(',').map((tag, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-blue-400 rounded text-xs font-medium"
              >
                {tag.trim()}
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

          {/* 关联讨论 */}
          <div className="flex items-center gap-3 mb-3">
            {featuredNumber && featuredNumber > 65 && (
              <button className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                <MessageCircle className="w-4 h-4" />
                <span>关联讨论</span>
                <span className="bg-gray-100 dark:bg-gray-700 px-1.5 py-0.5 rounded text-xs">
                  {Math.floor(Math.random() * 5) + 1}
                </span>
              </button>
            )}
          </div>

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
          </div>
        </div>

        {/* 媒体预览（如果有图片） */}
        {hasImages && (
          <div className="hidden sm:block flex-shrink-0 w-32">
            <img
              src={item.images![0]}
              alt={item.title}
              className="w-full h-24 object-cover rounded-lg"
            />
            {hasVideo && (
              <div className="absolute -mt-8 ml-2 bg-black/60 rounded-full p-1">
                <span className="text-white text-xs">▶</span>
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
