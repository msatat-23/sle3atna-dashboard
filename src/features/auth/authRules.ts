export type LoginViewState =
  | 'normal'
  | 'submitting'
  | 'field-errors'
  | 'wrong-credentials'
  | 'account-inactive'
  | 'rate-limited';

export type ForgotPasswordViewState =
  | 'normal'
  | 'submitting'
  | 'field-error'
  | 'success'
  | 'rate-limited';

export type ResetPasswordViewState =
  | 'normal'
  | 'submitting'
  | 'field-errors'
  | 'invalid-code'
  | 'rate-limited'
  | 'success';

export type AuthBannerVariant = 'error' | 'warning' | 'success' | 'info';

export interface AuthBannerMessage {
  readonly variant: AuthBannerVariant;
  readonly title: string;
  readonly description: string;
}

export interface LoginFieldErrors {
  readonly email?: string;
  readonly password?: string;
}

export interface ResetPasswordFieldErrors {
  readonly email?: string;
  readonly otp?: string;
  readonly newPassword?: string;
}

export const LOGIN_PASSWORD_MIN_LENGTH = 6;
export const RESET_OTP_LENGTH = 6;
export const RESET_PASSWORD_MIN_LENGTH = 8;
export const RESET_PASSWORD_MAX_LENGTH = 72;
export const OTP_VALIDITY_MINUTES = 10;
export const OTP_RESEND_COOLDOWN_SECONDS = 60;

export const LOGIN_SAMPLE_FIELD_ERRORS: LoginFieldErrors = {
  email: 'يرجى إدخال بريد إلكتروني صالح.',
  password: `يجب أن لا تقل كلمة المرور عن ${LOGIN_PASSWORD_MIN_LENGTH} أحرف.`,
};

export const FORGOT_PASSWORD_SAMPLE_EMAIL_ERROR =
  'يرجى إدخال بريد إلكتروني صالح.';

export const RESET_PASSWORD_SAMPLE_FIELD_ERRORS: ResetPasswordFieldErrors = {
  email: 'يرجى إدخال بريد إلكتروني صالح.',
  otp: `يرجى إدخال رمز التحقق المكوّن من ${RESET_OTP_LENGTH} أرقام.`,
  newPassword: `يجب أن تتراوح كلمة المرور الجديدة بين ${RESET_PASSWORD_MIN_LENGTH} و${RESET_PASSWORD_MAX_LENGTH} حرفًا.`,
};

export const RESET_PASSWORD_INVALID_CODE_ERROR =
  'رمز التحقق غير صحيح أو منتهي الصلاحية.';

export const FORGOT_PASSWORD_SUCCESS_MESSAGE =
  `إذا كان هذا البريد الإلكتروني مسجّلًا لدينا، فسيصلك رمز إعادة التعيين خلال لحظات. صلاحية الرمز ${OTP_VALIDITY_MINUTES} دقائق.`;

export const RESET_PASSWORD_SUCCESS_MESSAGE =
  'تم تغيير كلمة المرور بنجاح وإنهاء جميع الجلسات السابقة. يمكنك الآن تسجيل الدخول بكلمة المرور الجديدة.';

export const RATE_LIMITED_BANNER: AuthBannerMessage = {
  variant: 'warning',
  title: 'محاولات كثيرة متتالية',
  description:
    'تم تجاوز عدد المحاولات المسموح بها مؤقتًا. يرجى الانتظار والمحاولة لاحقًا.',
};

export function getLoginBanner(state: LoginViewState): AuthBannerMessage | null {
  switch (state) {
    case 'wrong-credentials':
      return {
        variant: 'error',
        title: 'بيانات الدخول غير صحيحة',
        description: 'البريد الإلكتروني أو كلمة المرور غير صحيحة. يرجى المحاولة مرة أخرى.',
      };
    case 'account-inactive':
      return {
        variant: 'error',
        title: 'الحساب غير نشط',
        description: 'تم إيقاف هذا الحساب أو لم يتم تفعيله بعد. يرجى التواصل مع المشرف الأعلى.',
      };
    case 'rate-limited':
      return RATE_LIMITED_BANNER;
    default:
      return null;
  }
}

export function getForgotPasswordBanner(
  state: ForgotPasswordViewState,
): AuthBannerMessage | null {
  if (state === 'rate-limited') {
    return RATE_LIMITED_BANNER;
  }
  return null;
}

export function getResetPasswordBanner(
  state: ResetPasswordViewState,
): AuthBannerMessage | null {
  switch (state) {
    case 'invalid-code':
      return {
        variant: 'error',
        title: 'تعذّر التحقق من الرمز',
        description:
          'رمز التحقق غير صحيح أو منتهي الصلاحية. يمكنك طلب رمز جديد ثم إعادة المحاولة.',
      };
    case 'rate-limited':
      return RATE_LIMITED_BANNER;
    default:
      return null;
  }
}
