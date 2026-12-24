import { useId } from 'react';
import { Link } from 'react-router';
import {
  Button,
  Input,
  OtpInput,
  PasswordInput,
  cn,
} from '../../components/ui';
import { AuthBanner } from './AuthBanner';
import {
  RESET_OTP_LENGTH,
  RESET_PASSWORD_MAX_LENGTH,
  RESET_PASSWORD_MIN_LENGTH,
  RESET_PASSWORD_SUCCESS_MESSAGE,
  getResetPasswordBanner,
  type ResetPasswordFieldErrors,
  type ResetPasswordViewState,
} from './authRules';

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
  const isSuccess = viewState === 'success';
  const banner = getResetPasswordBanner(viewState);

  if (isSuccess) {
    return (
      <div className="space-y-5">
        <div className="space-y-1.5">
          <h1 className="type-heading-lg text-ink-primary">
            تم تغيير كلمة المرور
          </h1>
          <p className="type-body-sm text-ink-secondary">
            يمكنك الآن الدخول إلى لوحة التحكم بكلمة المرور الجديدة.
          </p>
        </div>

        <AuthBanner
          message={{
            variant: 'success',
            title: 'تمت العملية بنجاح',
            description: RESET_PASSWORD_SUCCESS_MESSAGE,
          }}
        />

        <Link
          to="/login"
          className={cn(
            'inline-flex items-center justify-center w-full min-h-10 px-4 rounded-lg type-body-sm',
            'bg-action-primary text-ink-inverse border border-transparent hover:bg-action-primary-hover active:bg-action-primary-pressed',
            'transition-[background-color,color,border-color,transform] duration-150 active:scale-[0.98]',
            'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring',
          )}
        >
          الانتقال لتسجيل الدخول
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <h1 className="type-heading-lg text-ink-primary">
          تعيين كلمة مرور جديدة
        </h1>
        <p className="type-body-sm text-ink-secondary">
          أدخل بريدك الإلكتروني ورمز التحقق المكوّن من {RESET_OTP_LENGTH} أرقام وكلمة المرور الجديدة.
        </p>
      </div>

      {banner && <AuthBanner message={banner} />}

      <form
        id={formId}
        noValidate
        className="space-y-4"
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
          maxLength={RESET_PASSWORD_MAX_LENGTH}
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

        <div className="flex items-center justify-between gap-4 pt-1 type-label-sm">
          <Link
            to="/forgot-password"
            className="text-action-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring rounded-sm"
          >
            إعادة طلب الرمز
          </Link>
          <Link
            to="/login"
            className="text-ink-secondary hover:text-ink-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring rounded-sm"
          >
            العودة لتسجيل الدخول
          </Link>
        </div>
      </form>
    </div>
  );
}
