import { type ClipboardEvent, type KeyboardEvent, useId, useRef } from 'react';
import { applyOtpPaste, joinOtpSlots, normalizeOtpDigits, toOtpSlots } from './otp';
import { cn } from '../../../lib/cn';
import field from '../Field/field.module.css';
import styles from './OtpInput.module.css';

export interface OtpInputProps {
  value: string;
  onChange: (value: string) => void;
  length?: number;
  label?: string;
  hint?: string;
  error?: string;
  disabled?: boolean;
  required?: boolean;
  id?: string;
  name?: string;
}

export function OtpInput({
  value,
  onChange,
  length = 6,
  label,
  hint,
  error,
  disabled = false,
  required = false,
  id,
  name,
}: OtpInputProps) {
  const generatedId = useId();
  const groupId = id ?? generatedId;
  const labelId = label ? `${groupId}-label` : undefined;
  const hintId = hint ? `${groupId}-hint` : undefined;
  const errorId = error ? `${groupId}-error` : undefined;
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);

  const describedBy = [errorId, !error ? hintId : undefined].filter(Boolean).join(' ') || undefined;

  const digits = toOtpSlots(value, length);

  const focusSlot = (index: number) => {
    const clamped = Math.max(0, Math.min(index, length - 1));
    inputsRef.current[clamped]?.focus();
    inputsRef.current[clamped]?.select();
  };

  const handleDigitChange = (index: number, raw: string) => {
    const normalized = normalizeOtpDigits(raw);

    if (normalized.length > 1) {
      const result = applyOtpPaste(value, index, normalized, length);
      onChange(result.value);
      focusSlot(result.nextFocusIndex);
      return;
    }

    const next = [...digits];
    next[index] = normalized;
    onChange(joinOtpSlots(next));

    if (normalized && index < length - 1) {
      focusSlot(index + 1);
    }
  };

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Backspace') {
      event.preventDefault();
      const next = [...digits];
      if (next[index]) {
        next[index] = '';
        onChange(joinOtpSlots(next));
      } else if (index > 0) {
        next[index - 1] = '';
        onChange(joinOtpSlots(next));
        focusSlot(index - 1);
      }
      return;
    }

    if (event.key === 'Delete') {
      event.preventDefault();
      const next = [...digits];
      next[index] = '';
      onChange(joinOtpSlots(next));
      return;
    }

    if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault();
      focusSlot(index - 1);
      return;
    }

    if (event.key === 'ArrowRight' && index < length - 1) {
      event.preventDefault();
      focusSlot(index + 1);
    }
  };

  const handlePaste = (index: number, event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const pasted = event.clipboardData.getData('text');
    const result = applyOtpPaste(value, index, pasted, length);
    onChange(result.value);
    focusSlot(result.nextFocusIndex);
  };

  return (
    <div className={styles.root}>
      {label && (
        <span id={labelId} className={cn('type-body-sm', field.label)}>
          <span>{label}</span>
          {required && (
            <span className={field.required} aria-hidden="true">
              *
            </span>
          )}
        </span>
      )}

      <div
        role="group"
        dir="ltr"
        aria-labelledby={labelId}
        aria-describedby={describedBy}
        className={styles.group}
      >
        {digits.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputsRef.current[index] = el;
            }}
            id={index === 0 ? groupId : undefined}
            name={name ? `${name}-${index + 1}` : undefined}
            type="text"
            inputMode="numeric"
            autoComplete={index === 0 ? 'one-time-code' : 'off'}
            maxLength={length}
            disabled={disabled}
            required={required && index === 0}
            value={digit}
            aria-label={`الرقم ${index + 1} من ${length}`}
            aria-invalid={error ? true : undefined}
            onChange={(event) => handleDigitChange(index, event.target.value)}
            onKeyDown={(event) => handleKeyDown(index, event)}
            onPaste={(event) => handlePaste(index, event)}
            onFocus={(event) => event.target.select()}
            className={cn(
              styles.slot,
              'type-mono-otp',
              error ? styles.invalid : styles.valid,
            )}
          />
        ))}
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
