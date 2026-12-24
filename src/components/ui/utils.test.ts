import test from 'node:test';
import assert from 'node:assert/strict';
import {
  applyOtpPaste,
  getNextTabIndex,
  getPageBounds,
  getPaginationRange,
  joinOtpSlots,
  normalizeOtpDigits,
  toOtpSlots,
} from './utils';

test('getNextTabIndex reverses ArrowLeft and ArrowRight correctly in RTL', () => {
  assert.equal(getNextTabIndex(0, 4, 'ArrowLeft', 'rtl'), 1);
  assert.equal(getNextTabIndex(3, 4, 'ArrowLeft', 'rtl'), 0);
  assert.equal(getNextTabIndex(0, 4, 'ArrowRight', 'rtl'), 3);
  assert.equal(getNextTabIndex(2, 4, 'ArrowRight', 'rtl'), 1);
  assert.equal(getNextTabIndex(2, 4, 'Home', 'rtl'), 0);
  assert.equal(getNextTabIndex(0, 4, 'End', 'rtl'), 3);
  assert.equal(getNextTabIndex(0, 4, 'Enter', 'rtl'), null);
});

test('getNextTabIndex follows standard LTR direction when dir is ltr', () => {
  assert.equal(getNextTabIndex(0, 4, 'ArrowRight', 'ltr'), 1);
  assert.equal(getNextTabIndex(0, 4, 'ArrowLeft', 'ltr'), 3);
});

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

test('getPageBounds clamps page bounds safely and handles empty totals', () => {
  assert.deepEqual(getPageBounds(1, 20, 0), { safePage: 1, totalPages: 1, start: 0, end: 0 });
  assert.deepEqual(getPageBounds(2, 20, 45), { safePage: 2, totalPages: 3, start: 21, end: 40 });
  assert.deepEqual(getPageBounds(3, 20, 45), { safePage: 3, totalPages: 3, start: 41, end: 45 });
  assert.deepEqual(getPageBounds(9, 20, 45), { safePage: 3, totalPages: 3, start: 41, end: 45 });
});

test('getPaginationRange renders compact window with ellipsis for large page counts', () => {
  assert.deepEqual(getPaginationRange(1, 5), [1, 2, 3, 4, 5]);
  assert.deepEqual(getPaginationRange(1, 10), [1, 2, 'ellipsis-end', 10]);
  assert.deepEqual(getPaginationRange(5, 10), [1, 'ellipsis-start', 4, 5, 6, 'ellipsis-end', 10]);
  assert.deepEqual(getPaginationRange(10, 10), [1, 'ellipsis-start', 9, 10]);
});

test('OTP slots keep their position when a middle or leading slot is empty', () => {
  assert.equal(joinOtpSlots(['1', '', '3', '4', '5', '6']), '1 3456');
  assert.equal(joinOtpSlots(['', '', '', '7', '', '']), '   7');
  assert.deepEqual(toOtpSlots('1 3456', 6), ['1', '', '3', '4', '5', '6']);
  assert.deepEqual(applyOtpPaste('   7', 1, '2', 6), { value: ' 2 7', nextFocusIndex: 2 });
});
