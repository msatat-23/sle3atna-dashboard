import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';
import styles from './PageHeader.module.css';

export interface PageHeaderProps {
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

export function PageHeader({ title, description, action, className }: PageHeaderProps) {
  return (
    <div
      className={cn(styles.header, className)}
    >
      <div className={styles.heading}>
        <h1 className={cn(styles.title, 'type-display-lg')}>{title}</h1>
        {description && (
          <p className={cn(styles.description, 'type-body-md')}>{description}</p>
        )}
      </div>

      {action && <div className={styles.action}>{action}</div>}
    </div>
  );
}
