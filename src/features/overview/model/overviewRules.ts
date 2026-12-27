import type { StatTone } from '../../../components/ui';

export interface OverviewCounts {
  pendingSuppliers: number;
  activeSuppliers: number;
  activeShops: number;
  suspendedShops: number;
}

export type OverviewCardId =
  | 'pendingSuppliers'
  | 'activeSuppliers'
  | 'activeShops'
  | 'suspendedShops';

export interface OverviewCardItem {
  readonly id: OverviewCardId;
  readonly label: string;
  readonly value: number;
  readonly description: string;
  readonly tone: StatTone;
  readonly to: string;
}

export const PENDING_SUPPLIERS_PATH = '/suppliers?status=PENDING';
export const ACTIVE_SUPPLIERS_PATH = '/suppliers?status=ACTIVE';
export const ALL_SUPPLIERS_PATH = '/suppliers';
export const ACTIVE_SHOPS_PATH = '/shops?status=ACTIVE';
export const SUSPENDED_SHOPS_PATH = '/shops?status=SUSPENDED';

export function buildOverviewCards(counts: OverviewCounts): readonly OverviewCardItem[] {
  return [
    {
      id: 'pendingSuppliers',
      label: 'موردون قيد المراجعة',
      value: counts.pendingSuppliers,
      description: 'عرض طلبات الانضمام',
      tone: counts.pendingSuppliers > 0 ? 'warning' : 'default',
      to: PENDING_SUPPLIERS_PATH,
    },
    {
      id: 'activeSuppliers',
      label: 'موردون نشطون',
      value: counts.activeSuppliers,
      description: 'عرض الموردين النشطين',
      tone: 'success',
      to: ACTIVE_SUPPLIERS_PATH,
    },
    {
      id: 'activeShops',
      label: 'متاجر نشطة',
      value: counts.activeShops,
      description: 'عرض المتاجر النشطة',
      tone: 'accent',
      to: ACTIVE_SHOPS_PATH,
    },
    {
      id: 'suspendedShops',
      label: 'متاجر موقوفة',
      value: counts.suspendedShops,
      description: 'عرض المتاجر الموقوفة',
      tone: counts.suspendedShops > 0 ? 'danger' : 'default',
      to: SUSPENDED_SHOPS_PATH,
    },
  ];
}

export function formatPendingSuppliersMessage(count: number): string {
  if (count <= 0) {
    return 'تمت مراجعة جميع طلبات الموردين الحالية. ستظهر الطلبات الجديدة هنا فور وصولها.';
  }
  if (count === 1) {
    return 'يوجد طلب مورد واحد بانتظار المراجعة والاعتماد.';
  }
  if (count === 2) {
    return 'يوجد طلبا موردين بانتظار المراجعة والاعتماد.';
  }
  if (count <= 10) {
    return `يوجد ${count} طلبات موردين بانتظار المراجعة والاعتماد.`;
  }
  return `يوجد ${count} طلب مورد بانتظار المراجعة والاعتماد.`;
}

export function hasPendingSuppliers(counts: OverviewCounts): boolean {
  return counts.pendingSuppliers > 0;
}
