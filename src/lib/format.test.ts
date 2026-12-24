import test from 'node:test';
import assert from 'node:assert/strict';
import { formatIsoDate, paginateItems } from './format';

test('formatIsoDate extracts YYYY-MM-DD cleanly from ISO UTC timestamps', () => {
  assert.equal(formatIsoDate('2026-12-20T09:30:00.000Z'), '2026-12-20');
  assert.equal(formatIsoDate('invalid'), 'invalid');
});

test('paginateItems slices array cleanly by page and limit', () => {
  const list = ['a', 'b', 'c', 'd', 'e'];
  assert.deepEqual(paginateItems(list, 1, 2), ['a', 'b']);
  assert.deepEqual(paginateItems(list, 2, 2), ['c', 'd']);
  assert.deepEqual(paginateItems(list, 3, 2), ['e']);
});
