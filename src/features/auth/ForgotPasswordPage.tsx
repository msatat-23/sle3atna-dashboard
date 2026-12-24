import { useState } from 'react';
import {
  AuthPreviewSwitcher,
  type AuthStateOption,
} from './AuthPreviewSwitcher';
import {
  FORGOT_PASSWORD_SAMPLE_EMAIL_ERROR,
  type ForgotPasswordViewState,
} from './authRules';
import { ForgotPasswordView } from './ForgotPasswordView';
import { SAMPLE_AUTH_EMAIL, SAMPLE_INVALID_EMAIL } from './sample-data';

const FORGOT_STATE_OPTIONS: readonly AuthStateOption<ForgotPasswordViewState>[] = [
  { id: 'normal', label: 'عادي' },
  { id: 'submitting', label: 'جاري الإرسال' },
  { id: 'field-error', label: 'خطأ الحقل' },
  { id: 'success', label: 'تم الإرسال' },
  { id: 'rate-limited', label: 'محاولات كثيرة (429)' },
];

/**
 * Design-preview container for the Forgot Password screen inside AuthLayout.
 */
export function ForgotPasswordPage() {
  const [viewState, setViewState] = useState<ForgotPasswordViewState>('normal');
  const [email, setEmail] = useState(SAMPLE_AUTH_EMAIL);
  const [emailError, setEmailError] = useState<string | undefined>(undefined);

  const handleStateChange = (next: ForgotPasswordViewState) => {
    setViewState(next);
    if (next === 'field-error') {
      setEmail(SAMPLE_INVALID_EMAIL);
      setEmailError(FORGOT_PASSWORD_SAMPLE_EMAIL_ERROR);
      return;
    }
    setEmail(SAMPLE_AUTH_EMAIL);
    setEmailError(undefined);
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    setEmailError(undefined);
    if (viewState === 'field-error') {
      setViewState('normal');
    }
  };

  const handleSubmit = () => {
    setViewState('success');
  };

  return (
    <div>
      <ForgotPasswordView
        viewState={viewState}
        email={email}
        emailError={emailError}
        onEmailChange={handleEmailChange}
        onSubmit={handleSubmit}
      />

      <AuthPreviewSwitcher
        options={FORGOT_STATE_OPTIONS}
        value={viewState}
        onChange={handleStateChange}
      />
    </div>
  );
}
