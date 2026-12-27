import { cn } from '../../../lib/cn';
import styles from './Skeleton.module.css';

export type SkeletonVariant = 'text' | 'heading' | 'rect';

export interface SkeletonProps {
  variant?: SkeletonVariant;
  className?: string;
}

export function Skeleton({ variant = 'text', className }: SkeletonProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(styles.skeleton, styles[variant], className)}
    />
  );
}

export interface SkeletonLinesProps {
  lines?: number;
  className?: string;
}

export function SkeletonLines({ lines = 3, className }: SkeletonLinesProps) {
  return (
    <div role="status" aria-label="جاري التحميل" className={cn(styles.lines, className)}>
      {Array.from({ length: lines }, (_, index) => (
        <Skeleton key={index} variant="text" />
      ))}
    </div>
  );
}
