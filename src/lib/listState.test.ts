import test from 'node:test';
import assert from 'node:assert/strict';
import { ApiError } from '../api/errors';
import { getLastPage, getListViewState } from './listState';

test('getLastPage never goes below the first page', () => {
  assert.equal(getLastPage(0, 20), 1);
  assert.equal(getLastPage(20, 20), 1);
  assert.equal(getLastPage(21, 20), 2);
});

test('getListViewState covers loading, empty, error and stale data', () => {
  const page = (rows: number, total: number) => ({
    data: Array<number>(rows).fill(0),
    total,
    page: 1,
    limit: 20,
  });

  assert.equal(getListViewState(undefined, null), 'loading');
  assert.equal(getListViewState(undefined, new ApiError(500)), 'error');
  assert.equal(getListViewState(page(0, 0), null), 'empty');
  assert.equal(getListViewState(page(0, 20), null), 'loading');
  assert.equal(getListViewState(page(1, 1), new ApiError(0)), 'normal');
  assert.equal(getListViewState(page(1, 1), new ApiError(403)), 'error');
});
