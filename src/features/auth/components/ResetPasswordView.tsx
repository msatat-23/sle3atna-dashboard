import { useId } from 'react';
import { Link } from 'react-router';
import {
  Button,
  Input,
  OtpInput,
  PasswordInput,
} from '../../../components/ui';
import { AuthBanner } from './AuthBanner';
import {
  RESET_OTP_LENGTH,
  RESET_PASSWORD_MAX_LENGTH,
  RESET_PASSWORD_MIN_LENGTH,
  getResetPasswordBanner,
  type ResetPasswordFieldErrors,
  type ResetPasswordViewState,
} from '../model/authRules';
import styles from './auth.module.css';
import { cn } from '../../../lib/cn';

export interface ResetPasswordValues {
  email: string;
  otp: string;
  newPassword: string;
}

export interface ResetPasswordViewProps {
  viewState: ResetPasswordViewState;
  values: ResetPasswordValues;
  errors?: ResetPasswordFieldErrors;
  onChange: (field: keyof ResetPasswordValues, value: string) => void;
  onSubmit: () => void;
}

/**
 * Pure presentational Reset Password screen inside AuthLayout.
 * Fields: email (LTR), 6-digit OtpInput (LTR), new password (8–72 chars with show/hide).
 */
export function ResetPasswordView({
  viewState,
  values,
  errors,
  onChange,
  onSubmit,
}: ResetPasswordViewProps) {
  const formId = useId();
  const isSubmitting = viewState === 'submitting';
  const banner = getResetPasswordBanner(viewState);

  return (
    <div className={styles.screen}>
      <div className={styles.heading}>
        <h1 className={cn(styles.title, 'type-heading-lg')}>
          تعيين كلمة مرور جديدة
        </h1>
        <p className={cn(styles.description, 'type-body-sm')}>
          أدخل بريدك الإلكتروني ورمز التحقق المكوّن من {RESET_OTP_LENGTH} أرقام وكلمة المرور الجديدة.
        </p>
      </div>

      {banner && <AuthBanner message={banner} />}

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
          label="البريد الإلكتروني"
          type="email"
          dir="ltr"
          placeholder="sara@example.com"
          autoComplete="email"
          required
          disabled={isSubmitting}
          value={values.email}
          error={errors?.email}
          onChange={(event) => onChange('email', event.target.value)}
        />

        <OtpInput
          label="رمز التحقق"
          length={RESET_OTP_LENGTH}
          required
          disabled={isSubmitting}
          value={values.otp}
          error={errors?.otp}
          hint="أدخل الرمز المرسل إلى بريدك الإلكتروني (يسمح بـ 5 محاولات)."
          onChange={(value) => onChange('otp', value)}
        />

        <PasswordInput
          label="كلمة المرور الجديدة"
          placeholder="••••••••"
          autoComplete="new-password"
          required
          disabled={isSubmitting}
          value={values.newPassword}
          error={errors?.newPassword}
          hint={`من ${RESET_PASSWORD_MIN_LENGTH} إلى ${RESET_PASSWORD_MAX_LENGTH} حرفًا (${values.newPassword.length} / ${RESET_PASSWORD_MAX_LENGTH}).`}
          onChange={(event) => onChange('newPassword', event.target.value)}
        />

        <Button
          type="submit"
          variant="primary"
          fullWidth
          loading={isSubmitting}
        >
          حفظ كلمة المرور الجديدة
        </Button>

        <div className={cn(styles.formFooterRow, 'type-label-sm')}>
          <Link
            to="/forgot-password"
            className={styles.accentLink}
          >
            إعادة طلب الرمز
          </Link>
          <Link
            to="/login"
            className={styles.mutedLink}
          >
            العودة لتسجيل الدخول
          </Link>
        </div>
      </form>
    </div>
  );
}
