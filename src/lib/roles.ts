import type { AdminRole } from '../types/api';

export function getRoleLabel(role: AdminRole): string {
  return role === 'SUPERADMIN' ? 'مشرف أعلى' : 'مشرف';
}
