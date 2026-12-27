import { AccountConfirmDialog } from '../../../components/shared';
import type { ConfirmDialogVariant } from '../../../components/ui';
import type { Supplier } from '../../../types/api';
import type { SupplierActionType } from '../model/supplierRules';

export interface SupplierConfirmDialogProps {
  open: boolean;
  supplier: Supplier | null;
  action: SupplierActionType | null;
  loading?: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const DIALOG_COPY: Record<
  SupplierActionType,
  {
    title: string;
    description: string;
    confirmLabel: string;
    variant: ConfirmDialogVariant;
  }
> = {
  approve: {
    title: 'اعتماد المورد',
    description: 'سيصبح حساب المورد نشطًا ويمكنه استقبال الطلبات من المتاجر.',
    confirmLabel: 'اعتماد',
    variant: 'primary',
  },
  reactivate: {
    title: 'إعادة تفعيل المورد',
    description: 'سيتم إعادة تفعيل حساب المورد ليتمكن من تسجيل الدخول واستقبال الطلبات.',
    confirmLabel: 'إعادة تفعيل',
    variant: 'primary',
  },
  reject: {
    title: 'رفض طلب المورد',
    description:
      'سيتم رفض طلب تسجيل المورد. يمكنك اعتماده لاحقًا إذا كان بريده الإلكتروني موثّقًا.',
    confirmLabel: 'رفض الطلب',
    variant: 'danger',
  },
  suspend: {
    title: 'إيقاف المورد',
    description: 'سيتم إيقاف حساب المورد وإنهاء جميع جلساته النشطة فورًا.',
    confirmLabel: 'إيقاف الحساب',
    variant: 'danger',
  },
};

export function SupplierConfirmDialog({
  open,
  supplier,
  action,
  loading = false,
  onClose,
  onConfirm,
}: SupplierConfirmDialogProps) {
  const copy = action ? DIALOG_COPY[action] : DIALOG_COPY.suspend;

  return (
    <AccountConfirmDialog
      open={open && supplier !== null && action !== null}
      onClose={onClose}
      onConfirm={onConfirm}
      title={copy.title}
      description={copy.description}
      confirmLabel={copy.confirmLabel}
      variant={copy.variant}
      loading={loading}
      accountName={supplier?.companyName}
      accountEmail={supplier?.email}
    />
  );
}
