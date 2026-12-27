import { z } from 'zod';
import {
  LOGIN_PASSWORD_MIN_LENGTH,
  RESET_OTP_LENGTH,
  RESET_PASSWORD_MAX_LENGTH,
  RESET_PASSWORD_MIN_LENGTH,
} from './authRules';

const email = z.string().trim().pipe(z.email('يرجى إدخال بريد إلكتروني صالح.'));

export const loginSchema = z.object({
  email,
  password: z
    .string()
    .min(LOGIN_PASSWORD_MIN_LENGTH, `يجب أن لا تقل كلمة المرور عن ${LOGIN_PASSWORD_MIN_LENGTH} أحرف.`),
});

export const forgotPasswordSchema = z.object({ email });

const newPasswordMessage = `يجب أن تتراوح كلمة المرور الجديدة بين ${RESET_PASSWORD_MIN_LENGTH} و${RESET_PASSWORD_MAX_LENGTH} حرفًا.`;

export const resetPasswordSchema = z.object({
  email,
  otp: z
    .string()
    .regex(
      new RegExp(`^\\d{${RESET_OTP_LENGTH}}$`),
      `يرجى إدخال رمز التحقق المكوّن من ${RESET_OTP_LENGTH} أرقام.`,
    ),
  newPassword: z
    .string()
    .min(RESET_PASSWORD_MIN_LENGTH, newPasswordMessage)
    .max(RESET_PASSWORD_MAX_LENGTH, newPasswordMessage),
});
