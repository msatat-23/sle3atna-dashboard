import { type InputHTMLAttributes, type ReactNode, useId } from 'react';
import { cn } from '../../../lib/cn';
import field from '../Field/field.module.css';
import styles from './Input.module.css';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  hint?: string;
  error?: string;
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
    <div className={cn(styles.root, wrapperClassName)}>
      {label && (
        <label htmlFor={inputId} className={cn('type-body-sm', field.label)}>
          <span>{label}</span>
          {required && (
            <span className={field.required} aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}

      <div dir={dir} className={styles.control}>
        <input
          id={inputId}
          dir={dir}
          required={required}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn(
            styles.input,
            dir === 'ltr' ? cn('type-mono-data', styles.ltr) : 'type-body-sm',
            endAdornment ? styles.withAdornment : undefined,
            error ? styles.invalid : styles.valid,
            className,
          )}
          {...props}
        />

        {endAdornment && (
          <span className={styles.adornment}>{endAdornment}</span>
        )}
      </div>

      {error ? (
        <p id={errorId} role="alert" className={cn('type-label-sm', field.error)}>
          {error}
        </p>
      ) : (
        hint && (
          <p id={hintId} className={cn('type-label-sm', field.hint)}>
            {hint}
          </p>
        )
      )}
    </div>
  );
}
