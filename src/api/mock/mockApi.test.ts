import test from 'node:test';
import assert from 'node:assert/strict';
import { ApiError } from '../errors';
import { createMockApi } from './mockApi';
import { MOCK_OTP, MOCK_PASSWORD } from './seed';

const rejects = (promise: Promise<unknown>, status: number) =>
  assert.rejects(promise, (error) => error instanceof ApiError && error.status === status);

async function signedIn(email = 'sara@example.com') {
  const api = createMockApi({ delayMs: 0 });
  await api.auth.login({ email, password: MOCK_PASSWORD });
  return api;
}

test('session: 401 before login and after logout, 403 for a suspended account', async () => {
  const api = createMockApi({ delayMs: 0 });
  await rejects(api.auth.me(), 401);
  await rejects(api.auth.login({ email: 'sara@example.com', password: 'wrong-pass' }), 401);
  await rejects(api.auth.login({ email: 'rami@example.com', password: MOCK_PASSWORD }), 403);
  await api.auth.login({ email: 'sara@example.com', password: MOCK_PASSWORD });
  assert.equal((await api.auth.me()).role, 'SUPERADMIN');
  await api.auth.logout();
  await rejects(api.auth.me(), 401);
});

test('login is limited to 10 attempts per 15 minutes', async () => {
  const api = createMockApi({ delayMs: 0 });
  const attempt = () => api.auth.login({ email: 'sara@example.com', password: 'wrong-pass' });
  for (let i = 0; i < 10; i += 1) await rejects(attempt(), 401);
  await rejects(attempt(), 429);
});

test('admins endpoints are for the super admin, whose account cannot be changed', async () => {
  const admin = await signedIn('omar@example.com');
  await rejects(admin.admins.list(), 403);

  const api = await signedIn();
  const { data, total } = await api.admins.list();
  assert.equal(data.length, 20);
  assert.ok(total > 20);
  await rejects(api.admins.suspend(data[0].id), 403);
  await api.admins.suspend(data[1].id);
  await rejects(api.admins.suspend(data[1].id), 409);
  await rejects(api.admins.create({ name: 'x', email: 'sara@example.com', password: MOCK_PASSWORD }), 409);
});

test('supplier status flow, including the unverified email rule', async () => {
  const api = await signedIn();
  const { data } = await api.suppliers.list({ status: 'PENDING', limit: 100 });
  const verified = data.find((row) => row.emailVerified)!;
  const unverified = data.find((row) => !row.emailVerified)!;

  await rejects(api.suppliers.approve(unverified.id), 409);
  await api.suppliers.approve(verified.id);
  await rejects(api.suppliers.reject(verified.id), 409);
  await api.suppliers.suspend(verified.id);
  await api.suppliers.approve(verified.id);
  await rejects(api.suppliers.approve('missing'), 404);
});

test('lists paginate, filter, and reject undocumented parameters', async () => {
  const api = await signedIn();
  const second = await api.shops.list({ page: 2 });
  assert.equal(second.page, 2);
  assert.ok(second.data.length > 0);
  const suspended = await api.shops.list({ status: 'SUSPENDED', limit: 1 });
  assert.equal(suspended.data.length, 1);
  assert.ok(suspended.total > 1);
  await rejects(api.shops.list({ limit: 101 }), 400);
  await rejects(api.shops.list({ search: 'x' } as never), 400);
});

test('categories keep two levels and unique names', async () => {
  const api = await signedIn();
  const [root] = await api.categories.list();
  const child = root.children[0];

  await rejects(api.categories.create({ name: child.name }), 409);
  await rejects(api.categories.create({ name: 'جديد', parentId: child.id }), 400);
  await rejects(api.categories.create({ name: 'جديد', parentId: 'missing' }), 404);
  const created = await api.categories.create({ name: 'جديد', parentId: root.id });
  assert.equal((await api.categories.update(created.id, { isActive: false })).isActive, false);
});

test('responses are copies, so callers cannot change the stored data', async () => {
  const api = await signedIn();
  (await api.categories.list())[0].name = 'changed';
  assert.notEqual((await api.categories.list())[0].name, 'changed');
});

test('reset code: 60 second resend, 10 minute expiry, then the new password works', async () => {
  let time = 0;
  const api = createMockApi({ delayMs: 0, now: () => time });
  const email = 'sara@example.com';
  const reset = () => api.auth.resetPassword({ email, otp: MOCK_OTP, newPassword: 'new-password' });

  await rejects(reset(), 400);
  await api.auth.forgotPassword({ email });
  time += 11 * 60_000;
  await rejects(reset(), 400);
  await api.auth.forgotPassword({ email });
  await reset();
  await api.auth.login({ email, password: 'new-password' });
});
