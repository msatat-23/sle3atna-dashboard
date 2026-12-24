import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { SpinnerIcon } from './icons';
import { cn } from './utils';

export type ButtonVariant = 'primary' | 'secondary' | 'accent' | 'danger' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  fullWidth?: boolean;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-action-primary text-ink-inverse border border-transparent hover:bg-action-primary-hover active:bg-action-primary-pressed',
  secondary:
    'bg-surface text-ink-primary border border-border-strong hover:bg-surface-subtle active:bg-neutral-150',
  accent:
    'bg-action-accent text-ink-inverse border border-transparent hover:bg-action-accent-hover active:bg-action-accent-pressed',
  danger:
    'bg-action-danger text-ink-inverse border border-transparent hover:bg-action-danger-hover active:bg-action-danger-hover',
  ghost:
    'bg-transparent text-ink-secondary border border-transparent hover:bg-surface-subtle hover:text-ink-primary',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-8 px-3 py-1.5 gap-1.5 type-label-sm',
  md: 'min-h-10 px-4 py-2 gap-2 type-body-sm',
  lg: 'min-h-11 px-6 py-2.5 gap-2 type-body-sm',
};

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  startIcon,
  endIcon,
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
        'inline-flex items-center justify-center rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-[background-color,color,border-color,transform] duration-150 active:scale-[0.98]',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring',
        'disabled:opacity-55 disabled:cursor-not-allowed disabled:pointer-events-none',
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && 'w-full',
        className,
      )}
      {...props}
    >
      {loading ? (
        <SpinnerIcon className="w-4 h-4 shrink-0" />
      ) : (
        startIcon && <span className="shrink-0 flex items-center">{startIcon}</span>
      )}
      <span>{children}</span>
      {!loading && endIcon && <span className="shrink-0 flex items-center">{endIcon}</span>}
    </button>
  );
}
