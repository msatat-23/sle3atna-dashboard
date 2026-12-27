import { useState } from 'react';
import { EyeIcon, EyeOffIcon } from '../icons/icons';
import { Input, type InputProps } from '../Input/Input';
import styles from './PasswordInput.module.css';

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
          className={styles.toggle}
        >
          {visible ? <EyeOffIcon className={styles.icon} /> : <EyeIcon className={styles.icon} />}
        </button>
      }
    />
  );
}
