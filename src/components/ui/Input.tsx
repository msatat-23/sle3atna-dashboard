import { type InputHTMLAttributes, type ReactNode, useId } from 'react';
import { cn } from './utils';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  hint?: string;
  error?: string;
  startAdornment?: ReactNode;
  endAdornment?: ReactNode;
  wrapperClassName?: string;
}

export function Input({
  id,
  label,
  hint,
  error,
  required,
  disabled,
  dir,
  startAdornment,
  endAdornment,
  className,
  wrapperClassName,
  'aria-describedby': ariaDescribedBy,
  ...props
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const hintId = hint ? `${inputId}-hint` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;

  const describedBy = [ariaDescribedBy, errorId, !error ? hintId : undefined]
    .filter(Boolean)
    .join(' ') || undefined;

  return (
    <div className={cn('flex flex-col gap-1.5 w-full', wrapperClassName)}>
      {label && (
        <label htmlFor={inputId} className="type-body-sm text-ink-primary flex items-center gap-1">
          <span>{label}</span>
          {required && (
            <span className="text-status-danger-text" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      <div dir={dir} className="relative flex items-center w-full">
        {startAdornment && (
          <span className="absolute start-3 flex items-center text-ink-muted pointer-events-none">
            {startAdornment}
          </span>
        )}

        <input
          id={inputId}
          dir={dir}
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            'w-full min-h-10 rounded-lg border bg-surface text-ink-primary placeholder:text-ink-disabled transition-colors duration-150',
            dir === 'ltr' ? 'type-mono-data text-start' : 'type-body-sm',
            startAdornment ? 'ps-10' : 'ps-3.5',
            endAdornment ? 'pe-10' : 'pe-3.5',
            'py-2',
            error
              ? 'border-status-danger-solid focus-visible:outline-status-danger-solid'
              : 'border-border-input hover:border-ink-muted focus-visible:outline-focus-ring focus-visible:border-border-focus',
            'disabled:bg-surface-disabled disabled:text-ink-disabled disabled:border-border-default disabled:cursor-not-allowed',
            className,
          )}
          {...props}
        />

        {endAdornment && (
          <span className="absolute end-2 flex items-center">{endAdornment}</span>
        )}
      </div>

      {error ? (
        <p id={errorId} role="alert" className="type-label-sm text-status-danger-text">
          {error}
        </p>
      ) : (
        hint && (
          <p id={hintId} className="type-label-sm text-ink-muted">
            {hint}
          </p>
        )
      )}
    </div>
  );
}
