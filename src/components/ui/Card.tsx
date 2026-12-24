import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from './utils';

export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padding?: CardPadding;
  header?: ReactNode;
  footer?: ReactNode;
}

const paddingClasses: Record<CardPadding, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-5',
  lg: 'p-6',
};

export function Card({
  padding = 'md',
  header,
  footer,
  className,
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        'bg-surface border border-border-default rounded-lg overflow-hidden',
        className,
      )}
      {...props}
    >
      {header && (
        <div className="px-5 py-4 border-b border-border-default bg-surface">
          {header}
        </div>
      )}
      <div className={paddingClasses[padding]}>{children}</div>
      {footer && (
        <div className="px-5 py-3.5 border-t border-border-subtle bg-canvas">
          {footer}
        </div>
      )}
    </div>
  );
}
