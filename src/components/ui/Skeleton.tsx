import { cn } from './utils';

export type SkeletonVariant = 'text' | 'heading' | 'rect' | 'circle';

export interface SkeletonProps {
  variant?: SkeletonVariant;
  className?: string;
}

const variantClasses: Record<SkeletonVariant, string> = {
  text: 'h-4 w-full rounded',
  heading: 'h-7 w-48 rounded-md',
  rect: 'h-24 w-full rounded-lg',
  circle: 'h-10 w-10 rounded-full shrink-0',
};

export function Skeleton({ variant = 'text', className }: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        'block bg-surface-subtle animate-pulse',
        variantClasses[variant],
        className,
      )}
    />
  );
}

export interface SkeletonLinesProps {
  lines?: number;
  className?: string;
}

export function SkeletonLines({ lines = 3, className }: SkeletonLinesProps) {
  return (
    <div role="status" aria-label="جاري التحميل" className={cn('space-y-2.5', className)}>
      {Array.from({ length: lines }, (_, index) => (
        <Skeleton
          key={index}
          variant="text"
          className={index === lines - 1 ? 'w-2/3' : 'w-full'}
        />
      ))}
    </div>
  );
}
