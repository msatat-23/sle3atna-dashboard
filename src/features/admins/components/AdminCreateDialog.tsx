import { useId } from 'react';
import { Button, Dialog, Input, PasswordInput } from '../../../components/ui';
import {
  ADMIN_NAME_MAX_LENGTH,
  ADMIN_PASSWORD_MAX_LENGTH,
  ADMIN_PASSWORD_MIN_LENGTH,
  type AdminFieldErrors,
} from '../model/adminRules';
import styles from './AdminCreateDialog.module.css';

export interface AdminFormValues {
  name: string;
  email: string;
  password: string;
}

export interface AdminCreateDialogProps {
  open: boolean;
  values: AdminFormValues;
  errors?: AdminFieldErrors;
  loading?: boolean;
  onChange: (field: keyof AdminFormValues, value: string) => void;
  onClose: () => void;
  onSubmit: () => void;
}

/**
 * Create-admin dialog matching the API specification verbatim:
 * name (max 100), email, password (8 to 72 chars with show/hide).
 * No role selector — every created account receives role ADMIN and status ACTIVE.
 */
export function AdminCreateDialog({
  open,
  values,
  errors,
  loading = false,
  onChange,
  onClose,
  onSubmit,
}: AdminCreateDialogProps) {
  const formId = useId();

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title="إضافة مشرف جديد"
      description="يُنشأ الحساب الجديد بدور مشرف وحالة نشطة تلقائيًا."
      size="sm"
      closeDisabled={loading}
      footer={
        <>
          <Button variant="secondary" disabled={loading} onClick={onClose}>
            إلغاء
          </Button>
          <Button
            type="submit"
            form={formId}
            variant="primary"
            loading={loading}
          >
            إضافة المشرف
          </Button>
        </>
      }
    >
      <form
        id={formId}
        noValidate
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
      >
        <Input
          label="الاسم"
          placeholder="مثال: سارة علي"
          value={values.name}
          maxLength={ADMIN_NAME_MAX_LENGTH}
          autoComplete="name"
          required
          disabled={loading}
          error={errors?.name}
          hint={`${values.name.length} / ${ADMIN_NAME_MAX_LENGTH} حرف.`}
          onChange={(event) => onChange('name', event.target.value)}
        />

        <Input
          label="البريد الإلكتروني"
          type="email"
          dir="ltr"
          placeholder="sara@example.com"
          value={values.email}
          autoComplete="email"
          required
          disabled={loading}
          error={errors?.email}
          onChange={(event) => onChange('email', event.target.value)}
        />

        <PasswordInput
          label="كلمة المرور"
          placeholder="••••••••"
          value={values.password}
          autoComplete="new-password"
          required
          disabled={loading}
          error={errors?.password}
          hint={`من ${ADMIN_PASSWORD_MIN_LENGTH} إلى ${ADMIN_PASSWORD_MAX_LENGTH} حرفًا (${values.password.length} / ${ADMIN_PASSWORD_MAX_LENGTH}).`}
          onChange={(event) => onChange('password', event.target.value)}
        />
      </form>
    </Dialog>
  );
}
