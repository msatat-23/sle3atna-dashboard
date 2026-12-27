import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api, getErrorMessage } from '../../../api';
import { useToast } from '../../../components/ui';
import { endSession } from '../model/sessionCache';

export function useLogout() {
  const client = useQueryClient();
  const toast = useToast();

  return useMutation({
    mutationFn: () => api.auth.logout(),
    onSuccess: () => endSession(client),
    // The cookie is HttpOnly, so only the server can end the session.
    onError: (error) =>
      toast.push({
        variant: 'error',
        title: 'تعذّر تسجيل الخروج',
        description: getErrorMessage(error),
      }),
  });
}
