import { type SelectHTMLAttributes, useId } from 'react';
import { ChevronDownIcon } from './icons';
import { cn } from './utils';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  hint?: string;
  error?: string;
  placeholder?: string;
  options?: readonly SelectOption[];
  wrapperClassName?: string;
}

export function Select({
  id,
  label,
  hint,
  error,
  placeholder,
  options,
  required,
  disabled,
  className,
  wrapperClassName,
  children,
  'aria-describedby': ariaDescribedBy,
  ...props
}: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const hintId = hint ? `${selectId}-hint` : undefined;
  const errorId = error ? `${selectId}-error` : undefined;

  const describedBy = [ariaDescribedBy, errorId, !error ? hintId : undefined]
    .filter(Boolean)
    .join(' ') || undefined;

  return (
    <div className={cn('flex flex-col gap-1.5 w-full', wrapperClassName)}>
      {label && (
        <label htmlFor={selectId} className="type-body-sm text-ink-primary flex items-center gap-1">
          <span>{label}</span>
          {required && (
            <span className="text-status-danger-text" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      <div className="relative flex items-center w-full">
        <select
          id={selectId}
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            'w-full min-h-10 appearance-none rounded-lg border bg-surface text-ink-primary type-body-sm ps-3.5 pe-10 py-2 transition-colors duration-150 cursor-pointer',
            error
              ? 'border-status-danger-solid focus-visible:outline-status-danger-solid'
              : 'border-border-input hover:border-ink-muted focus-visible:outline-focus-ring focus-visible:border-border-focus',
            'disabled:bg-surface-disabled disabled:text-ink-disabled disabled:border-border-default disabled:cursor-not-allowed',
            className,
          )}
          {...props}
        >
          {placeholder && (
            <option value="" disabled={required}>
              {placeholder}
            </option>
          )}
          {options
            ? options.map((opt) => (
                <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                  {opt.label}
                </option>
              ))
            : children}
        </select>

        <span className="pointer-events-none absolute end-3 text-ink-muted flex items-center">
          <ChevronDownIcon className="w-4 h-4" />
        </span>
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
