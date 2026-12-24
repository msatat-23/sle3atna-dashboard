import test from 'node:test';
import assert from 'node:assert/strict';
import type { Shop } from '../../types/api';
import { filterShopsByTab, getShopAction } from './shopRules';

const fixtureShops: readonly Shop[] = [
  {
    id: '1',
    shopName: 'متجر ألف',
    ownerName: 'أحمد',
    email: 'a@example.com',
    phone: '+963900000001',
    address: 'حلب',
    emailVerified: true,
    status: 'ACTIVE',
    createdAt: '2026-12-20T09:30:00.000Z',
  },
  {
    id: '2',
    shopName: 'متجر باء',
    ownerName: 'لينا',
    email: 'b@example.com',
    phone: '+963900000002',
    address: 'دمشق',
    emailVerified: false,
    status: 'ACTIVE',
    createdAt: '2026-12-19T09:30:00.000Z',
  },
  {
    id: '3',
    shopName: 'متجر جيم',
    ownerName: 'رامي',
    email: 'c@example.com',
    phone: '+963900000003',
    address: 'حمص',
    emailVerified: true,
    status: 'SUSPENDED',
    createdAt: '2026-12-18T09:30:00.000Z',
  },
];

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

test('filterShopsByTab filters ALL, ACTIVE, and SUSPENDED correctly', () => {
  assert.equal(filterShopsByTab(fixtureShops, 'ALL').length, 3);
  assert.deepEqual(
    filterShopsByTab(fixtureShops, 'ACTIVE').map((s) => s.id),
    ['1', '2'],
  );
  assert.deepEqual(
    filterShopsByTab(fixtureShops, 'SUSPENDED').map((s) => s.id),
    ['3'],
  );
});
