import type { ReactNode } from 'react';
import { Button, type ButtonVariant } from './Button';
import { Dialog } from './Dialog';
import { AlertTriangleIcon } from './icons';
import { cn } from './utils';

export type ConfirmDialogVariant = 'danger' | 'warning' | 'primary';

export interface ConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  variant?: ConfirmDialogVariant;
  loading?: boolean;
  children?: ReactNode;
}

const confirmButtonVariant: Record<ConfirmDialogVariant, ButtonVariant> = {
  danger: 'danger',
  warning: 'primary',
  primary: 'primary',
};

const iconToneClasses: Record<ConfirmDialogVariant, string> = {
  danger: 'bg-status-danger-bg border-status-danger-border text-status-danger-text',
  warning: 'bg-status-warning-bg border-status-warning-border text-status-warning-text',
  primary: 'bg-status-info-bg border-status-info-border text-status-info-text',
};

export function ConfirmDialog({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = 'تأكيد',
  cancelLabel = 'إلغاء',
  variant = 'danger',
  loading = false,
  children,
}: ConfirmDialogProps) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={title}
      size="sm"
      closeDisabled={loading}
      footer={
        <>
          <Button variant="secondary" disabled={loading} onClick={onClose}>
            {cancelLabel}
          </Button>
          <Button
            variant={confirmButtonVariant[variant]}
            loading={loading}
            onClick={onConfirm}
          >
            {confirmLabel}
          </Button>
        </>
      }
    >
      <div className="flex items-start gap-4">
        <div
          className={cn(
            'w-10 h-10 rounded-lg border flex items-center justify-center shrink-0',
            iconToneClasses[variant],
          )}
        >
          <AlertTriangleIcon className="w-5 h-5" />
        </div>
        <div className="space-y-3 min-w-0">
          <p className="type-body-md text-ink-secondary">{description}</p>
          {children}
        </div>
      </div>
    </Dialog>
  );
}
