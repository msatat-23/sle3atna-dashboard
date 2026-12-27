import type { ReactNode } from 'react';
import { Skeleton } from '../Skeleton/Skeleton';
import { cn } from '../../../lib/cn';
import styles from './StatCard.module.css';

export type StatTone = 'default' | 'accent' | 'warning' | 'danger' | 'success';

export interface StatCardProps {
  label: string;
  value: string | number;
  description?: string;
  tone?: StatTone;
  action?: ReactNode;
  loading?: boolean;
  className?: string;
}

export function StatCard({
  label,
  value,
  description,
  tone = 'default',
  action,
  loading = false,
  className,
}: StatCardProps) {
  const formattedValue =
    typeof value === 'number' ? value.toLocaleString('en-US') : value;

  return (
    <div
      className={cn(styles.card, className)}
    >
      <div className={styles.header}>
        <span className={cn('type-body-sm', styles.label)}>{label}</span>
        {action && <div className={styles.action}>{action}</div>}
      </div>

      <div className={styles.body}>
        {loading ? (
          <Skeleton variant="heading" className={styles.skeleton} />
        ) : (
          <span className={cn('type-kpi', styles.value, styles[tone])}>
            {formattedValue}
          </span>
        )}
      </div>

      {description && (
        <p className={cn('type-label-sm', styles.description)}>{description}</p>
      )}
    </div>
  );
}
