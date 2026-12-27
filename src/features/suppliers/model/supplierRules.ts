import type { Supplier, SupplierStatus } from '../../../types/api';

export type SupplierActionType = 'approve' | 'reactivate' | 'reject' | 'suspend';

export interface SupplierActionSpec {
  action: SupplierActionType;
  label: string;
  variant: 'accent' | 'primary' | 'secondary' | 'danger';
  disabled: boolean;
  disabledReason?: string;
}

export const SUPPLIER_STATUS_ORDER: readonly SupplierStatus[] = [
  'PENDING',
  'ACTIVE',
  'SUSPENDED',
  'REJECTED',
];

/** Reads the ?status= query value; anything unknown opens the pending tab. */
export function parseSupplierStatus(value: string | null): SupplierStatus {
  return SUPPLIER_STATUS_ORDER.find((status) => status === value) ?? 'PENDING';
}

export const SUPPLIER_STATUS_LABELS: Record<SupplierStatus, string> = {
  PENDING: 'قيد المراجعة',
  ACTIVE: 'نشط',
  SUSPENDED: 'موقوف',
  REJECTED: 'مرفوض',
};

export const SUPPLIER_EMPTY_COPY: Record<
  SupplierStatus,
  { title: string; description: string }
> = {
  PENDING: {
    title: 'لا توجد طلبات موردين قيد المراجعة',
    description: 'ستظهر طلبات التسجيل الجديدة هنا بمجرد إرسالها من الموردين.',
  },
  ACTIVE: {
    title: 'لا يوجد موردون نشطون حاليًا',
    description: 'سيظهر الموردون هنا بعد اعتماد حساباتهم وتفعيلها.',
  },
  SUSPENDED: {
    title: 'لا يوجد موردون موقوفون',
    description: 'لا توجد حسابات موردين موقوفة في الوقت الحالي.',
  },
  REJECTED: {
    title: 'لا توجد طلبات موردين مرفوضة',
    description: 'ستظهر الطلبات المرفوضة هنا عند رفض أي طلب تسجيل.',
  },
};

export const EMAIL_UNVERIFIED_APPROVE_REASON =
  'لا يمكن الاعتماد قبل توثيق البريد الإلكتروني';

/**
 * Returns the exact allowed actions for a supplier row per specification:
 * - PENDING: Approve (if emailVerified), Reject
 * - ACTIVE: Suspend
 * - SUSPENDED: Reactivate (Approve endpoint, requires emailVerified)
 * - REJECTED: Approve (requires emailVerified)
 */
export function getSupplierActions(
  supplier: Pick<Supplier, 'status' | 'emailVerified'>,
): SupplierActionSpec[] {
  const needsEmailVerification = !supplier.emailVerified;
  const verificationReason = needsEmailVerification
    ? EMAIL_UNVERIFIED_APPROVE_REASON
    : undefined;

  switch (supplier.status) {
    case 'PENDING':
      return [
        {
          action: 'approve',
          label: 'اعتماد',
          variant: 'accent',
          disabled: needsEmailVerification,
          disabledReason: verificationReason,
        },
        {
          action: 'reject',
          label: 'رفض',
          variant: 'secondary',
          disabled: false,
        },
      ];
    case 'ACTIVE':
      return [
        {
          action: 'suspend',
          label: 'إيقاف',
          variant: 'danger',
          disabled: false,
        },
      ];
    case 'SUSPENDED':
      return [
        {
          action: 'reactivate',
          label: 'إعادة تفعيل',
          variant: 'primary',
          disabled: needsEmailVerification,
          disabledReason: verificationReason,
        },
      ];
    case 'REJECTED':
      return [
        {
          action: 'approve',
          label: 'اعتماد',
          variant: 'primary',
          disabled: needsEmailVerification,
          disabledReason: verificationReason,
        },
      ];
  }
}
