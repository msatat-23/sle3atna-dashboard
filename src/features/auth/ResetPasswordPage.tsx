import { useState } from 'react';
import {
  AuthPreviewSwitcher,
  type AuthStateOption,
} from './AuthPreviewSwitcher';
import {
  RESET_PASSWORD_INVALID_CODE_ERROR,
  RESET_PASSWORD_SAMPLE_FIELD_ERRORS,
  type ResetPasswordFieldErrors,
  type ResetPasswordViewState,
} from './authRules';
import { ResetPasswordView, type ResetPasswordValues } from './ResetPasswordView';
import {
  SAMPLE_AUTH_EMAIL,
  SAMPLE_INVALID_EMAIL,
  SAMPLE_PARTIAL_OTP,
  SAMPLE_PREVIEW_PASSWORD,
  SAMPLE_RESET_OTP,
  SAMPLE_SHORT_PASSWORD,
} from './sample-data';

const RESET_STATE_OPTIONS: readonly AuthStateOption<ResetPasswordViewState>[] = [
  { id: 'normal', label: 'عادي' },
  { id: 'submitting', label: 'جاري الإرسال' },
  { id: 'field-errors', label: 'أخطاء الحقول' },
  { id: 'invalid-code', label: 'رمز غير صالح' },
  { id: 'rate-limited', label: 'محاولات كثيرة (429)' },
  { id: 'success', label: 'نجاح' },
];

/**
 * Design-preview container for the Reset Password screen inside AuthLayout.
 */
export function ResetPasswordPage() {
  const [viewState, setViewState] = useState<ResetPasswordViewState>('normal');
  const [values, setValues] = useState<ResetPasswordValues>({
    email: SAMPLE_AUTH_EMAIL,
    otp: '',
    newPassword: '',
  });
  const [errors, setErrors] = useState<ResetPasswordFieldErrors>({});

  const handleStateChange = (next: ResetPasswordViewState) => {
    setViewState(next);

    if (next === 'field-errors') {
      setValues({
        email: SAMPLE_INVALID_EMAIL,
        otp: SAMPLE_PARTIAL_OTP,
        newPassword: SAMPLE_SHORT_PASSWORD,
      });
      setErrors(RESET_PASSWORD_SAMPLE_FIELD_ERRORS);
      return;
    }

    if (next === 'invalid-code') {
      setValues({
        email: SAMPLE_AUTH_EMAIL,
        otp: SAMPLE_RESET_OTP,
        newPassword: SAMPLE_PREVIEW_PASSWORD,
      });
      setErrors({ otp: RESET_PASSWORD_INVALID_CODE_ERROR });
      return;
    }

    setErrors({});
    if (next === 'normal') {
      setValues({
        email: SAMPLE_AUTH_EMAIL,
        otp: '',
        newPassword: '',
      });
    } else {
      setValues({
        email: SAMPLE_AUTH_EMAIL,
        otp: SAMPLE_RESET_OTP,
        newPassword: SAMPLE_PREVIEW_PASSWORD,
      });
    }
  };

  const handleFieldChange = (
    field: keyof ResetPasswordValues,
    value: string,
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    if (viewState === 'field-errors' || viewState === 'invalid-code') {
      setViewState('normal');
    }
  };

  const handleSubmit = () => {
    setViewState('success');
  };

  return (
    <div>
      <ResetPasswordView
        viewState={viewState}
        values={values}
        errors={errors}
        onChange={handleFieldChange}
        onSubmit={handleSubmit}
      />

      <AuthPreviewSwitcher
        options={RESET_STATE_OPTIONS}
        value={viewState}
        onChange={handleStateChange}
      />
    </div>
  );
}
