import { ConfirmDialog, type ConfirmDialogVariant } from '../ui';
import { LtrMonoText } from './cells';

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
        <div className="bg-surface-subtle border border-border-default rounded-lg px-3.5 py-2.5 space-y-0.5 text-start">
          <p className="type-body-sm text-ink-primary">{accountName}</p>
          {accountEmail && (
            <p>
              <LtrMonoText className="text-ink-secondary">{accountEmail}</LtrMonoText>
            </p>
          )}
        </div>
      )}
    </ConfirmDialog>
  );
}
