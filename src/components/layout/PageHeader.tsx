import type { ReactNode } from 'react';
import { cn } from '../ui';

export interface PageHeaderProps {
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function PageHeader({ title, description, action, className }: PageHeaderProps) {
  return (
    <div
      className={cn(
        'flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border-default',
        className,
      )}
    >
      <div className="space-y-1 min-w-0">
        <h1 className="type-display-lg text-ink-primary">{title}</h1>
        {description && (
          <p className="type-body-md text-ink-secondary">{description}</p>
        )}
      </div>

      {action && <div className="shrink-0 flex items-center gap-3">{action}</div>}
    </div>
  );
}
