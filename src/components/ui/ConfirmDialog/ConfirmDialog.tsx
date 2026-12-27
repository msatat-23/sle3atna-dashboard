import type { ReactNode } from 'react';
import { Button, type ButtonVariant } from '../Button/Button';
import { Dialog } from '../Dialog/Dialog';
import { AlertTriangleIcon } from '../icons/icons';
import { cn } from '../../../lib/cn';
import styles from './ConfirmDialog.module.css';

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
      <div className={styles.layout}>
        <div
          className={cn(styles.iconBox, styles[variant])}
        >
          <AlertTriangleIcon className={styles.icon} />
        </div>
        <div className={styles.content}>
          <p className={cn('type-body-md', styles.description)}>{description}</p>
          {children}
        </div>
      </div>
    </Dialog>
  );
}
