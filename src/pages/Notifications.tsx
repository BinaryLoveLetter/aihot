import { useEffect } from 'react';
import { useHotspotStore } from '../store/hotspot';
import { Header } from '../components/Header';
import { HotspotCard } from '../components/HotspotCard';
import { ArrowLeft, Bell, CheckCircle, XCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { formatTime } from '../utils/formatters';

export const NotificationsPage = () => {
  const navigate = useNavigate();
  const { notifications, fetchNotifications, isLoading } = useHotspotStore();
  const isAdminView = import.meta.env.DEV || import.meta.env.VITE_ENABLE_ADMIN_SETTINGS === 'true';

  useEffect(() => {
    fetchNotifications();
  }, [fetchNotifications]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-6">
        <div className="flex items-center gap-3 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors shadow-sm"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>返回</span>
          </button>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center">
              <Bell className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">通知历史</h1>
          </div>
        </div>

        {isLoading ? (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-12">
            <div className="flex justify-center">
              <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
            <p className="text-center text-gray-500 dark:text-gray-400 mt-4">加载中...</p>
          </div>
        ) : notifications.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-12 text-center">
            <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <Bell className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">暂无通知</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">您还没有收到任何推送通知</p>
            <button
              onClick={() => navigate('/settings')}
              className={`${isAdminView ? 'inline-flex' : 'hidden'} px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors`}
            >
              去设置推送
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {notifications.map((notification) => (
              <div key={notification.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                      notification.status === 'success' ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'
                    }`}>
                      {notification.status === 'success' ? (
                        <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
                      )}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 dark:text-white">{notification.title}</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">{formatTime(notification.sentAt)}</p>
                    </div>
                  </div>
                  <span className={`text-xs px-3 py-1 rounded-full ${
                    notification.status === 'success'
                      ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
                      : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
                  }`}>
                    {notification.status === 'success' ? '发送成功' : '发送失败'}
                  </span>
                </div>

                {notification.content && (
                  <p className="text-gray-600 dark:text-gray-300 mb-4">{notification.content}</p>
                )}

                {notification.hotspots && notification.hotspots.length > 0 && (
                  <div className="space-y-3">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-300">包含热点：</p>
                    {notification.hotspots.slice(0, 3).map((hotspot) => (
                      <HotspotCard
                        key={hotspot.id}
                        hotspot={hotspot}
                        onClick={() => navigate(`/hot/${hotspot.id}`)}
                      />
                    ))}
                    {notification.hotspots.length > 3 && (
                      <p className="text-sm text-gray-500 dark:text-gray-400 text-center pt-2 border-t border-gray-100 dark:border-gray-700">
                        ...还有 {notification.hotspots.length - 3} 条热点
                      </p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};
