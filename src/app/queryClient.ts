import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';
import { ApiError } from '../api/errors';
import { handleSessionError } from '../features/auth/model/sessionCache';

export const queryClient: QueryClient = new QueryClient({
  queryCache: new QueryCache({
    onError: (error) => handleSessionError(queryClient, error),
  }),
  mutationCache: new MutationCache({
    onError: (error, _variables, _context, mutation) => {
      // Login and password forms handle their own 401.
      if (!mutation.meta?.public) handleSessionError(queryClient, error);
    },
  }),
  defaultOptions: {
    queries: {
      // Retry once, only when another attempt could succeed.
      retry: (failures, error) =>
        failures < 1 && error instanceof ApiError && (error.status === 0 || error.status >= 500),
    },
  },
});
