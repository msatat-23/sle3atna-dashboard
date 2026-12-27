import type { ApiErrorBody, PageQuery } from '../types/api';
import type { ApiClient } from './client';
import { ApiError } from './errors';

type Method = 'GET' | 'POST' | 'PATCH';

/** Builds "?status=ACTIVE&page=2", skipping values that are not set. */
function toQuery(query: PageQuery & { status?: string } = {}): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined) params.set(key, String(value));
  }
  const text = params.toString();
  return text ? `?${text}` : '';
}

export function createHttpApi(
  baseUrl: string | undefined,
  fetchFn: typeof fetch = (input, init) => fetch(input, init),
): ApiClient {
  async function request<R>(method: Method, path: string, body?: object): Promise<R> {
    if (!baseUrl) throw new Error('VITE_API_URL is not set');

    let response: Response;
    try {
      response = await fetchFn(`${baseUrl.replace(/\/+$/, '')}${path}`, {
        method,
        // The session is an HttpOnly cookie, so every request sends credentials.
        credentials: 'include',
        headers: body ? { 'Content-Type': 'application/json' } : undefined,
        body: body ? JSON.stringify(body) : undefined,
      });
    } catch {
      throw new ApiError(0, 'Network error');
    }

    const data: unknown = await response.json().catch(() => null);
    if (!response.ok) {
      const error = data as Partial<ApiErrorBody> | null;
      throw new ApiError(response.status, error?.message ?? response.statusText);
    }
    return data as R;
  }

  const get = <R>(path: string) => request<R>('GET', path);
  const post = <R>(path: string, body?: object) => request<R>('POST', path, body);
  const action = <R>(resource: string, id: string, name: string) =>
    post<R>(`/admin/${resource}/${encodeURIComponent(id)}/${name}`);

  return {
    auth: {
      login: (body) => post('/admin/auth/login', body),
      me: () => get('/admin/auth/me'),
      logout: () => post('/admin/auth/logout'),
      forgotPassword: (body) => post('/admin/auth/forgot-password', body),
      resetPassword: (body) => post('/admin/auth/reset-password', body),
    },
    suppliers: {
      list: (query) => get(`/admin/suppliers${toQuery(query)}`),
      approve: (id) => action('suppliers', id, 'approve'),
      reject: (id) => action('suppliers', id, 'reject'),
      suspend: (id) => action('suppliers', id, 'suspend'),
    },
    shops: {
      list: (query) => get(`/admin/shops${toQuery(query)}`),
      suspend: (id) => action('shops', id, 'suspend'),
      activate: (id) => action('shops', id, 'activate'),
    },
    categories: {
      list: () => get('/admin/categories'),
      create: (body) => post('/admin/categories', body),
      update: (id, body) =>
        request('PATCH', `/admin/categories/${encodeURIComponent(id)}`, body),
    },
    admins: {
      list: (query) => get(`/admin/admins${toQuery(query)}`),
      create: (body) => post('/admin/admins', body),
      suspend: (id) => action('admins', id, 'suspend'),
      activate: (id) => action('admins', id, 'activate'),
    },
  };
}
