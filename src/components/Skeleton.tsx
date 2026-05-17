import { ReactNode } from 'react';

interface SkeletonProps {
  className?: string;
  animated?: boolean;
}

export const Skeleton = ({ className = '', animated = true }: SkeletonProps) => {
  return (
    <div
      className={`bg-gray-200 rounded ${
        animated ? 'animate-pulse' : ''
      } ${className}`}
    />
  );
};

interface SkeletonTextProps {
  lines?: number;
  className?: string;
}

export const SkeletonText = ({ lines = 3, className = '' }: SkeletonTextProps) => {
  return (
    <div className={`space-y-2 ${className}`}>
      {Array.from({ length: lines }).map((_, index) => (
        <Skeleton key={index} className="h-4 w-full" />
      ))}
    </div>
  );
};

interface SkeletonCardProps {
  className?: string;
}

export const SkeletonCard = ({ className = '' }: SkeletonCardProps) => {
  return (
    <div className={`bg-white rounded-xl shadow-sm p-6 ${className}`}>
      <div className="flex gap-4">
        <Skeleton className="w-10 h-10 rounded-lg" />
        <div className="flex-1">
          <Skeleton className="h-6 w-3/4" />
          <SkeletonText lines={2} className="mt-2" />
        </div>
      </div>
    </div>
  );
};

interface SkeletonListProps {
  count?: number;
  className?: string;
}

export const SkeletonList = ({ count = 5, className = '' }: SkeletonListProps) => {
  return (
    <div className={`space-y-4 ${className}`}>
      {Array.from({ length: count }).map((_, index) => (
        <SkeletonCard key={index} />
      ))}
    </div>
  );
};

interface SkeletonPageProps {
  children?: ReactNode;
  title?: string;
  className?: string;
}

export const SkeletonPage = ({ title, className = '' }: SkeletonPageProps) => {
  return (
    <div className={`min-h-screen bg-gray-50 ${className}`}>
      <div className="max-w-4xl mx-auto px-4 py-6">
        {title && (
          <div className="flex items-center gap-3 mb-6">
            <Skeleton className="w-10 h-10 rounded-xl" />
            <div>
              <Skeleton className="h-8 w-48" />
            </div>
          </div>
        )}
        <SkeletonList count={5} />
      </div>
    </div>
  );
};
