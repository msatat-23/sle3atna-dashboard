import { useId } from 'react';
import { Link } from 'react-router';
import { Button, Input, cn } from '../../components/ui';
import { AuthBanner } from './AuthBanner';
import {
  FORGOT_PASSWORD_SUCCESS_MESSAGE,
  OTP_RESEND_COOLDOWN_SECONDS,
  getForgotPasswordBanner,
  type ForgotPasswordViewState,
} from './authRules';

export interface ForgotPasswordViewProps {
  viewState: ForgotPasswordViewState;
  email: string;
  emailError?: string;
  onEmailChange: (value: string) => void;
  onSubmit: () => void;
}

/**
 * Pure presentational Forgot Password screen inside AuthLayout.
 * Success message is intentionally neutral and never reveals whether the email exists.
 */
export function ForgotPasswordView({
  viewState,
  email,
  emailError,
  onEmailChange,
  onSubmit,
}: ForgotPasswordViewProps) {
  const formId = useId();
  const isSubmitting = viewState === 'submitting';
  const isSuccess = viewState === 'success';
  const banner = getForgotPasswordBanner(viewState);

  if (isSuccess) {
    return (
      <div className="space-y-5">
        <div className="space-y-1.5">
          <h1 className="type-heading-lg text-ink-primary">تم استلام الطلب</h1>
          <p className="type-body-sm text-ink-secondary">
            تحقق من بريدك الإلكتروني لمتابعة إعادة تعيين كلمة المرور.
          </p>
        </div>

        <AuthBanner
          message={{
            variant: 'success',
            title: 'تفقد بريدك الإلكتروني',
            description: FORGOT_PASSWORD_SUCCESS_MESSAGE,
          }}
        />

        <p className="type-label-sm text-ink-muted">
          يمكن طلب رمز جديد مرة واحدة كل {OTP_RESEND_COOLDOWN_SECONDS} ثانية.
        </p>

        <div className="flex flex-col gap-3 pt-1">
          <Link
            to="/reset-password"
            className={cn(
              'inline-flex items-center justify-center w-full min-h-10 px-4 rounded-lg type-body-sm',
              'bg-action-primary text-ink-inverse border border-transparent hover:bg-action-primary-hover active:bg-action-primary-pressed',
              'transition-[background-color,color,border-color,transform] duration-150 active:scale-[0.98]',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring',
            )}
          >
            إدخال رمز إعادة التعيين
          </Link>

          <Link
            to="/login"
            className="text-center type-label-sm text-action-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring rounded-sm"
          >
            العودة لتسجيل الدخول
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="space-y-1.5">
        <h1 className="type-heading-lg text-ink-primary">استعادة كلمة المرور</h1>
        <p className="type-body-sm text-ink-secondary">
          أدخل بريدك الإلكتروني وسنرسل رمز تحقق مكوّنًا من 6 أرقام.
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
          value={email}
          error={emailError}
          onChange={(event) => onEmailChange(event.target.value)}
        />

        <Button
          type="submit"
          variant="primary"
          fullWidth
          loading={isSubmitting}
        >
          إرسال رمز التحقق
        </Button>

        <div className="text-center pt-1">
          <Link
            to="/login"
            className="type-label-sm text-action-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring rounded-sm"
          >
            العودة لتسجيل الدخول
          </Link>
        </div>
      </form>
    </div>
  );
}
