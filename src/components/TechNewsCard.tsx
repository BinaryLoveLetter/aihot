import { User, Eye, MessageSquare, Clock, Shield } from 'lucide-react';
import { TechNews } from '../types';
import { formatTimeAgo } from '../utils/formatters';

interface TechNewsCardProps {
  news: TechNews;
  rank?: number;
  onClick?: () => void;
}

export const TechNewsCard = ({ news, rank, onClick }: TechNewsCardProps) => {
  const getCredibilityColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-50 border-green-100';
    if (score >= 50) return 'text-yellow-600 bg-yellow-50 border-yellow-100';
    return 'text-red-600 bg-red-50 border-red-100';
  };

  return (
    <div
      onClick={onClick}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group border border-transparent hover:border-blue-100 dark:hover:border-blue-900"
    >
      {news.image && (
        <div className="relative h-48 bg-gray-100 dark:bg-gray-700 overflow-hidden">
          <img
            src={news.image}
            alt={news.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          {rank && (
            <div className="absolute top-3 left-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
              #{rank}
            </div>
          )}
        </div>
      )}

      <div className="p-5">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white flex-1 pr-4 line-clamp-2 leading-tight group-hover:text-blue-600 transition-colors">
            {news.title}
          </h3>
          {!news.image && rank && (
            <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center text-white font-bold shadow-sm">
              {rank}
            </div>
          )}
        </div>

        <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 line-clamp-3 leading-relaxed">
          {news.summary}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 flex-wrap">
            <span className="flex items-center gap-1">
              <User className="w-4 h-4" />
              {news.author}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-4 h-4" />
              {news.readCount.toLocaleString()}
            </span>
            <span className="flex items-center gap-1">
              <MessageSquare className="w-4 h-4" />
              {news.comments}
            </span>
          </div>

          <span className="flex items-center gap-1 text-xs text-gray-400">
            <Clock className="w-3 h-3" />
            {formatTimeAgo(news.time)}
          </span>
        </div>

        <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
          <span className="text-xs px-3 py-1 bg-blue-50 text-blue-600 rounded-full font-medium">
            {news.source}
          </span>

          <div className={`flex items-center gap-1 px-3 py-1 rounded-full border ${getCredibilityColor(news.credibility)}`}>
            <Shield className="w-3.5 h-3.5" />
            <span className="text-xs font-medium">
              可信度 {news.credibility}%
            </span>
          </div>
        </div>

        {news.tags && news.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-4">
            {news.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
