import type { ApiClient } from './client';
import { createHttpApi } from './http';
import { createMockApi } from './mock/mockApi';

export type { ApiClient } from './client';
export { ApiError, getErrorMessage } from './errors';

// Vite inlines the flag, so the mock is dropped from real builds.
export const api: ApiClient =
  import.meta.env.VITE_USE_MOCKS === 'true'
    ? createMockApi()
    : createHttpApi(import.meta.env.VITE_API_URL);
