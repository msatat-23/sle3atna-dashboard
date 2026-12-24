import type { ReactNode } from 'react';
import { Skeleton } from './Skeleton';
import { cn } from './utils';

export type StatTone = 'default' | 'accent' | 'warning' | 'danger' | 'success';

export interface StatCardProps {
  label: string;
  value: string | number;
  description?: string;
  tone?: StatTone;
  action?: ReactNode;
  loading?: boolean;
  onClick?: () => void;
  className?: string;
}

const valueToneClasses: Record<StatTone, string> = {
  default: 'text-ink-primary',
  accent: 'text-action-accent',
  success: 'text-status-success-text',
  warning: 'text-status-warning-text',
  danger: 'text-status-danger-text',
};

export function StatCard({
  label,
  value,
  description,
  tone = 'default',
  action,
  loading = false,
  onClick,
  className,
}: StatCardProps) {
  const formattedValue =
    typeof value === 'number' ? value.toLocaleString('en-US') : value;

  const content = (
    <>
      <div className="flex items-start justify-between gap-3">
        <span className="type-body-sm text-ink-secondary">{label}</span>
        {action && <div className="shrink-0">{action}</div>}
      </div>

      <div className="mt-3">
        {loading ? (
          <Skeleton variant="heading" className="w-20 h-9" />
        ) : (
          <span className={cn('type-kpi block text-start', valueToneClasses[tone])}>
            {formattedValue}
          </span>
        )}
      </div>

      {description && (
        <p className="mt-2 type-label-sm text-ink-muted">{description}</p>
      )}
    </>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className={cn(
          'w-full text-start bg-surface border border-border-default rounded-lg p-5 transition-colors duration-150 cursor-pointer',
          'hover:border-border-strong hover:bg-table-hover',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring',
          className,
        )}
      >
        {content}
      </button>
    );
  }

  return (
    <div
      className={cn(
        'bg-surface border border-border-default rounded-lg p-5',
        className,
      )}
    >
      {content}
    </div>
  );
}
