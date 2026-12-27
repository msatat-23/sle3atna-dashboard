import type { HTMLAttributes } from 'react';
import { cn } from '../../../lib/cn';
import styles from './Card.module.css';

export function Card({ className, children, ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(styles.card, className)}
      {...props}
    >
      <div className={styles.body}>{children}</div>
    </div>
  );
}
