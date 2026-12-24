import { useId } from 'react';
import { Link } from 'react-router';
import { Button, Input, PasswordInput } from '../../components/ui';
import { AuthBanner } from './AuthBanner';
import {
  getLoginBanner,
  type LoginFieldErrors,
  type LoginViewState,
} from './authRules';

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
    <div className="space-y-5">
      <div className="space-y-1.5">
        <h1 className="type-heading-lg text-ink-primary">تسجيل الدخول</h1>
        <p className="type-body-sm text-ink-secondary">
          أدخل بيانات حسابك للوصول إلى لوحة إدارة سلعتنا.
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

        <div className="space-y-2">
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

          <div className="flex justify-end">
            <Link
              to="/forgot-password"
              className="type-label-sm text-action-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring rounded-sm"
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
