import { AccountConfirmDialog } from '../../../components/shared';
import type { ConfirmDialogVariant } from '../../../components/ui';
import type { Admin } from '../../../types/api';
import type { AdminActionType } from '../model/adminRules';

export interface AdminConfirmDialogProps {
  open: boolean;
  admin: Admin | null;
  action: AdminActionType | null;
  loading?: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const DIALOG_COPY: Record<
  AdminActionType,
  {
    title: string;
    description: string;
    confirmLabel: string;
    variant: ConfirmDialogVariant;
  }
> = {
  suspend: {
    title: 'إيقاف حساب المشرف',
    description: 'سيتم إيقاف حساب المشرف وإنهاء جميع جلساته النشطة فورًا.',
    confirmLabel: 'إيقاف الحساب',
    variant: 'danger',
  },
  activate: {
    title: 'تفعيل حساب المشرف',
    description: 'سيتم إعادة تفعيل حساب المشرف ليتمكن من تسجيل الدخول إلى لوحة التحكم.',
    confirmLabel: 'تفعيل الحساب',
    variant: 'primary',
  },
};

export function AdminConfirmDialog({
  open,
  admin,
  action,
  loading = false,
  onClose,
  onConfirm,
}: AdminConfirmDialogProps) {
  const copy = action ? DIALOG_COPY[action] : DIALOG_COPY.suspend;

  return (
    <AccountConfirmDialog
      open={open && admin !== null && action !== null}
      onClose={onClose}
      onConfirm={onConfirm}
      title={copy.title}
      description={copy.description}
      confirmLabel={copy.confirmLabel}
      variant={copy.variant}
      loading={loading}
      accountName={admin?.name}
      accountEmail={admin?.email}
    />
  );
}
