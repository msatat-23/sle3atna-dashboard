import {
  AlertCircleIcon,
  AlertTriangleIcon,
  CheckIcon,
  InfoIcon,
  cn,
} from '../../components/ui';
import type { AuthBannerMessage, AuthBannerVariant } from './authRules';

export interface AuthBannerProps {
  message: AuthBannerMessage;
  className?: string;
}

const variantClasses: Record<
  AuthBannerVariant,
  { box: string; icon: string }
> = {
  error: {
    box: 'bg-status-danger-bg border-status-danger-border',
    icon: 'text-status-danger-text',
  },
  warning: {
    box: 'bg-status-warning-bg border-status-warning-border',
    icon: 'text-status-warning-text',
  },
  success: {
    box: 'bg-status-success-bg border-status-success-border',
    icon: 'text-status-success-text',
  },
  info: {
    box: 'bg-status-info-bg border-status-info-border',
    icon: 'text-status-info-text',
  },
};

function renderIcon(variant: AuthBannerVariant) {
  switch (variant) {
    case 'error':
      return <AlertCircleIcon className="w-5 h-5" />;
    case 'warning':
      return <AlertTriangleIcon className="w-5 h-5" />;
    case 'success':
      return <CheckIcon className="w-5 h-5" />;
    case 'info':
      return <InfoIcon className="w-5 h-5" />;
  }
}

export function AuthBanner({ message, className }: AuthBannerProps) {
  const styles = variantClasses[message.variant];
  const role =
    message.variant === 'error' || message.variant === 'warning'
      ? 'alert'
      : 'status';

  return (
    <div
      role={role}
      className={cn(
        'panel-reveal flex items-start gap-3 rounded-lg border px-3.5 py-3 text-start',
        styles.box,
        className,
      )}
    >
      <span className={cn('shrink-0 mt-0.5', styles.icon)}>
        {renderIcon(message.variant)}
      </span>
      <div className="space-y-0.5 min-w-0">
        <p className="type-body-sm text-ink-primary">{message.title}</p>
        <p className="type-label-sm text-ink-secondary">{message.description}</p>
      </div>
    </div>
  );
}
