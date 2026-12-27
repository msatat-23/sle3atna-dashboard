import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api, ApiError, getErrorMessage } from '../../../api';
import { useToast } from '../../../components/ui';
import type { Admin, CreateAdminBody, PageQuery } from '../../../types/api';
import type { AdminActionType } from '../model/adminRules';

export const ADMINS_KEY = ['admins'] as const;

export function useAdminList(query: PageQuery) {
  return useQuery({
    queryKey: [...ADMINS_KEY, query],
    queryFn: () => api.admins.list(query),
  });
}

interface CreateHandlers {
  onCreated: () => void;
  onEmailTaken: () => void;
}

export function useCreateAdmin({ onCreated, onEmailTaken }: CreateHandlers) {
  const client = useQueryClient();
  const toast = useToast();

  return useMutation({
    mutationFn: (body: CreateAdminBody) => api.admins.create(body),
    onSuccess: () => {
      toast.push({ variant: 'success', title: 'تمت إضافة المشرف بنجاح' });
      onCreated();
    },
    onError: (error) => {
      if (error instanceof ApiError && error.status === 409) return onEmailTaken();
      toast.push({ variant: 'error', title: getErrorMessage(error) });
    },
    onSettled: () => client.invalidateQueries({ queryKey: ADMINS_KEY }),
  });
}

export interface AdminActionTarget {
  admin: Admin;
  action: AdminActionType;
}

/** `onDone` runs when the record was handled or cannot be, not when a retry can help. */
export function useAdminAction(onDone: () => void) {
  const client = useQueryClient();
  const toast = useToast();

  return useMutation({
    mutationFn: ({ admin, action }: AdminActionTarget) => api.admins[action](admin.id),
    onSuccess: ({ message }) => toast.push({ variant: 'success', title: message }),
    onError: (error) => toast.push({ variant: 'error', title: getErrorMessage(error) }),
    // Returned so the dialog stays busy until the list is fresh.
    onSettled: async (_data, error) => {
      await client.invalidateQueries({ queryKey: ADMINS_KEY });
      const final = error instanceof ApiError && [403, 404, 409].includes(error.status);
      if (!error || final) onDone();
    },
  });
}
