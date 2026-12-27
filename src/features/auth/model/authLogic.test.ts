import test from 'node:test';
import assert from 'node:assert/strict';
import { QueryClient } from '@tanstack/react-query';
import { ApiError } from '../../../api/errors';
import { loginSchema, resetPasswordSchema } from './schemas';
import { handleSessionError, SESSION_KEY, startSession } from './sessionCache';

test('form schemas follow the spec rules', () => {
  assert.equal(loginSchema.parse({ email: ' a@b.co ', password: '123456' }).email, 'a@b.co');
  assert.equal(loginSchema.safeParse({ email: 'a@b', password: '12345' }).error?.issues.length, 2);

  const reset = { email: 'a@b.co', otp: '123456', newPassword: '12345678' };
  assert.ok(resetPasswordSchema.safeParse(reset).success);
  assert.ok(!resetPasswordSchema.safeParse({ ...reset, otp: '1 3456' }).success);
  assert.ok(!resetPasswordSchema.safeParse({ ...reset, newPassword: 'x'.repeat(73) }).success);
});

test('a 401 ends the session and drops loaded data; other errors do not', async () => {
  const client = new QueryClient();
  await startSession(client, { id: '1', name: 'a', email: 'a@b.co', role: 'ADMIN' });
  client.setQueryData(['shops'], [1]);

  handleSessionError(client, new ApiError(409));
  assert.ok(client.getQueryData(SESSION_KEY));

  handleSessionError(client, new ApiError(401));
  await new Promise((resolve) => setTimeout(resolve, 0));
  assert.equal(client.getQueryData(SESSION_KEY), null);
  assert.equal(client.getQueryData(['shops']), undefined);
  client.clear();
});
