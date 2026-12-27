import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ADMIN_NAME_MAX_LENGTH,
  ADMIN_PASSWORD_MAX_LENGTH,
  ADMIN_PASSWORD_MIN_LENGTH,
  createAdminSchema,
  getAdminAction,
  getAdminRoleBadgeStatus,
} from './adminRules';

test('SUPERADMIN rows never expose suspend or activate actions', () => {
  assert.equal(getAdminAction({ role: 'SUPERADMIN', status: 'ACTIVE' }), null);
  assert.equal(getAdminAction({ role: 'SUPERADMIN', status: 'SUSPENDED' }), null);
  assert.equal(getAdminAction({ role: 'SUPERADMIN', status: 'PENDING' }), null);
});

test('ADMIN rows expose exact spec actions based on status', () => {
  const activeAction = getAdminAction({ role: 'ADMIN', status: 'ACTIVE' });
  assert.deepEqual(activeAction, {
    action: 'suspend',
    label: 'إيقاف',
    variant: 'danger',
  });

  const suspendedAction = getAdminAction({ role: 'ADMIN', status: 'SUSPENDED' });
  assert.deepEqual(suspendedAction, {
    action: 'activate',
    label: 'تفعيل',
    variant: 'primary',
  });

  assert.equal(getAdminAction({ role: 'ADMIN', status: 'PENDING' }), null);
});

test('role badge status matches TopBar badge styling', () => {
  assert.equal(getAdminRoleBadgeStatus('SUPERADMIN'), 'INFO');
  assert.equal(getAdminRoleBadgeStatus('ADMIN'), 'INACTIVE');
});

test('field length constants match the API specification', () => {
  assert.equal(ADMIN_NAME_MAX_LENGTH, 100);
  assert.equal(ADMIN_PASSWORD_MIN_LENGTH, 8);
  assert.equal(ADMIN_PASSWORD_MAX_LENGTH, 72);
});

test('create admin schema follows the spec rules', () => {
  const body = { name: ' سارة ', email: ' a@b.co ', password: '12345678' };
  assert.deepEqual(createAdminSchema.parse(body), { ...body, name: 'سارة', email: 'a@b.co' });

  const wrong = createAdminSchema.safeParse({ name: ' ', email: 'x', password: '1234567' });
  assert.equal(wrong.error?.issues.length, 3);
  assert.ok(!createAdminSchema.safeParse({ ...body, password: 'x'.repeat(73) }).success);
});
