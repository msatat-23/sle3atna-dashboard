import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyOtpPaste,
  joinOtpSlots,
  normalizeOtpDigits,
  toOtpSlots,
} from './otp';

test('normalizeOtpDigits strips non-digits and converts Arabic-Indic digits', () => {
  assert.equal(normalizeOtpDigits('12-34 56'), '123456');
  assert.equal(normalizeOtpDigits('١٢٣٤٥٦'), '123456');
  assert.equal(normalizeOtpDigits('123456789', 6), '123456');
});

test('applyOtpPaste distributes digits from startIndex and returns next focus index', () => {
  assert.deepEqual(applyOtpPaste('', 0, '12-34-56', 6), {
    value: '123456',
    nextFocusIndex: 5,
  });
  assert.deepEqual(applyOtpPaste('12', 2, '34', 6), {
    value: '1234',
    nextFocusIndex: 4,
  });
  assert.deepEqual(applyOtpPaste('98', 1, 'abc', 6), {
    value: '98',
    nextFocusIndex: 1,
  });
});

test('OTP slots keep their position when a middle or leading slot is empty', () => {
  assert.equal(joinOtpSlots(['1', '', '3', '4', '5', '6']), '1 3456');
  assert.equal(joinOtpSlots(['', '', '', '7', '', '']), '   7');
  assert.deepEqual(toOtpSlots('1 3456', 6), ['1', '', '3', '4', '5', '6']);
  assert.deepEqual(applyOtpPaste('   7', 1, '2', 6), { value: ' 2 7', nextFocusIndex: 2 });
});
