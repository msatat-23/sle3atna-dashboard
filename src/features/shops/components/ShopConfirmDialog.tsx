import { AccountConfirmDialog } from '../../../components/shared';
import type { ConfirmDialogVariant } from '../../../components/ui';
import type { Shop } from '../../../types/api';
import type { ShopActionType } from '../model/shopRules';

export interface ShopConfirmDialogProps {
  open: boolean;
  shop: Shop | null;
  action: ShopActionType | null;
  loading?: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const DIALOG_COPY: Record<
  ShopActionType,
  {
    title: string;
    description: string;
    confirmLabel: string;
    variant: ConfirmDialogVariant;
  }
> = {
  suspend: {
    title: 'إيقاف المتجر',
    description: 'سيتم إيقاف حساب المتجر وإنهاء جميع جلساته النشطة فورًا.',
    confirmLabel: 'إيقاف الحساب',
    variant: 'danger',
  },
  activate: {
    title: 'تفعيل المتجر',
    description: 'سيتم إعادة تفعيل حساب المتجر ليتمكن من تسجيل الدخول وتقديم الطلبات.',
    confirmLabel: 'تفعيل الحساب',
    variant: 'primary',
  },
};

export function ShopConfirmDialog({
  open,
  shop,
  action,
  loading = false,
  onClose,
  onConfirm,
}: ShopConfirmDialogProps) {
  const copy = action ? DIALOG_COPY[action] : DIALOG_COPY.suspend;

  return (
    <AccountConfirmDialog
      open={open && shop !== null && action !== null}
      onClose={onClose}
      onConfirm={onConfirm}
      title={copy.title}
      description={copy.description}
      confirmLabel={copy.confirmLabel}
      variant={copy.variant}
      loading={loading}
      accountName={shop?.shopName}
      accountEmail={shop?.email}
    />
  );
}
