import { cn } from '@/lib/utils'
import { Search, Inbox, Database, AlertCircle } from 'lucide-react'

interface EmptyProps {
  title?: string
  description?: string
  icon?: React.ReactNode
  type?: 'default' | 'search' | 'data' | 'error'
  action?: React.ReactNode
  className?: string
}

// Empty component
export default function Empty({
  title,
  description,
  icon,
  type = 'default',
  action,
  className
}: EmptyProps) {
  const defaultIcons = {
    default: <Inbox className="w-16 h-16 text-gray-300" />,
    search: <Search className="w-16 h-16 text-gray-300" />,
    data: <Database className="w-16 h-16 text-gray-300" />,
    error: <AlertCircle className="w-16 h-16 text-gray-300" />
  }

  const defaultTitles = {
    default: '暂无数据',
    search: '未找到结果',
    data: '数据为空',
    error: '加载出错'
  }

  const defaultDescriptions = {
    default: '这里还没有内容，请稍后再来看看吧',
    search: '请尝试使用其他关键词搜索',
    data: '系统中还没有相关数据',
    error: '请刷新页面重新尝试'
  }

  return (
    <div className={cn(
      'flex flex-col items-center justify-center py-12 px-4',
      className
    )}>
      <div className="mb-6">
        {icon || defaultIcons[type]}
      </div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">
        {title || defaultTitles[type]}
      </h3>
      <p className="text-gray-500 text-center mb-6 max-w-sm">
        {description || defaultDescriptions[type]}
      </p>
      {action && <div>{action}</div>}
    </div>
  )
}
