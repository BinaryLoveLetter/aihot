import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, BookOpen, Github, Newspaper, Home, HelpCircle, X } from 'lucide-react';
import { useHotspotStore } from '../store/hotspot';

interface Shortcut {
  keys: string[];
  description: string;
  action?: () => void;
  icon?: React.ReactNode;
}

export const KeyboardShortcuts = () => {
  const navigate = useNavigate();
  const [showHelp, setShowHelp] = useState(false);
  const refreshHotspots = useHotspotStore(state => state.refreshHotspots);
  const isAdminView = import.meta.env.DEV || import.meta.env.VITE_ENABLE_ADMIN_SETTINGS === 'true';

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // 避免在输入框中触发快捷键
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).tagName)) {
        return;
      }

      const key = e.key.toLowerCase();

      // Ctrl/Cmd + K 打开搜索
      if ((e.ctrlKey || e.metaKey) && key === 'k') {
        e.preventDefault();
        const searchInput = document.querySelector('input[placeholder*="搜索"]') as HTMLInputElement;
        if (searchInput) {
          searchInput.focus();
        } else {
          navigate('/search');
        }
        return;
      }

      // ? 显示帮助
      if (key === '?' && !e.shiftKey) {
        e.preventDefault();
        setShowHelp(!showHelp);
        return;
      }

      // 数字键导航
      const numberMap: Record<string, string> = {
        '1': '/',
        '2': '/blogs',
        '3': '/github',
        '4': '/technews'
      };

      if (numberMap[key]) {
        e.preventDefault();
        navigate(numberMap[key]);
        return;
      }

      // 单个字母快捷键
      switch (key) {
        case 'h':
        case 'home':
          e.preventDefault();
          navigate('/');
          break;
        case 'r':
          e.preventDefault();
          if (isAdminView) {
            refreshHotspots();
          }
          break;
        case 'n':
          e.preventDefault();
          if (isAdminView) {
            navigate('/notifications');
          }
          break;
        case 'escape':
          if (showHelp) {
            setShowHelp(false);
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigate, refreshHotspots, showHelp, isAdminView]);

  const shortcuts: Shortcut[] = [
    {
      keys: ['?'],
      description: '显示/隐藏快捷键帮助',
      icon: <HelpCircle className="w-4 h-4" />
    },
    {
      keys: ['Ctrl', 'K'],
      description: '快速搜索',
      icon: <Search className="w-4 h-4" />
    },
    {
      keys: ['1'],
      description: '前往热点首页',
      icon: <Home className="w-4 h-4" />
    },
    {
      keys: ['2'],
      description: '前往博客页面',
      icon: <BookOpen className="w-4 h-4" />
    },
    {
      keys: ['3'],
      description: '前往GitHub页面',
      icon: <Github className="w-4 h-4" />
    },
    {
      keys: ['4'],
      description: '前往技术新闻',
      icon: <Newspaper className="w-4 h-4" />
    },
    ...(isAdminView ? [
      {
        keys: ['R'],
        description: '刷新数据',
        icon: null
      },
      {
        keys: ['N'],
        description: '查看通知',
        icon: <Bell className="w-4 h-4" />
      }
    ] : []),
    {
      keys: ['Esc'],
      description: '关闭帮助',
      icon: <X className="w-4 h-4" />
    }
  ];

  if (!showHelp) {
    return (
      <button
        onClick={() => setShowHelp(true)}
        className="fixed bottom-6 left-6 p-3 rounded-full bg-gray-800 text-white shadow-lg hover:bg-gray-700 transition-all duration-300 z-50 flex items-center gap-2"
        title="快捷键帮助 (按?)"
      >
        <HelpCircle className="w-5 h-5" />
        <span className="hidden sm:inline text-sm font-medium">快捷键</span>
      </button>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={() => setShowHelp(false)}
      />
      <div className="relative bg-white rounded-2xl shadow-2xl max-w-lg w-full mx-4 max-h-[80vh] overflow-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <HelpCircle className="w-6 h-6 text-blue-600" />
            键盘快捷键
          </h3>
          <button
            onClick={() => setShowHelp(false)}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        <div className="p-6">
          <div className="space-y-3">
            {shortcuts.map((shortcut, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  {shortcut.icon && (
                    <span className="text-gray-500">{shortcut.icon}</span>
                  )}
                  <span className="text-gray-700">{shortcut.description}</span>
                </div>
                <div className="flex gap-1">
                  {shortcut.keys.map((key, keyIndex) => (
                    <kbd
                      key={keyIndex}
                      className="px-2 py-1 text-xs font-semibold text-gray-800 bg-gray-100 border border-gray-300 rounded-md shadow-sm"
                    >
                      {key}
                    </kbd>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
