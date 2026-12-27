import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api, ApiError, getErrorMessage } from '../../../api';
import { useToast } from '../../../components/ui';
import type { Shop, ShopListQuery } from '../../../types/api';
import type { ShopActionType } from '../model/shopRules';

export const SHOPS_KEY = ['shops'] as const;

export function useShopList(query: ShopListQuery) {
  return useQuery({
    queryKey: [...SHOPS_KEY, query],
    queryFn: () => api.shops.list(query),
  });
}

export interface ShopActionTarget {
  shop: Shop;
  action: ShopActionType;
}

/** `onDone` runs when the record was handled or is out of date, not when a retry can help. */
export function useShopAction(onDone: () => void) {
  const client = useQueryClient();
  const toast = useToast();

  return useMutation({
    mutationFn: ({ shop, action }: ShopActionTarget) => api.shops[action](shop.id),
    onSuccess: ({ message }) => toast.push({ variant: 'success', title: message }),
    onError: (error) => toast.push({ variant: 'error', title: getErrorMessage(error) }),
    // Returned so the dialog stays busy until the list is fresh.
    onSettled: async (_data, error) => {
      await client.invalidateQueries({ queryKey: SHOPS_KEY });
      const outdated = error instanceof ApiError && (error.status === 404 || error.status === 409);
      if (!error || outdated) onDone();
    },
  });
}
