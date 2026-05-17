export const formatHotIndex = (index: number): string => {
  if (index >= 10000) {
    return (index / 10000).toFixed(1) + '万';
  }
  return index.toString();
};

export const formatTime = (timeStr: string): string => {
  try {
    const date = new Date(timeStr);
    return date.toLocaleString('zh-CN', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return timeStr;
  }
};

export const formatTimeAgo = (timeStr: string): string => {
  try {
    const now: Date = new Date();
    const past: Date = new Date(timeStr);
    const diffMs: number = now.getTime() - past.getTime();
    const diffSec: number = Math.floor(diffMs / 1000);
    const diffMin: number = Math.floor(diffSec / 60);
    const diffHour: number = Math.floor(diffMin / 60);
    const diffDay: number = Math.floor(diffHour / 24);

    if (diffSec < 60) return '刚刚';
    if (diffMin < 60) return `${diffMin}分钟前`;
    if (diffHour < 24) return `${diffHour}小时前`;
    if (diffDay < 7) return `${diffDay}天前`;
    if (diffDay < 30) return `${Math.floor(diffDay / 7)}周前`;
    if (diffDay < 365) return `${Math.floor(diffDay / 30)}个月前`;
    return `${Math.floor(diffDay / 365)}年前`;
  } catch {
    return '未知时间';
  }
};

export const formatNumber = (num: number): string => {
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k';
  }
  return num.toString();
};
