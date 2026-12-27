import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import {
  AlertCircleIcon,
  AlertTriangleIcon,
  CheckIcon,
  CloseIcon,
  InfoIcon,
} from '../icons/icons';
import { getToastHost } from './toastHost';
import { cn } from '../../../lib/cn';
import styles from './Toast.module.css';

export type ToastVariant = 'success' | 'error' | 'warning' | 'info';

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant: ToastVariant;
  durationMs?: number;
}

export interface ToastInput {
  title: string;
  description?: string;
  variant?: ToastVariant;
  durationMs?: number;
}

interface ToastContextValue {
  push: (toast: ToastInput) => string;
  dismiss: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const toastVariantStyles: Record<
  ToastVariant,
  { container: string; icon: string; Icon: typeof CheckIcon }
> = {
  success: {
    container: styles.success,
    icon: styles.successIcon,
    Icon: CheckIcon,
  },
  error: {
    container: styles.error,
    icon: styles.errorIcon,
    Icon: AlertCircleIcon,
  },
  warning: {
    container: styles.warning,
    icon: styles.warningIcon,
    Icon: AlertTriangleIcon,
  },
  info: {
    container: styles.info,
    icon: styles.infoIcon,
    Icon: InfoIcon,
  },
};

function ToastCard({
  toast,
  onDismiss,
}: {
  toast: ToastItem;
  onDismiss: (id: string) => void;
}) {
  const style = toastVariantStyles[toast.variant];
  const Icon = style.Icon;
  const isError = toast.variant === 'error';

  return (
    <div
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
      className={cn(styles.card, style.container)}
    >
      <span className={cn(styles.iconBox, style.icon)}>
        <Icon className={styles.icon} />
      </span>
      <div className={styles.text}>
        <p className={cn('type-body-sm', styles.title)}>{toast.title}</p>
        {toast.description && (
          <p className={cn('type-label-sm', styles.description)}>{toast.description}</p>
        )}
      </div>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        aria-label="إغلاق الإشعار"
        className={styles.close}
      >
        <CloseIcon className={styles.closeIcon} />
      </button>
    </div>
  );
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const timersRef = useRef<Map<string, number>>(new Map());
  const counterRef = useRef(0);

  const dismiss = useCallback((id: string) => {
    const timer = timersRef.current.get(id);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      timersRef.current.delete(id);
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const push = useCallback(
    ({ title, description, variant = 'info', durationMs = 4000 }: ToastInput) => {
      counterRef.current += 1;
      const id = `toast-${counterRef.current}`;
      setToasts((prev) => [...prev, { id, title, description, variant, durationMs }]);

      if (durationMs > 0) {
        const timer = window.setTimeout(() => {
          dismiss(id);
        }, durationMs);
        timersRef.current.set(id, timer);
      }

      return id;
    },
    [dismiss],
  );

  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer));
      timers.clear();
    };
  }, []);

  return (
    <ToastContext.Provider value={{ push, dismiss }}>
      {children}
      {createPortal(
        toasts.map((toast) => (
          <div key={toast.id} className={styles.item}>
            <ToastCard toast={toast} onDismiss={dismiss} />
          </div>
        )),
        getToastHost(),
      )}
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
