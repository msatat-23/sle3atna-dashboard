import { useQuery } from '@tanstack/react-query';
import { api, ApiError } from '../../../api';
import type { AuthAdmin } from '../../../types/api';
import { SESSION_KEY } from '../model/sessionCache';

/** Restores the session with GET /admin/auth/me. 401 means signed out (null). */
export function useSession() {
  return useQuery<AuthAdmin | null>({
    queryKey: SESSION_KEY,
    queryFn: async () => {
      try {
        return await api.auth.me();
      } catch (error) {
        if (error instanceof ApiError && error.status === 401) return null;
        throw error;
      }
    },
    staleTime: Infinity,
    gcTime: Infinity,
  });
}

/** Use only below RequireSession, where an admin is guaranteed. */
export function useCurrentAdmin(): AuthAdmin {
  const { data } = useSession();
  if (!data) throw new Error('useCurrentAdmin needs a signed-in admin');
  return data;
}
