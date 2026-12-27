import test from 'node:test';
import assert from 'node:assert/strict';
import { ApiError, getErrorMessage } from './errors';
import { createHttpApi } from './http';

function fakeFetch(status: number, body: unknown) {
  const calls: { url: string; init?: RequestInit }[] = [];
  const fetchFn: typeof fetch = async (input, init) => {
    calls.push({ url: String(input), init });
    return new Response(JSON.stringify(body), { status });
  };
  return { calls, api: createHttpApi('http://api.test/', fetchFn) };
}

test('sends credentials and only the query values that are set', async () => {
  const { api, calls } = fakeFetch(200, { data: [] });
  await api.suppliers.list({ status: 'PENDING', limit: 1, page: undefined });
  assert.equal(calls[0].url, 'http://api.test/admin/suppliers?status=PENDING&limit=1');
  assert.equal(calls[0].init?.credentials, 'include');
  assert.equal(calls[0].init?.headers, undefined);
});

test('sends JSON bodies with the content type', async () => {
  const { api, calls } = fakeFetch(200, {});
  await api.categories.update('a b', { isActive: false });
  assert.equal(calls[0].url, 'http://api.test/admin/categories/a%20b');
  assert.equal(calls[0].init?.method, 'PATCH');
  assert.equal(calls[0].init?.body, '{"isActive":false}');
  assert.deepEqual(calls[0].init?.headers, { 'Content-Type': 'application/json' });
});

test('turns error responses and network failures into ApiError', async () => {
  const { api } = fakeFetch(400, { statusCode: 400, message: ['a', 'b'], error: 'Bad Request' });
  await assert.rejects(api.auth.me(), (error) => error instanceof ApiError && error.details.length === 2);

  const offline = createHttpApi('http://api.test', async () => {
    throw new TypeError('offline');
  });
  await assert.rejects(offline.auth.me(), (error) => error instanceof ApiError && error.status === 0);
  assert.match(getErrorMessage(new ApiError(429)), /محاولات/);
});
