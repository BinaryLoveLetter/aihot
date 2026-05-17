import { 
  Flame, 
  Brain, 
  Target, 
  Zap, 
  BookOpen, 
  Factory, 
  MessageSquare, 
  Image, 
  Video, 
  Music, 
  Code, 
  Bot,
  Unlock,
  FileText,
  Cpu
} from 'lucide-react';
import { Category } from '../types';

interface CategoryFilterProps {
  categories: Category[];
  selectedCategory: string;
  onSelect: (category: string) => void;
}

// 图标映射
const iconMap: Record<string, React.FC<{ className?: string }>> = {
  'all': Flame,
  'ai-all': Brain,
  'ai-agent': Target,
  'ai-model': Brain,
  'ai-product': Zap,
  'ai-open': Unlock,
  'ai-paper': FileText,
  'ai-tutorial': BookOpen,
  'ai-industry': Factory,
  'ai-view': MessageSquare,
  'ai-image': Image,
  'ai-video': Video,
  'ai-audio': Music,
  'ai-code': Code,
  'ai-robot': Bot,
  'code': Code,
  'product': Zap,
  'research': FileText,
  'finance': Cpu,
  'tech': Cpu,
  'auto': Cpu,
  'entertainment': Cpu,
  'sports': Cpu
};

export const CategoryFilter = ({ categories, selectedCategory, onSelect }: CategoryFilterProps) => {
  // 默认分类（当传入的分类为空时使用）
  const defaultCategories: Category[] = [
    { id: 'all', name: '全部', icon: 'all', count: 0 },
    { id: 'ai-all', name: 'AI全部', icon: 'ai-all', count: 0 },
    { id: 'ai-agent', name: '智能体', icon: 'ai-agent', count: 0 },
    { id: 'ai-model', name: '大模型', icon: 'ai-model', count: 0 },
    { id: 'ai-product', name: '产品更新', icon: 'ai-product', count: 0 },
    { id: 'ai-open', name: '开源生态', icon: 'ai-open', count: 0 },
    { id: 'ai-paper', name: '论文/研究', icon: 'ai-paper', count: 0 },
    { id: 'ai-tutorial', name: '教程/实践', icon: 'ai-tutorial', count: 0 },
    { id: 'ai-industry', name: '行业动态', icon: 'ai-industry', count: 0 },
    { id: 'ai-view', name: '大佬观点', icon: 'ai-view', count: 0 },
    { id: 'ai-image', name: '图像生成', icon: 'ai-image', count: 0 },
    { id: 'ai-video', name: '视频生成', icon: 'ai-video', count: 0 },
    { id: 'ai-audio', name: '音频生成', icon: 'ai-audio', count: 0 },
    { id: 'ai-code', name: '编码开发', icon: 'ai-code', count: 0 },
    { id: 'ai-robot', name: '具身智能', icon: 'ai-robot', count: 0 }
  ];

  const displayCategories = categories.length > 0 ? categories : defaultCategories;

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {displayCategories.map((category) => {
        const IconComponent = iconMap[category.id] || Flame;
        const isSelected = selectedCategory === category.id;
        
        return (
          <button
            key={category.id}
            onClick={() => onSelect(category.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-all text-sm font-medium ${
              isSelected
                ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-gray-200 dark:hover:bg-gray-800'
            }`}
          >
            <IconComponent className="w-4 h-4" />
            <span>{category.name}</span>
            {category.count > 0 && (
              <span className={`text-xs px-2 py-0.5 rounded-full ${
                isSelected ? 'bg-blue-200 dark:bg-blue-800' : 'bg-gray-200 dark:bg-gray-700'
              }`}>
                {category.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
