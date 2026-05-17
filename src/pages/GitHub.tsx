import { useEffect, useState } from 'react';
import { useHotspotStore } from '../store/hotspot';
import { Header } from '../components/Header';
import { GitHubCard } from '../components/GitHubCard';
import { GitHubProject } from '../types';
import { Star, TrendingUp, GitFork, RefreshCw, ArrowLeft, Github, Brain, Globe, Wrench, Smartphone, BarChart3, Settings, Link2, BookOpen } from 'lucide-react';
import { formatNumber } from '../utils/formatters';

type SortType = 'trending' | 'stars' | 'forks';
type CategoryType = 'all' | 'ai' | 'web' | 'tool' | 'mobile' | 'data' | 'devops' | 'blockchain' | 'collection';

const categoryConfig: { id: CategoryType; name: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'all', name: '全部', icon: Github },
  { id: 'ai', name: 'AI/ML', icon: Brain },
  { id: 'web', name: 'Web 开发', icon: Globe },
  { id: 'tool', name: '开发工具', icon: Wrench },
  { id: 'mobile', name: '移动开发', icon: Smartphone },
  { id: 'data', name: '数据科学', icon: BarChart3 },
  { id: 'devops', name: 'DevOps', icon: Settings },
  { id: 'blockchain', name: '区块链', icon: Link2 },
  { id: 'collection', name: '精选合集', icon: BookOpen }
];

export const GitHubPage = () => {
  const { githubProjects, isLoading, fetchGitHubProjects } = useHotspotStore();
  const [sortBy, setSortBy] = useState<SortType>('trending');
  const [selectedCategory, setSelectedCategory] = useState<CategoryType>('all');
  const [selectedProject, setSelectedProject] = useState<GitHubProject | null>(null);

  useEffect(() => {
    fetchGitHubProjects();
  }, [fetchGitHubProjects]);

  const filteredProjects = selectedCategory === 'all' 
    ? githubProjects 
    : githubProjects.filter(p => p.category === selectedCategory);

  const sortedProjects = [...filteredProjects].sort((a, b) => {
    switch (sortBy) {
      case 'trending':
        return b.todayStars - a.todayStars;
      case 'stars':
        return b.stars - a.stars;
      case 'forks':
        return b.forks - a.forks;
      default:
        return 0;
    }
  });

  if (selectedProject) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Header />
        <main className="max-w-4xl mx-auto px-4 py-6">
          <button
            onClick={() => setSelectedProject(null)}
            className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 mb-6 transition-colors shadow-sm"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>返回项目列表</span>
          </button>
          <GitHubProjectDetail project={selectedProject} />
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Header />
      <main className="max-w-4xl mx-auto px-4 py-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-br from-gray-700 to-gray-900 rounded-xl flex items-center justify-center">
            <Github className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">GitHub 热门项目</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">追踪 GitHub Trending 热门开源项目</p>
          </div>
          <button
            onClick={() => fetchGitHubProjects()}
            disabled={isLoading}
            className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            <span>刷新</span>
          </button>
        </div>

        {/* 分类筛选 */}
        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
          {categoryConfig.map((cat) => {
            const IconComponent = cat.icon;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all text-sm font-medium ${
                  selectedCategory === cat.id
                    ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400'
                    : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-700'
                }`}
              >
                <IconComponent className="w-4 h-4" />
                <span>{cat.name}</span>
              </button>
            );
          })}
        </div>

        {/* 排序选项 */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setSortBy('trending')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              sortBy === 'trending'
                ? 'bg-green-100 text-green-700 border border-green-200'
                : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            今日增长
          </button>
          <button
            onClick={() => setSortBy('stars')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              sortBy === 'stars'
                ? 'bg-yellow-100 text-yellow-700 border border-yellow-200'
                : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            <Star className="w-4 h-4" />
            Stars 排名
          </button>
          <button
            onClick={() => setSortBy('forks')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
              sortBy === 'forks'
                ? 'bg-purple-100 text-purple-700 border border-purple-200'
                : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
            }`}
          >
            <GitFork className="w-4 h-4" />
            Forks 排名
          </button>
        </div>

        {/* 项目列表 */}
        <div className="space-y-4">
          {isLoading ? (
            <div className="flex justify-center items-center py-12">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
            </div>
          ) : sortedProjects.length === 0 ? (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400 bg-white dark:bg-gray-800 rounded-xl shadow-sm">
              <Github className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p>暂无项目数据</p>
            </div>
          ) : (
            sortedProjects.map((project, index) => (
              <GitHubCard
                key={project.id}
                project={project}
                rank={index + 1}
                onClick={() => setSelectedProject(project)}
              />
            ))
          )}
        </div>
      </main>
    </div>
  );
};

// 项目详情组件
const GitHubProjectDetail = ({ project }: { project: GitHubProject }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{project.title}</h1>
            <p className="text-gray-500 dark:text-gray-400 mt-2">{project.description}</p>
          </div>
          <a
            href={project.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            <span>在 GitHub 查看</span>
          </a>
        </div>

        {/* 统计信息 */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-lg p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Star className="w-5 h-5 text-yellow-500" />
              <span className="text-2xl font-bold text-gray-900 dark:text-white">{formatNumber(project.stars)}</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">总 Stars</p>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 rounded-lg p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <TrendingUp className="w-5 h-5 text-green-500" />
              <span className="text-2xl font-bold text-gray-900 dark:text-white">+{formatNumber(project.todayStars)}</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">今日增长</p>
          </div>
          <div className="bg-purple-50 dark:bg-purple-900/20 rounded-lg p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <GitFork className="w-5 h-5 text-purple-500" />
              <span className="text-2xl font-bold text-gray-900 dark:text-white">{formatNumber(project.forks)}</span>
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Forks</p>
          </div>
        </div>

        {/* 项目信息 */}
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <span className="text-gray-500 dark:text-gray-400">作者:</span>
            <span className="font-medium dark:text-white">{project.author}</span>
          </div>
          {project.language && (
            <div className="flex items-center gap-4">
              <span className="text-gray-500 dark:text-gray-400">主要语言:</span>
              <div className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: project.languageColor }}
                />
                <span>{project.language}</span>
              </div>
            </div>
          )}
          {project.tags && project.tags.length > 0 && (
            <div className="flex items-center gap-4">
              <span className="text-gray-500 dark:text-gray-400">标签:</span>
              <div className="flex flex-wrap gap-2">
                {project.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full text-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 项目描述 */}
        <div className="mt-6 pt-6 border-t border-gray-100 dark:border-gray-700">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-3">项目介绍</h3>
          <div className="prose prose-gray max-w-none">
            {project.content.split('\n').map((paragraph, index) => (
              paragraph.startsWith('**') && paragraph.endsWith('**') ? (
                <h4 key={index} className="text-lg font-semibold text-gray-800 dark:text-gray-200 mt-4 mb-2">
                  {paragraph.slice(2, -2)}
                </h4>
              ) : paragraph.startsWith('- ') ? (
                <ul key={index} className="list-disc list-inside ml-4 text-gray-600 dark:text-gray-300">
                  <li>{paragraph.slice(2)}</li>
                </ul>
              ) : (
                <p key={index} className="text-gray-600 dark:text-gray-300 leading-relaxed mb-3">
                  {paragraph}
                </p>
              )
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
