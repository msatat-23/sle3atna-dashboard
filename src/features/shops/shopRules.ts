import type { Shop, ShopStatus } from '../../types/api';

export type ShopFilter = 'ALL' | ShopStatus;
export type ShopActionType = 'suspend' | 'activate';

export interface ShopActionSpec {
  action: ShopActionType;
  label: string;
  variant: 'danger' | 'primary';
}

export const SHOP_FILTER_ORDER: readonly ShopFilter[] = [
  'ALL',
  'ACTIVE',
  'SUSPENDED',
];

/** Reads the ?status= query value; anything unknown shows all shops. */
export function parseShopFilter(value: string | null): ShopFilter {
  return SHOP_FILTER_ORDER.find((filter) => filter === value) ?? 'ALL';
}

export const SHOP_FILTER_LABELS: Record<ShopFilter, string> = {
  ALL: 'الكل',
  ACTIVE: 'نشط',
  SUSPENDED: 'موقوف',
};

export const SHOP_EMPTY_COPY: Record<
  ShopFilter,
  { title: string; description: string }
> = {
  ALL: {
    title: 'لا توجد متاجر مسجّلة بعد',
    description: 'ستظهر المتاجر المسجّلة في المنصة هنا بمجرد انضمامها.',
  },
  ACTIVE: {
    title: 'لا توجد متاجر نشطة حاليًا',
    description: 'ستظهر المتاجر النشطة هنا بمجرد تفعيل حساباتها.',
  },
  SUSPENDED: {
    title: 'لا توجد متاجر موقوفة',
    description: 'لا توجد حسابات متاجر موقوفة في الوقت الحالي.',
  },
};

/**
 * Returns the exact allowed action for a shop row per specification:
 * - ACTIVE: Suspend
 * - SUSPENDED: Activate
 */
export function getShopAction(shop: Pick<Shop, 'status'>): ShopActionSpec {
  if (shop.status === 'ACTIVE') {
    return {
      action: 'suspend',
      label: 'إيقاف',
      variant: 'danger',
    };
  }

  return {
    action: 'activate',
    label: 'تفعيل',
    variant: 'primary',
  };
}

export function filterShopsByTab(
  shops: readonly Shop[],
  filter: ShopFilter,
): Shop[] {
  if (filter === 'ALL') return [...shops];
  return shops.filter((shop) => shop.status === filter);
}
