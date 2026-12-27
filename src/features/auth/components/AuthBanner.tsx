import { AlertCircleIcon, AlertTriangleIcon, CheckIcon, InfoIcon } from '../../../components/ui';
import { cn } from '../../../lib/cn';
import type { AuthBannerMessage, AuthBannerVariant } from '../model/authRules';
import styles from './AuthBanner.module.css';

export interface AuthBannerProps {
  message: AuthBannerMessage;
  className?: string;
}

function renderIcon(variant: AuthBannerVariant) {
  switch (variant) {
    case 'error':
      return <AlertCircleIcon className={styles.glyph} />;
    case 'warning':
      return <AlertTriangleIcon className={styles.glyph} />;
    case 'success':
      return <CheckIcon className={styles.glyph} />;
    case 'info':
      return <InfoIcon className={styles.glyph} />;
  }
}

export function AuthBanner({ message, className }: AuthBannerProps) {
  const role =
    message.variant === 'error' || message.variant === 'warning'
      ? 'alert'
      : 'status';

  return (
    <div
      role={role}
      className={cn(
        styles.banner,
        'panel-reveal',
        styles[message.variant],
        className,
      )}
    >
      <span className={styles.icon}>
        {renderIcon(message.variant)}
      </span>
      <div className={styles.text}>
        <p className={cn(styles.title, 'type-body-sm')}>{message.title}</p>
        <p className={cn(styles.description, 'type-label-sm')}>{message.description}</p>
      </div>
    </div>
  );
}
