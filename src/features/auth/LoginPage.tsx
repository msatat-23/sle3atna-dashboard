import { useState } from 'react';
import { useToast } from '../../components/ui';
import {
  AuthPreviewSwitcher,
  type AuthStateOption,
} from './AuthPreviewSwitcher';
import {
  LOGIN_SAMPLE_FIELD_ERRORS,
  type LoginFieldErrors,
  type LoginViewState,
} from './authRules';
import { LoginView, type LoginValues } from './LoginView';
import {
  SAMPLE_AUTH_EMAIL,
  SAMPLE_INVALID_EMAIL,
  SAMPLE_PREVIEW_PASSWORD,
  SAMPLE_SHORT_PASSWORD,
} from './sample-data';

const LOGIN_STATE_OPTIONS: readonly AuthStateOption<LoginViewState>[] = [
  { id: 'normal', label: 'عادي' },
  { id: 'submitting', label: 'جاري الإرسال' },
  { id: 'field-errors', label: 'أخطاء الحقول' },
  { id: 'wrong-credentials', label: 'بيانات خاطئة (401)' },
  { id: 'account-inactive', label: 'حساب غير نشط (403)' },
  { id: 'rate-limited', label: 'محاولات كثيرة (429)' },
];

/**
 * Design-preview container for the Login screen inside AuthLayout.
 */
export function LoginPage() {
  const toast = useToast();
  const [viewState, setViewState] = useState<LoginViewState>('normal');
  const [values, setValues] = useState<LoginValues>({
    email: SAMPLE_AUTH_EMAIL,
    password: '',
  });
  const [errors, setErrors] = useState<LoginFieldErrors>({});

  const handleStateChange = (next: LoginViewState) => {
    setViewState(next);

    if (next === 'field-errors') {
      setValues({
        email: SAMPLE_INVALID_EMAIL,
        password: SAMPLE_SHORT_PASSWORD,
      });
      setErrors(LOGIN_SAMPLE_FIELD_ERRORS);
      return;
    }

    setErrors({});
    if (next === 'normal') {
      setValues({ email: SAMPLE_AUTH_EMAIL, password: '' });
    } else {
      setValues({
        email: SAMPLE_AUTH_EMAIL,
        password: SAMPLE_PREVIEW_PASSWORD,
      });
    }
  };

  const handleFieldChange = (field: keyof LoginValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (viewState === 'field-errors') {
      setViewState('normal');
    }
  };

  const handleSubmit = () => {
    toast.push({
      variant: 'info',
      title: 'معاينة تسجيل الدخول',
      description: 'لا يوجد اتصال بخادم فعلي في وضع التصميم.',
    });
  };

  return (
    <div>
      <LoginView
        viewState={viewState}
        values={values}
        errors={errors}
        onChange={handleFieldChange}
        onSubmit={handleSubmit}
      />

      <AuthPreviewSwitcher
        options={LOGIN_STATE_OPTIONS}
        value={viewState}
        onChange={handleStateChange}
      />
    </div>
  );
}
