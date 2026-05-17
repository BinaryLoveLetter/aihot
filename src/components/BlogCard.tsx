import { Shield, Eye, ThumbsUp, ExternalLink, User } from 'lucide-react';
import { BlogPost } from '../types';
import { formatHotIndex } from '../utils/formatters';

interface BlogCardProps {
  blog: BlogPost;
  onClick?: () => void;
}

export const BlogCard = ({ blog, onClick }: BlogCardProps) => {
  const getCredibilityColor = (score: number) => {
    if (score >= 80) return 'text-green-600 bg-green-50 border-green-100';
    if (score >= 50) return 'text-yellow-600 bg-yellow-50 border-yellow-100';
    return 'text-red-600 bg-red-50 border-red-100';
  };

  return (
    <div
      onClick={onClick}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-4 cursor-pointer group border border-transparent hover:border-blue-100 dark:hover:border-blue-900"
    >
      <div className="flex gap-4">
        <div className="flex-shrink-0">
          {blog.image ? (
            <div className="w-28 h-28 rounded-lg overflow-hidden">
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
              />
            </div>
          ) : (
            <div className="w-28 h-28 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex items-center justify-center">
              <ExternalLink className="w-8 h-8 text-gray-400" />
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-semibold text-gray-900 dark:text-white line-clamp-2 leading-tight group-hover:text-blue-600 transition-colors">{blog.title}</h3>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-300 mt-1.5 line-clamp-2 leading-relaxed">{blog.summary}</p>
          <div className="flex items-center gap-4 mt-3 text-xs text-gray-500 dark:text-gray-400 flex-wrap">
            <span className="flex items-center gap-1">
              <User className="w-3.5 h-3.5" />
              {blog.author}
            </span>
            <span className="flex items-center gap-1">
              <Eye className="w-3.5 h-3.5" />
              {formatHotIndex(blog.readCount)}
            </span>
            <span className="flex items-center gap-1">
              <ThumbsUp className="w-3.5 h-3.5" />
              {formatHotIndex(blog.likeCount)}
            </span>
          </div>
          <div className="flex items-center justify-between mt-3">
            <span className="text-xs px-2.5 py-1 bg-blue-50 text-blue-600 rounded-full font-medium">
              {blog.source}
            </span>
            <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full border ${getCredibilityColor(blog.credibility)}`}>
              <Shield className="w-3.5 h-3.5" />
              <span className="text-xs font-medium">
                {blog.credibility}%
              </span>
            </div>
          </div>
          {blog.tags && blog.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-2">
              {blog.tags.slice(0, 3).map(tag => (
                <span
                  key={tag}
                  className="text-xs px-2 py-0.5 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
