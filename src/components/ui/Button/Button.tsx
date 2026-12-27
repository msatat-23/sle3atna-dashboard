import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { SpinnerIcon } from '../icons/icons';
import { cn } from '../../../lib/cn';
import styles from './Button.module.css';

export type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'danger' | 'ghost';
export type ButtonSize = 'sm' | 'md';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  startIcon?: ReactNode;
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: cn(styles.sm, 'type-label-sm'),
  md: cn(styles.md, 'type-body-sm'),
};

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  startIcon,
  type = 'button',
  className,
  children,
  ...props
}: ButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={cn(
        styles.button,
        styles[variant],
        sizeClasses[size],
        fullWidth && styles.fullWidth,
        className,
      )}
      {...props}
    >
      {loading ? (
        <SpinnerIcon className={styles.spinner} />
      ) : (
        startIcon && <span className={styles.icon}>{startIcon}</span>
      )}
      <span>{children}</span>
    </button>
  );
}
