import type { ReactNode } from 'react';
import { InboxIcon } from '../icons/icons';
import { cn } from '../../../lib/cn';
import styles from './EmptyState.module.css';

export interface EmptyStateProps {
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(styles.root, className)}
    >
      <div className={styles.iconBox}>
        <InboxIcon className={styles.icon} />
      </div>
      <h3 className={cn('type-heading-md', styles.title)}>{title}</h3>
      {description && (
        <p className={cn('type-body-md', styles.description)}>{description}</p>
      )}
      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
