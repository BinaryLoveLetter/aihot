import { Shield, Eye, ThumbsUp, ExternalLink, User, Calendar, Tag } from 'lucide-react';
import { BlogPost } from '../types';
import { formatHotIndex, formatTime } from '../utils/formatters';

interface BlogDetailProps {
  blog: BlogPost;
}

export const BlogDetail = ({ blog }: BlogDetailProps) => {
  const getCredibilityColor = (score: number) => {
    if (score >= 80) return 'bg-green-100 text-green-700';
    if (score >= 50) return 'bg-yellow-100 text-yellow-700';
    return 'bg-red-100 text-red-700';
  };

  const getCredibilityLevel = (score: number) => {
    if (score >= 80) return '高可信度';
    if (score >= 50) return '中等可信度';
    return '低可信度';
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
      {blog.image && (
        <img
          src={blog.image}
          alt={blog.title}
          className="w-full h-64 object-cover"
        />
      )}
      <div className="p-6">
        <div className="flex items-center gap-3 mb-4">
          <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
            {blog.source}
          </span>
          <span className="px-3 py-1 bg-gray-100 text-gray-600 dark:text-gray-300 rounded-full text-sm">
            {blog.category}
          </span>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">{blog.title}</h1>

        <div className="flex items-center gap-4 mb-4 text-sm text-gray-500 dark:text-gray-400">
          <span className="flex items-center gap-1">
            <User className="w-4 h-4" />
            {blog.author}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            {formatTime(blog.time)}
          </span>
          <span className="flex items-center gap-1">
            <Eye className="w-4 h-4" />
            {formatHotIndex(blog.readCount)} 阅读
          </span>
          <span className="flex items-center gap-1">
            <ThumbsUp className="w-4 h-4" />
            {formatHotIndex(blog.likeCount)} 点赞
          </span>
        </div>

        <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-900 rounded-lg">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Shield className={`w-5 h-5 ${blog.credibility >= 80 ? 'text-green-600' : blog.credibility >= 50 ? 'text-yellow-600' : 'text-red-600'}`} />
              <span className="font-medium text-gray-700 dark:text-gray-300">可信度评估</span>
            </div>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${getCredibilityColor(blog.credibility)}`}>
              {getCredibilityLevel(blog.credibility)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex-1 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className={`h-full ${blog.credibility >= 80 ? 'bg-green-500' : blog.credibility >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`}
                style={{ width: `${blog.credibility}%` }}
              ></div>
            </div>
            <span className="text-sm font-bold text-gray-700 dark:text-gray-300 w-12 text-right">
              {blog.credibility}%
            </span>
          </div>
          {blog.credibilityReason && (
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">评估依据：{blog.credibilityReason}</p>
          )}
        </div>

        {blog.tags && blog.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            <Tag className="w-4 h-4 text-gray-400" />
            {blog.tags.map(tag => (
              <span
                key={tag}
                className="px-3 py-1 bg-gray-100 text-gray-600 dark:text-gray-300 rounded-full text-sm"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        <div className="prose prose-gray max-w-none">
          {blog.content.split('\n').map((paragraph, index) => (
            paragraph.startsWith('**') && paragraph.endsWith('**') ? (
              <h2 key={index} className="text-lg font-bold text-gray-800 dark:text-gray-200 mt-6 mb-2">
                {paragraph.slice(2, -2)}
              </h2>
            ) : paragraph.startsWith('- ') ? (
              <ul key={index} className="list-disc list-inside ml-4 text-gray-600 dark:text-gray-300">
                <li>{paragraph.slice(2)}</li>
              </ul>
            ) : paragraph.startsWith('1. ') || paragraph.startsWith('2. ') || paragraph.startsWith('3. ') || paragraph.startsWith('4. ') ? (
              <ol key={index} className="list-decimal list-inside ml-4 text-gray-600 dark:text-gray-300">
                <li>{paragraph.slice(3)}</li>
              </ol>
            ) : (
              <p key={index} className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                {paragraph}
              </p>
            )
          ))}
        </div>

        {blog.sourceUrl && (
          <div className="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
            <a
              href={blog.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
            >
              <ExternalLink className="w-4 h-4" />
              查看原文
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
