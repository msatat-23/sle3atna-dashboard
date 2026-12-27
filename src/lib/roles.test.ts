import test from 'node:test';
import assert from 'node:assert/strict';
import { getRoleLabel } from './roles';

test('getRoleLabel returns readable Arabic role labels', () => {
  assert.equal(getRoleLabel('SUPERADMIN'), 'مشرف أعلى');
  assert.equal(getRoleLabel('ADMIN'), 'مشرف');
});
