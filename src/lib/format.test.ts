import test from 'node:test';
import assert from 'node:assert/strict';
import { formatIsoDate } from './format';

test('formatIsoDate extracts YYYY-MM-DD cleanly from ISO UTC timestamps', () => {
  assert.equal(formatIsoDate('2026-12-20T09:30:00.000Z'), '2026-12-20');
  assert.equal(formatIsoDate('invalid'), 'invalid');
});
