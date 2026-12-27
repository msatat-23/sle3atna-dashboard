import test from 'node:test';
import assert from 'node:assert/strict';
import {
  EMAIL_UNVERIFIED_APPROVE_REASON,
  getSupplierActions,
} from './supplierRules';

test('PENDING verified supplier allows approve and reject', () => {
  const actions = getSupplierActions({ status: 'PENDING', emailVerified: true });
  assert.deepEqual(
    actions.map((a) => ({ action: a.action, disabled: a.disabled })),
    [
      { action: 'approve', disabled: false },
      { action: 'reject', disabled: false },
    ],
  );
});

test('PENDING unverified supplier disables approve with explanation while keeping reject enabled', () => {
  const actions = getSupplierActions({ status: 'PENDING', emailVerified: false });
  assert.equal(actions[0]?.action, 'approve');
  assert.equal(actions[0]?.disabled, true);
  assert.equal(actions[0]?.disabledReason, EMAIL_UNVERIFIED_APPROVE_REASON);
  assert.equal(actions[1]?.action, 'reject');
  assert.equal(actions[1]?.disabled, false);
});

test('ACTIVE supplier allows suspend only', () => {
  const actions = getSupplierActions({ status: 'ACTIVE', emailVerified: true });
  assert.deepEqual(
    actions.map((a) => a.action),
    ['suspend'],
  );
});

test('SUSPENDED supplier uses Reactivate label and respects emailVerified gate', () => {
  const verified = getSupplierActions({ status: 'SUSPENDED', emailVerified: true });
  assert.equal(verified.length, 1);
  assert.equal(verified[0]?.action, 'reactivate');
  assert.equal(verified[0]?.label, 'إعادة تفعيل');
  assert.equal(verified[0]?.disabled, false);

  const unverified = getSupplierActions({ status: 'SUSPENDED', emailVerified: false });
  assert.equal(unverified[0]?.disabled, true);
  assert.equal(unverified[0]?.disabledReason, EMAIL_UNVERIFIED_APPROVE_REASON);
});

test('REJECTED supplier allows approve only when emailVerified is true', () => {
  const verified = getSupplierActions({ status: 'REJECTED', emailVerified: true });
  assert.deepEqual(
    verified.map((a) => ({ action: a.action, disabled: a.disabled })),
    [{ action: 'approve', disabled: false }],
  );

  const unverified = getSupplierActions({ status: 'REJECTED', emailVerified: false });
  assert.equal(unverified[0]?.disabled, true);
  assert.equal(unverified[0]?.disabledReason, EMAIL_UNVERIFIED_APPROVE_REASON);
});
