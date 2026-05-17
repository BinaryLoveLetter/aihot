import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useHotspotStore } from '../store/hotspot';
import { Header } from '../components/Header';
import { HotspotCard } from '../components/HotspotCard';

import { ArrowLeft, TrendingUp, TrendingDown, Minus, ExternalLink, Share2, Shield, Flame } from 'lucide-react';
import { formatHotIndex, formatTime } from '../utils/formatters';

export const HotspotDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { currentHotspot, isLoading, fetchHotspotDetail, clearHotspotDetail } = useHotspotStore();

  useEffect(() => {
    if (id) {
      fetchHotspotDetail(id);
    }

    return () => {
      clearHotspotDetail();
    };
  }, [id, fetchHotspotDetail, clearHotspotDetail]);

  const getTrendIcon = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-5 h-5 text-red-500" />;
      case 'down':
        return <TrendingDown className="w-5 h-5 text-green-500" />;
      default:
        return <Minus className="w-5 h-5 text-gray-400 dark:text-gray-500" />;
    }
  };

  const getTrendText = (trend: 'up' | 'down' | 'stable') => {
    switch (trend) {
      case 'up':
        return '热度上升';
      case 'down':
        return '热度下降';
      default:
        return '热度稳定';
    }
  };

  const getCredibilityColor = (cred: number) => {
    if (cred >= 80) return 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 border-green-200 dark:border-green-800';
    if (cred >= 50) return 'text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-900/30 border-yellow-200 dark:border-yellow-800';
    return 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/30 border-orange-200 dark:border-orange-800';
  };

  const getCredibilityBadgeClass = (cred: number) => {
    if (cred >= 80) return 'bg-green-600';
    if (cred >= 50) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header />
        <main className="max-w-4xl mx-auto px-4 py-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-12">
            <div className="flex justify-center">
              <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
            <p className="text-center text-gray-500 dark:text-gray-400 mt-4">加载中...</p>
          </div>
        </main>
      </div>
    );
  }

  if (!currentHotspot) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header />
        <main className="max-w-4xl mx-auto px-4 py-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-12 text-center">
            <Flame className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-gray-800 dark:text-gray-200 mb-2">热点不存在</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">该热点可能已被删除或不存在</p>
            <button
              onClick={() => navigate('/')}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              返回首页
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 mb-6 transition-colors shadow-sm"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>返回</span>
        </button>

        <article className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
          {currentHotspot.image && (
            <div className="relative h-64 md:h-80">
              <img
                src={currentHotspot.image}
                alt={currentHotspot.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            </div>
          )}

          <div className="p-6 md:p-8">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-3 flex-wrap">
                  <span className="px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full text-sm font-medium">
                    {currentHotspot.source}
                  </span>
                  <span className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full text-sm">
                    {currentHotspot.category}
                  </span>
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  {currentHotspot.title}
                </h1>
              </div>
              <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                <Share2 className="w-4 h-4" />
                <span className="text-sm hidden sm:inline">分享</span>
              </button>
            </div>

            <div className="flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400 mb-6 flex-wrap border-b border-gray-100 dark:border-gray-700 pb-6">
              <span className="flex items-center gap-2">
                {getTrendIcon(currentHotspot.trend)}
                <span>{getTrendText(currentHotspot.trend)}</span>
              </span>
              <span className="flex items-center gap-1">
                <Flame className="w-4 h-4" />
                {formatHotIndex(currentHotspot.hotIndex)} 热度
              </span>
              <span>{formatTime(currentHotspot.time)}</span>
              {currentHotspot.sourceUrl && (
                <a
                  href={currentHotspot.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                >
                  来源链接
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${getCredibilityBadgeClass(currentHotspot.credibility)}`} />
                <span className={`px-3 py-1 rounded-lg text-sm font-medium border ${getCredibilityColor(currentHotspot.credibility)}`}>
                  可信度 {currentHotspot.credibility}%
                </span>
              </div>
            </div>

            {currentHotspot.credibilityReason && (
              <div className="bg-blue-50 dark:bg-blue-900/30 border border-blue-200 dark:border-blue-800 rounded-xl p-4 mb-6">
                <p className="text-sm text-blue-800 dark:text-blue-300 flex items-start gap-2">
                  <Shield className="w-5 h-5 flex-shrink-0 mt-0.5" />
                  <span>
                    <span className="font-medium">可信度依据:</span> {currentHotspot.credibilityReason}
                  </span>
                </p>
              </div>
            )}

            <div className="prose prose-lg max-w-none text-gray-700 dark:text-gray-300 leading-relaxed">
              {currentHotspot.content.split('\n\n').map((paragraph, index) => (
                <p key={index} className="mb-4 last:mb-0 text-gray-700 dark:text-gray-300">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
        </article>

        {currentHotspot.related && currentHotspot.related.length > 0 && (
          <div className="mt-8">
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Flame className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                相关热点
              </h3>
              <div className="space-y-4">
                {currentHotspot.related.map((hotspot) => (
                  <HotspotCard
                    key={hotspot.id}
                    hotspot={hotspot}
                    onClick={() => {
                      navigate(`/hot/${hotspot.id}`);
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
