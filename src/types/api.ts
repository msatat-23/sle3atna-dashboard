/**
 * API contract types matching the Sel3atna Admin API specification exactly.
 * Design-only: no API client or fetching logic is attached here.
 */

import type { AdminRole } from './admin';

export type { AdminRole };
export type AdminStatus = 'ACTIVE' | 'PENDING' | 'SUSPENDED';
export type SupplierStatus = 'PENDING' | 'ACTIVE' | 'SUSPENDED' | 'REJECTED';
export type ShopStatus = 'ACTIVE' | 'SUSPENDED';

export interface Admin {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  status: AdminStatus;
  createdAt?: string;
}

export interface Paginated<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface AccountRow {
  id: string;
  email: string;
  phone: string;
  address: string;
  emailVerified: boolean;
  createdAt: string;
}

export interface Supplier extends AccountRow {
  companyName: string;
  contactName: string;
  status: SupplierStatus;
}

export interface Shop extends AccountRow {
  shopName: string;
  ownerName: string;
  status: ShopStatus;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  parentId: string | null;
  isActive: boolean;
  createdAt: string;
}

export type CategoryNode = Category & { children: Category[] };
