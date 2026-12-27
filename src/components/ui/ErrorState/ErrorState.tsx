import { Button } from '../Button/Button';
import { AlertCircleIcon, RefreshIcon } from '../icons/icons';
import { cn } from '../../../lib/cn';
import styles from './ErrorState.module.css';

export interface ErrorStateProps {
  title?: string;
  description?: string;
  retryLabel?: string;
  onRetry?: () => void;
  retrying?: boolean;
  className?: string;
}

export function ErrorState({
  title = 'تعذّر تحميل البيانات',
  description = 'حدث خطأ أثناء الاتصال بالخادم. يرجى المحاولة مرة أخرى.',
  retryLabel = 'إعادة المحاولة',
  onRetry,
  retrying = false,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={cn(styles.root, className)}
    >
      <div className={styles.iconBox}>
        <AlertCircleIcon className={styles.icon} />
      </div>
      <h3 className={cn('type-heading-md', styles.title)}>{title}</h3>
      {description && (
        <p className={cn('type-body-md', styles.description)}>{description}</p>
      )}
      {onRetry && (
        <div className={styles.action}>
          <Button
            variant="secondary"
            loading={retrying}
            startIcon={<RefreshIcon className={styles.retryIcon} />}
            onClick={onRetry}
          >
            {retryLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
