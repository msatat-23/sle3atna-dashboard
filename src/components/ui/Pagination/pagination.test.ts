import test from 'node:test';
import assert from 'node:assert/strict';
import {
  getPageBounds,
  getPaginationRange,
} from './pagination';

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
