import { useEffect, useState } from 'react';
import { useHotspotStore } from '../store/hotspot';
import { ArrowLeft, Bell, Globe, MessageCircle, CheckCircle, XCircle, RefreshCw } from 'lucide-react';
import { Navigate, useNavigate } from 'react-router-dom';
import { UserSettings } from '../types';

export const SettingsPage = () => {
  const navigate = useNavigate();
  const { settings, fetchSettings, updateSettings, testWechat, testPush } = useHotspotStore();
  const [localSettings, setLocalSettings] = useState<UserSettings | null>(null);
  const [wechatTestResult, setWechatTestResult] = useState<'success' | 'error' | null>(null);
  const [pushTestLoading, setPushTestLoading] = useState(false);
  const [wechatTestLoading, setWechatTestLoading] = useState(false);
  const isAdminView = import.meta.env.DEV || import.meta.env.VITE_ENABLE_ADMIN_SETTINGS === 'true';

  useEffect(() => {
    fetchSettings();
  }, [fetchSettings]);

  useEffect(() => {
    if (settings) {
      setLocalSettings({ ...settings });
    }
  }, [settings]);

  if (!localSettings) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="flex justify-center items-center py-12">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        </div>
      </div>
    );
  }

  if (!isAdminView) {
    return <Navigate to="/" replace />;
  }

  const handleSave = async () => {
    await updateSettings(localSettings);
    alert('设置已保存！');
  };

  const handleTestWechat = async () => {
    if (!localSettings.wechatWebhook) {
      alert('请先填写Webhook URL');
      return;
    }
    setWechatTestLoading(true);
    try {
      const success = await testWechat(localSettings.wechatWebhook);
      setWechatTestResult(success ? 'success' : 'error');
      setTimeout(() => setWechatTestResult(null), 3000);
    } catch {
      setWechatTestResult('error');
      setTimeout(() => setWechatTestResult(null), 3000);
    } finally {
      setWechatTestLoading(false);
    }
  };

  const handleTestPush = async () => {
    setPushTestLoading(true);
    try {
      await testPush();
      alert('测试推送已发送！');
    } catch {
      alert('测试推送失败');
    } finally {
      setPushTestLoading(false);
    }
  };

  const toggleCategory = (catId: string) => {
    let newCategories;
    if (catId === 'all') {
      newCategories = ['all'];
    } else {
      newCategories = localSettings.categories.includes('all')
        ? [catId]
        : localSettings.categories.includes(catId)
        ? localSettings.categories.filter((c: string) => c !== catId)
        : [...localSettings.categories, catId];
    }
    setLocalSettings({ ...localSettings, categories: newCategories });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600 dark:text-gray-300" />
        </button>
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">设置</h1>
      </div>

      <div className="space-y-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <Bell className="w-5 h-5 text-blue-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">推送设置</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-800 dark:text-white">启用推送</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">定时推送热点事件到您的设备</p>
              </div>
              <button
                onClick={() => setLocalSettings({ ...localSettings, pushEnabled: !localSettings.pushEnabled })}
                className={`w-12 h-6 rounded-full transition-colors ${
                  localSettings.pushEnabled ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                    localSettings.pushEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">推送时间</label>
                <input
                  type="time"
                  value={localSettings.pushTime}
                  onChange={(e) => setLocalSettings({ ...localSettings, pushTime: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">推送频率</label>
                <select
                  value={localSettings.pushFrequency}
                  onChange={(e) => setLocalSettings({ ...localSettings, pushFrequency: e.target.value as 'daily' | 'twice-daily' | 'hourly' })}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="hourly">每小时</option>
                  <option value="daily">每天</option>
                  <option value="twice-daily">每天两次</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">最低可信度</label>
              <input
                type="range"
                min="0"
                max="100"
                value={localSettings.minCredibility}
                onChange={(e) => setLocalSettings({ ...localSettings, minCredibility: parseInt(e.target.value) })}
                className="w-full"
              />
              <div className="text-center text-sm text-gray-500 dark:text-gray-400 mt-1">
                {localSettings.minCredibility}% - 只推送可信度高于此值的热点
              </div>
            </div>

            {isAdminView && (
              <button
                onClick={handleTestPush}
                disabled={pushTestLoading}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${pushTestLoading ? 'animate-spin' : ''}`} />
                测试推送
              </button>
            )}
          </div>
        </div>

        {isAdminView && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-green-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">微信推送</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-gray-800 dark:text-white">启用微信推送</p>
                <p className="text-sm text-gray-500 dark:text-gray-400">使用企业微信群机器人推送</p>
              </div>
              <button
                onClick={() => setLocalSettings({ ...localSettings, wechatEnabled: !localSettings.wechatEnabled })}
                className={`w-12 h-6 rounded-full transition-colors ${
                  localSettings.wechatEnabled ? 'bg-green-600' : 'bg-gray-300 dark:bg-gray-600'
                }`}
              >
                <div
                  className={`w-5 h-5 bg-white rounded-full shadow transition-transform ${
                    localSettings.wechatEnabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Webhook URL</label>
              <input
                type="text"
                placeholder="https://qyapi.weixin.qq.com/cgi-bin/webhook/send?key=..."
                value={localSettings.wechatWebhook || ''}
                onChange={(e) => setLocalSettings({ ...localSettings, wechatWebhook: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                在企业微信群中添加自定义机器人，将webhook地址填入此处
              </p>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleTestWechat}
                disabled={wechatTestLoading}
                className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50"
              >
                {wechatTestLoading ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : wechatTestResult === 'success' ? (
                  <CheckCircle className="w-4 h-4" />
                ) : wechatTestResult === 'error' ? (
                  <XCircle className="w-4 h-4" />
                ) : (
                  <CheckCircle className="w-4 h-4" />
                )}
                测试微信推送
              </button>
              {wechatTestResult === 'success' && (
                <span className="text-green-600 text-sm">✓ 测试成功</span>
              )}
              {wechatTestResult === 'error' && (
                <span className="text-red-600 text-sm">✗ 测试失败</span>
              )}
            </div>
          </div>
        </div>
        )}

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
              <Globe className="w-5 h-5 text-purple-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-800 dark:text-white">内容分类筛选</h2>
          </div>

          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">基础分类</h3>
            <div className="space-y-2">
              {['all', 'finance', 'tech', 'auto', 'entertainment', 'sports'].map((catId) => (
                <label
                  key={catId}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={localSettings.categories.includes(catId)}
                    onChange={() => toggleCategory(catId)}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <span className="text-gray-700 dark:text-gray-300">
                    {catId === 'all' ? '全部内容' :
                     catId === 'finance' ? '金融' :
                     catId === 'tech' ? '科技' :
                     catId === 'auto' ? '汽车' :
                     catId === 'entertainment' ? '娱乐' : '体育'}
                  </span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">AI 细分领域</h3>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'ai-all', name: 'AI全部' },
                { id: 'ai-agent', name: '智能体' },
                { id: 'ai-model', name: '大模型' },
                { id: 'ai-product', name: '产品更新' },
                { id: 'ai-open', name: '开源生态' },
                { id: 'ai-paper', name: '论文/研究' },
                { id: 'ai-tutorial', name: '教程/实践' },
                { id: 'ai-industry', name: '行业动态' },
                { id: 'ai-view', name: '大佬观点' },
                { id: 'ai-image', name: '图像生成' },
                { id: 'ai-video', name: '视频生成' },
                { id: 'ai-audio', name: '音频生成' },
                { id: 'ai-code', name: '编码开发' },
                { id: 'ai-robot', name: '具身智能' }
              ].map((cat) => (
                <label
                  key={cat.id}
                  className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={localSettings.categories.includes(cat.id)}
                    onChange={() => toggleCategory(cat.id)}
                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <span className="text-gray-700 dark:text-gray-300 text-sm">
                    {cat.name}
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={handleSave}
            className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors"
          >
            保存设置
          </button>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            取消
          </button>
        </div>
      </div>
    </div>
  );
};
