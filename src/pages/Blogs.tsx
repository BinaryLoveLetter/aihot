import { useEffect } from 'react';
import { useHotspotStore } from '../store/hotspot';
import { Header } from '../components/Header';
import { BlogCard } from '../components/BlogCard';
import { BlogDetail } from './BlogDetail';
import { ArrowLeft, RefreshCw, BookOpen } from 'lucide-react';

export const BlogsPage = () => {
  const { blogs, currentBlog, isLoading, fetchHotBlogs, fetchBlogDetail, clearBlogDetail, refreshBlogs } = useHotspotStore();

  useEffect(() => {
    fetchHotBlogs(10);
  }, [fetchHotBlogs]);

  if (currentBlog) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header />
        <main className="max-w-4xl mx-auto px-4 py-6">
          <button
            onClick={clearBlogDetail}
            className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 mb-6 transition-colors shadow-sm"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>返回博客列表</span>
          </button>
          <BlogDetail blog={currentBlog} />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">技术博客</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              各大科技厂商官方博客精选，包括 OpenAI、Apple、Google、AWS、阿里云、腾讯等
            </p>
          </div>
          <button
            onClick={refreshBlogs}
            disabled={isLoading}
            className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>刷新</span>
          </button>
        </div>

        <div className="space-y-4">
          {isLoading ? (
            <div className="flex justify-center items-center py-12">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : blogs.length === 0 ? (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
              <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p>暂无博客数据</p>
            </div>
          ) : (
            blogs.map((blog) => (
              <BlogCard
                key={blog.id}
                blog={blog}
                onClick={() => fetchBlogDetail(blog.id)}
              />
            ))
          )}
        </div>
      </main>
    </div>
  );
};
