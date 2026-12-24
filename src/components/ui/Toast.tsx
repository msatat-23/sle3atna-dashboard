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
} from './icons';
import { getToastHost } from './toastHost';
import { cn } from './utils';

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
    container: 'bg-surface border-status-success-border text-ink-primary',
    icon: 'text-status-success-text',
    Icon: CheckIcon,
  },
  error: {
    container: 'bg-status-danger-bg border-status-danger-border text-ink-primary',
    icon: 'text-status-danger-text',
    Icon: AlertCircleIcon,
  },
  warning: {
    container: 'bg-status-warning-bg border-status-warning-border text-ink-primary',
    icon: 'text-status-warning-text',
    Icon: AlertTriangleIcon,
  },
  info: {
    container: 'bg-status-info-bg border-status-info-border text-ink-primary',
    icon: 'text-status-info-text',
    Icon: InfoIcon,
  },
};

export function ToastCard({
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
      className={cn(
        'w-full rounded-lg border px-4 py-3 flex items-start gap-3',
        style.container,
      )}
    >
      <span className={cn('mt-0.5 shrink-0 flex items-center', style.icon)}>
        <Icon className="w-5 h-5" />
      </span>
      <div className="min-w-0 flex-1 space-y-0.5">
        <p className="type-body-sm text-ink-primary">{toast.title}</p>
        {toast.description && (
          <p className="type-label-sm text-ink-secondary">{toast.description}</p>
        )}
      </div>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        aria-label="إغلاق الإشعار"
        className="shrink-0 w-7 h-7 rounded-md inline-flex items-center justify-center text-ink-muted hover:text-ink-primary hover:bg-surface-subtle transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-focus-ring"
      >
        <CloseIcon className="w-4 h-4" />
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
          <div key={toast.id} className="pointer-events-auto toast-enter">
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
