import test from 'node:test';
import assert from 'node:assert/strict';
import { getShopAction } from './shopRules';

test('ACTIVE shop allows suspend action', () => {
  assert.deepEqual(getShopAction({ status: 'ACTIVE' }), {
    action: 'suspend',
    label: 'إيقاف',
    variant: 'danger',
  });
});

test('SUSPENDED shop allows activate action', () => {
  assert.deepEqual(getShopAction({ status: 'SUSPENDED' }), {
    action: 'activate',
    label: 'تفعيل',
    variant: 'primary',
  });
});
