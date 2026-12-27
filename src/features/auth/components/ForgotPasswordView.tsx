import { useId } from 'react';
import { Link } from 'react-router';
import { Button, Input } from '../../../components/ui';
import { cn } from '../../../lib/cn';
import { AuthBanner } from './AuthBanner';
import {
  FORGOT_PASSWORD_SUCCESS_MESSAGE,
  OTP_RESEND_COOLDOWN_SECONDS,
  getForgotPasswordBanner,
  type ForgotPasswordViewState,
} from '../model/authRules';
import styles from './auth.module.css';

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
      <div className={styles.screen}>
        <div className={styles.heading}>
          <h1 className={cn(styles.title, 'type-heading-lg')}>تم استلام الطلب</h1>
          <p className={cn(styles.description, 'type-body-sm')}>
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

        <p className={cn(styles.note, 'type-label-sm')}>
          يمكن طلب رمز جديد مرة واحدة كل {OTP_RESEND_COOLDOWN_SECONDS} ثانية.
        </p>

        <div className={styles.successActions}>
          <Link
            to="/reset-password"
            state={{ email }}
            className={cn(styles.primaryLink, 'type-body-sm')}
          >
            إدخال رمز إعادة التعيين
          </Link>

          <Link
            to="/login"
            className={cn(styles.accentLink, styles.centered, 'type-label-sm')}
          >
            العودة لتسجيل الدخول
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.screen}>
      <div className={styles.heading}>
        <h1 className={cn(styles.title, 'type-heading-lg')}>استعادة كلمة المرور</h1>
        <p className={cn(styles.description, 'type-body-sm')}>
          أدخل بريدك الإلكتروني وسنرسل رمز تحقق مكوّنًا من 6 أرقام.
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

        <div className={styles.formFooter}>
          <Link
            to="/login"
            className={cn(styles.accentLink, 'type-label-sm')}
          >
            العودة لتسجيل الدخول
          </Link>
        </div>
      </form>
    </div>
  );
}
