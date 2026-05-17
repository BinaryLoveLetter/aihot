import { TrendingUp, TrendingDown, Minus, ExternalLink, Shield } from 'lucide-react';
import { Hotspot } from '../types';
import { formatHotIndex, formatTime } from '../utils/formatters';

interface HotspotCardProps {
  hotspot: Hotspot;
  rank?: number;
  onClick?: () => void;
}

export const HotspotCard = ({ hotspot, rank, onClick }: HotspotCardProps) => {

  const getTrendIcon = () => {
    switch (hotspot.trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-red-500" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-green-500" />;
      default:
        return <Minus className="w-4 h-4 text-gray-400" />;
    }
  };

  const getRankStyle = () => {
    if (!rank) return 'hidden';
    if (rank === 1) return 'bg-gradient-to-br from-red-500 to-red-600 text-white shadow-red-200';
    if (rank === 2) return 'bg-gradient-to-br from-orange-500 to-orange-600 text-white shadow-orange-200';
    if (rank === 3) return 'bg-gradient-to-br from-yellow-500 to-yellow-600 text-white shadow-yellow-200';
    return 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400';
  };

  const getCredibilityColor = () => {
    if (hotspot.credibility >= 80) return 'text-green-600 bg-green-50 border-green-100';
    if (hotspot.credibility >= 50) return 'text-yellow-600 bg-yellow-50 border-yellow-100';
    return 'text-orange-600 bg-orange-50 border-orange-100';
  };

  return (
    <div 
      className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-4 cursor-pointer group border border-transparent hover:border-blue-100 dark:hover:border-blue-900" 
      onClick={onClick}
    >
      <div className="flex gap-4">
        {rank && (
          <div className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm shadow-sm ${getRankStyle()}`}>
            {rank}
          </div>
        )}

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 transition-colors line-clamp-2 leading-tight">
              {hotspot.title}
            </h3>
            <div className="flex items-center gap-1 flex-shrink-0">
              {getTrendIcon()}
            </div>
          </div>

          <p className="text-sm text-gray-600 dark:text-gray-300 mt-2 line-clamp-2 leading-relaxed">
            {hotspot.summary}
          </p>

          <div className="flex items-center gap-3 mt-3 text-xs text-gray-500 dark:text-gray-400 flex-wrap">
            <span className="flex items-center gap-1">
              <span className="px-2.5 py-1 bg-blue-50 text-blue-600 rounded-full font-medium">
                {hotspot.source}
              </span>
            </span>
            <span className="flex items-center gap-1">
              <ExternalLink className="w-3 h-3" />
              {formatHotIndex(hotspot.hotIndex)}
            </span>
            <span className={`flex items-center gap-1 px-2.5 py-1 rounded-full font-medium border ${getCredibilityColor()}`}>
              <Shield className="w-3.5 h-3.5" />
              可信度 {hotspot.credibility}%
            </span>
            <span>{formatTime(hotspot.time)}</span>
          </div>
        </div>

        {hotspot.image && (
          <div className="flex-shrink-0 w-28 h-28 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700">
            <img
              src={hotspot.image}
              alt={hotspot.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              loading="lazy"
            />
          </div>
        )}
      </div>
    </div>
  );
};
