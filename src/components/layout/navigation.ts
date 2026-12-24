import type { AdminRole } from '../../types/admin';

export type NavItemId = 'overview' | 'suppliers' | 'shops' | 'categories' | 'admins';

export interface NavItemConfig {
  readonly id: NavItemId;
  readonly label: string;
  readonly to: string;
  readonly end?: boolean;
  readonly superAdminOnly?: boolean;
}

export const ALL_NAV_ITEMS: readonly NavItemConfig[] = [
  { id: 'overview', label: 'نظرة عامة', to: '/', end: true },
  { id: 'suppliers', label: 'الموردون', to: '/suppliers' },
  { id: 'shops', label: 'المتاجر', to: '/shops' },
  { id: 'categories', label: 'التصنيفات', to: '/categories' },
  { id: 'admins', label: 'المشرفون', to: '/admins', superAdminOnly: true },
];

export function getNavItems(role: AdminRole): readonly NavItemConfig[] {
  return ALL_NAV_ITEMS.filter((item) => !item.superAdminOnly || role === 'SUPERADMIN');
}

export function getRoleLabel(role: AdminRole): string {
  return role === 'SUPERADMIN' ? 'مشرف أعلى' : 'مشرف';
}

export function getPageTitle(pathname: string): string {
  const normalized = pathname !== '/' && pathname.endsWith('/')
    ? pathname.slice(0, -1)
    : pathname;

  const matched = ALL_NAV_ITEMS.find((item) =>
    item.end ? normalized === item.to : normalized === item.to || normalized.startsWith(`${item.to}/`),
  );

  return matched ? matched.label : 'لوحة التحكم';
}
