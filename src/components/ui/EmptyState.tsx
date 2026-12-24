import type { ReactNode } from 'react';
import { InboxIcon } from './icons';
import { cn } from './utils';

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({
  title,
  description,
  icon,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center text-center py-12 px-6 bg-surface border border-border-default rounded-lg',
        className,
      )}
    >
      <div className="w-12 h-12 rounded-lg bg-surface-subtle border border-border-default flex items-center justify-center text-ink-muted mb-4">
        {icon ?? <InboxIcon className="w-6 h-6" />}
      </div>
      <h3 className="type-heading-md text-ink-primary">{title}</h3>
      {description && (
        <p className="mt-1.5 type-body-md text-ink-secondary max-w-md">{description}</p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
