import { useState } from 'react';
import { EyeIcon, EyeOffIcon } from './icons';
import { Input, type InputProps } from './Input';

export type PasswordInputProps = Omit<InputProps, 'type' | 'endAdornment'>;

export function PasswordInput({ disabled, dir = 'ltr', ...props }: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <Input
      {...props}
      dir={dir}
      disabled={disabled}
      type={visible ? 'text' : 'password'}
      endAdornment={
        <button
          type="button"
          disabled={disabled}
          onClick={() => setVisible((prev) => !prev)}
          aria-label={visible ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
          aria-pressed={visible}
          className="inline-flex items-center justify-center w-8 h-8 rounded-md text-ink-muted hover:text-ink-primary hover:bg-surface-subtle transition-colors duration-150 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-focus-ring"
        >
          {visible ? <EyeOffIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
        </button>
      }
    />
  );
}
