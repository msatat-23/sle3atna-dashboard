import { ConfirmDialog, type ConfirmDialogVariant } from '../ui';
import { LtrMonoText } from './cells';
import { cn } from '../../lib/cn';
import styles from './AccountConfirmDialog.module.css';

export interface AccountConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel: string;
  cancelLabel?: string;
  variant?: ConfirmDialogVariant;
  loading?: boolean;
  accountName?: string;
  accountEmail?: string;
  onClose: () => void;
  onConfirm: () => void;
}

/**
 * Shared confirmation dialog for account actions (Suppliers, Shops, Admins)
 * displaying the target account summary with RTL-safe email alignment.
 */
export function AccountConfirmDialog({
  open,
  title,
  description,
  confirmLabel,
  cancelLabel = 'إلغاء',
  variant = 'danger',
  loading = false,
  accountName,
  accountEmail,
  onClose,
  onConfirm,
}: AccountConfirmDialogProps) {
  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      onConfirm={onConfirm}
      title={title}
      description={description}
      confirmLabel={confirmLabel}
      cancelLabel={cancelLabel}
      variant={variant}
      loading={loading}
    >
      {accountName && (
        <div className={styles.account}>
          <p className={cn(styles.name, 'type-body-sm')}>{accountName}</p>
          {accountEmail && (
            <p>
              <LtrMonoText className={styles.email}>{accountEmail}</LtrMonoText>
            </p>
          )}
        </div>
      )}
    </ConfirmDialog>
  );
}
