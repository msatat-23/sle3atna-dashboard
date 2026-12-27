import test from 'node:test';
import assert from 'node:assert/strict';
import { getNavItems, getPageTitle } from './navigation';

test('getNavItems shows Admins only for SUPERADMIN', () => {
  const superAdminPaths = getNavItems('SUPERADMIN').map((item) => item.to);
  assert.deepEqual(superAdminPaths, [
    '/',
    '/suppliers',
    '/shops',
    '/categories',
    '/admins',
  ]);

  const adminPaths = getNavItems('ADMIN').map((item) => item.to);
  assert.deepEqual(adminPaths, ['/', '/suppliers', '/shops', '/categories']);
});

test('getPageTitle resolves Arabic titles for all app routes and nested paths', () => {
  assert.equal(getPageTitle('/'), 'نظرة عامة');
  assert.equal(getPageTitle('/suppliers'), 'الموردون');
  assert.equal(getPageTitle('/suppliers/'), 'الموردون');
  assert.equal(getPageTitle('/shops'), 'المتاجر');
  assert.equal(getPageTitle('/categories'), 'التصنيفات');
  assert.equal(getPageTitle('/admins'), 'المشرفون');
  assert.equal(getPageTitle('/unknown'), 'لوحة التحكم');
});
