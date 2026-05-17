import { Star, GitFork, TrendingUp, ExternalLink, Code } from 'lucide-react';
import { GitHubProject } from '../types';
import { formatNumber } from '../utils/formatters';

interface GitHubCardProps {
  project: GitHubProject;
  rank?: number;
  onClick?: () => void;
}

export const GitHubCard = ({ project, rank, onClick }: GitHubCardProps) => {
  const getLanguageColor = (lang: string): string => {
    const colors: Record<string, string> = {
      'Python': '#3572A5',
      'TypeScript': '#3178C6',
      'JavaScript': '#F1E05A',
      'Go': '#00ADD8',
      'Rust': '#dea584',
      'Java': '#b07219',
      'C++': '#f34b7d',
      'Vue': '#41b883',
      'React': '#61dafb'
    };
    return colors[lang] || '#8b949e';
  };

  const getRankStyle = () => {
    if (!rank) return 'text-gray-500';
    if (rank === 1) return 'text-yellow-500';
    if (rank === 2) return 'text-gray-400';
    if (rank === 3) return 'text-orange-400';
    return 'text-gray-500';
  };

  return (
    <div
      onClick={onClick}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 p-5 cursor-pointer group border border-transparent hover:border-blue-100 dark:hover:border-blue-900"
    >
      <div className="flex items-start justify-between">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-2">
            {rank && (
              <span className={`text-lg font-bold ${getRankStyle()}`}>
                #{rank}
              </span>
            )}
            <h3 className="font-semibold text-gray-900 dark:text-white truncate group-hover:text-blue-600 transition-colors">{project.title}</h3>
          </div>
          
          <p className="text-sm text-gray-600 dark:text-gray-300 mb-3 line-clamp-2 leading-relaxed">{project.description}</p>
          
          <div className="flex flex-wrap items-center gap-4 text-sm">
            {/* 今日增长 */}
            <div className="flex items-center gap-1.5">
              <TrendingUp className="w-4 h-4 text-green-500" />
              <span className="text-green-600 font-medium">+{formatNumber(project.todayStars)}</span>
              <span className="text-gray-400 text-xs">今日</span>
            </div>
            
            {/* 总 Stars */}
            <div className="flex items-center gap-1.5">
              <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
              <span className="text-gray-700 dark:text-gray-300 font-medium">{formatNumber(project.stars)}</span>
            </div>
            
            {/* Forks */}
            <div className="flex items-center gap-1.5">
              <GitFork className="w-4 h-4 text-gray-400" />
              <span className="text-gray-600 dark:text-gray-300">{formatNumber(project.forks)}</span>
            </div>
            
            {/* 编程语言 */}
            {project.language && (
              <div className="flex items-center gap-1.5">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: getLanguageColor(project.language) }}
                />
                <span className="text-gray-600 dark:text-gray-300">{project.language}</span>
              </div>
            )}
          </div>
          
          {/* Tags */}
          {project.tags && project.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {project.tags.slice(0, 3).map(tag => (
                <span
                  key={tag}
                  className="text-xs px-2.5 py-1 bg-blue-50 text-blue-600 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
        
        <a
          href={project.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="ml-4 p-2.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
        >
          <ExternalLink className="w-5 h-5" />
        </a>
      </div>
      
      {/* 作者信息 */}
      <div className="mt-3 pt-3 border-t border-gray-100 dark:border-gray-700 flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <Code className="w-4 h-4" />
          <span>{project.author}</span>
        </div>
        <span className="text-xs text-gray-400">{project.source}</span>
      </div>
    </div>
  );
};
