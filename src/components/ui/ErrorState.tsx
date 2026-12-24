import { Button } from './Button';
import { AlertCircleIcon, RefreshIcon } from './icons';
import { cn } from './utils';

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
      className={cn(
        'flex flex-col items-center justify-center text-center py-12 px-6 bg-status-danger-bg border border-status-danger-border rounded-lg',
        className,
      )}
    >
      <div className="w-12 h-12 rounded-lg bg-surface border border-status-danger-border flex items-center justify-center text-status-danger-text mb-4">
        <AlertCircleIcon className="w-6 h-6" />
      </div>
      <h3 className="type-heading-md text-ink-primary">{title}</h3>
      {description && (
        <p className="mt-1.5 type-body-md text-ink-secondary max-w-md">{description}</p>
      )}
      {onRetry && (
        <div className="mt-5">
          <Button
            variant="secondary"
            loading={retrying}
            startIcon={<RefreshIcon className="w-4 h-4" />}
            onClick={onRetry}
          >
            {retryLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
