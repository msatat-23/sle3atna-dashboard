import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api, ApiError, getErrorMessage } from '../../../api';
import { useToast } from '../../../components/ui';
import type { Supplier, SupplierListQuery } from '../../../types/api';
import type { SupplierActionType } from '../model/supplierRules';

export const SUPPLIERS_KEY = ['suppliers'] as const;

export function useSupplierList(query: SupplierListQuery) {
  return useQuery({
    queryKey: [...SUPPLIERS_KEY, query],
    queryFn: () => api.suppliers.list(query),
  });
}

export interface SupplierActionTarget {
  supplier: Supplier;
  action: SupplierActionType;
}

const REQUESTS: Record<SupplierActionType, (id: string) => Promise<{ message: string }>> = {
  approve: (id) => api.suppliers.approve(id),
  // Reactivating uses the approve endpoint.
  reactivate: (id) => api.suppliers.approve(id),
  reject: (id) => api.suppliers.reject(id),
  suspend: (id) => api.suppliers.suspend(id),
};

/** `onDone` runs when the record was handled or is out of date, not when a retry can help. */
export function useSupplierAction(onDone: () => void) {
  const client = useQueryClient();
  const toast = useToast();

  return useMutation({
    mutationFn: ({ supplier, action }: SupplierActionTarget) => REQUESTS[action](supplier.id),
    onSuccess: ({ message }) => toast.push({ variant: 'success', title: message }),
    onError: (error) => toast.push({ variant: 'error', title: getErrorMessage(error) }),
    // Returned so the dialog stays busy until the list is fresh.
    onSettled: async (_data, error) => {
      await client.invalidateQueries({ queryKey: SUPPLIERS_KEY });
      const outdated = error instanceof ApiError && (error.status === 404 || error.status === 409);
      if (!error || outdated) onDone();
    },
  });
}
