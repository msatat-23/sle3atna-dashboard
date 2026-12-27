import { z } from 'zod';
import type { ButtonVariant, StatusKind } from '../../../components/ui';
import type { Admin, AdminRole } from '../../../types/api';

export type AdminActionType = 'suspend' | 'activate';

export interface AdminActionSpec {
  readonly action: AdminActionType;
  readonly label: string;
  readonly variant: ButtonVariant;
}

export interface AdminFieldErrors {
  readonly name?: string;
  readonly email?: string;
  readonly password?: string;
}

export const ADMIN_NAME_MAX_LENGTH = 100;
export const ADMIN_PASSWORD_MIN_LENGTH = 8;
export const ADMIN_PASSWORD_MAX_LENGTH = 72;

const PASSWORD_LENGTH_ERROR = `يجب أن تتراوح كلمة المرور بين ${ADMIN_PASSWORD_MIN_LENGTH} و${ADMIN_PASSWORD_MAX_LENGTH} حرفًا.`;

export const ADMIN_EMAIL_EXISTS_ERROR = 'البريد الإلكتروني مسجّل مسبقًا.';

export const createAdminSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, `يجب إدخال اسم المشرف (من 1 إلى ${ADMIN_NAME_MAX_LENGTH} حرف).`)
    .max(ADMIN_NAME_MAX_LENGTH, `يجب إدخال اسم المشرف (من 1 إلى ${ADMIN_NAME_MAX_LENGTH} حرف).`),
  email: z.string().trim().pipe(z.email('يرجى إدخال بريد إلكتروني صالح.')),
  password: z
    .string()
    .min(ADMIN_PASSWORD_MIN_LENGTH, PASSWORD_LENGTH_ERROR)
    .max(ADMIN_PASSWORD_MAX_LENGTH, PASSWORD_LENGTH_ERROR),
});

export const ADMIN_EMPTY_COPY = {
  title: 'لا يوجد مشرفون حاليًا',
  description: 'يمكنك إضافة حساب مشرف جديد لبدء إدارة لوحة التحكم.',
} as const;

export function getAdminRoleBadgeStatus(role: AdminRole): StatusKind {
  return role === 'SUPERADMIN' ? 'INFO' : 'INACTIVE';
}

/**
 * Returns the allowed lifecycle action for an admin row according to the spec:
 * - SUPERADMIN rows can never be suspended or activated (hidden).
 * - ACTIVE ADMIN can be suspended.
 * - SUSPENDED ADMIN can be activated.
 * - PENDING ADMIN has no suspend/activate action in the specification.
 */
export function getAdminAction(admin: Pick<Admin, 'role' | 'status'>): AdminActionSpec | null {
  if (admin.role === 'SUPERADMIN') {
    return null;
  }

  if (admin.status === 'ACTIVE') {
    return {
      action: 'suspend',
      label: 'إيقاف',
      variant: 'danger',
    };
  }

  if (admin.status === 'SUSPENDED') {
    return {
      action: 'activate',
      label: 'تفعيل',
      variant: 'primary',
    };
  }

  return null;
}
