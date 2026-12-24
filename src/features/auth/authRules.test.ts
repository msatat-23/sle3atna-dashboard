import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FORGOT_PASSWORD_SUCCESS_MESSAGE,
  LOGIN_PASSWORD_MIN_LENGTH,
  OTP_RESEND_COOLDOWN_SECONDS,
  OTP_VALIDITY_MINUTES,
  RESET_OTP_LENGTH,
  RESET_PASSWORD_MAX_LENGTH,
  RESET_PASSWORD_MIN_LENGTH,
  getForgotPasswordBanner,
  getLoginBanner,
  getResetPasswordBanner,
} from './authRules';

test('auth validation constants match API specification', () => {
  assert.equal(LOGIN_PASSWORD_MIN_LENGTH, 6);
  assert.equal(RESET_OTP_LENGTH, 6);
  assert.equal(RESET_PASSWORD_MIN_LENGTH, 8);
  assert.equal(RESET_PASSWORD_MAX_LENGTH, 72);
  assert.equal(OTP_VALIDITY_MINUTES, 10);
  assert.equal(OTP_RESEND_COOLDOWN_SECONDS, 60);
});

test('getLoginBanner maps 401, 403, and 429 states accurately', () => {
  assert.equal(getLoginBanner('normal'), null);
  assert.equal(getLoginBanner('submitting'), null);
  assert.equal(getLoginBanner('field-errors'), null);
  assert.equal(getLoginBanner('wrong-credentials')?.variant, 'error');
  assert.equal(getLoginBanner('account-inactive')?.variant, 'error');
  assert.equal(getLoginBanner('rate-limited')?.variant, 'warning');
});

test('forgot password success message does not reveal email existence', () => {
  assert.match(FORGOT_PASSWORD_SUCCESS_MESSAGE, /إذا كان هذا البريد الإلكتروني مسجّلًا/);
  assert.match(FORGOT_PASSWORD_SUCCESS_MESSAGE, /10 دقائق/);
  assert.equal(getForgotPasswordBanner('normal'), null);
  assert.equal(getForgotPasswordBanner('rate-limited')?.variant, 'warning');
});

test('getResetPasswordBanner maps invalid-code and rate-limited states', () => {
  assert.equal(getResetPasswordBanner('normal'), null);
  assert.equal(getResetPasswordBanner('success'), null);
  assert.equal(getResetPasswordBanner('invalid-code')?.variant, 'error');
  assert.equal(getResetPasswordBanner('rate-limited')?.variant, 'warning');
});
