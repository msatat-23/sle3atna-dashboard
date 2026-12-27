import { useId } from 'react';
import { Link } from 'react-router';
import { Button, Input, PasswordInput } from '../../../components/ui';
import { AuthBanner } from './AuthBanner';
import {
  getLoginBanner,
  type LoginFieldErrors,
  type LoginViewState,
} from '../model/authRules';
import styles from './auth.module.css';
import { cn } from '../../../lib/cn';

export interface LoginValues {
  email: string;
  password: string;
}

export interface LoginViewProps {
  viewState: LoginViewState;
  values: LoginValues;
  errors?: LoginFieldErrors;
  onChange: (field: keyof LoginValues, value: string) => void;
  onSubmit: () => void;
}

/**
 * Pure presentational Login screen designed to sit inside AuthLayout.
 * Strictly follows specification: email, password (show/hide), forgot password link.
 * No sign up, no social login, no "remember me".
 */
export function LoginView({
  viewState,
  values,
  errors,
  onChange,
  onSubmit,
}: LoginViewProps) {
  const formId = useId();
  const isSubmitting = viewState === 'submitting';
  const banner = getLoginBanner(viewState);

  return (
    <div className={styles.screen}>
      <div className={styles.heading}>
        <h1 className={cn(styles.title, 'type-heading-lg')}>تسجيل الدخول</h1>
        <p className={cn(styles.description, 'type-body-sm')}>
          أدخل بيانات حسابك للوصول إلى لوحة إدارة سلعتنا.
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

        <div className={styles.passwordGroup}>
          <PasswordInput
            label="كلمة المرور"
            placeholder="••••••••"
            autoComplete="current-password"
            required
            disabled={isSubmitting}
            value={values.password}
            error={errors?.password}
            onChange={(event) => onChange('password', event.target.value)}
          />

          <div className={styles.forgotRow}>
            <Link
              to="/forgot-password"
              className={cn(styles.accentLink, 'type-label-sm')}
            >
              نسيت كلمة المرور؟
            </Link>
          </div>
        </div>

        <Button
          type="submit"
          variant="primary"
          fullWidth
          loading={isSubmitting}
        >
          تسجيل الدخول
        </Button>
      </form>
    </div>
  );
}
