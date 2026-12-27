/**
 * Types of the Sel3atna Admin API contract. The API specification is the source
 * of truth: add nothing here that it does not describe.
 */

export type AdminRole = 'ADMIN' | 'SUPERADMIN';
export type AdminStatus = 'ACTIVE' | 'PENDING' | 'SUSPENDED';
export type ShopStatus = 'ACTIVE' | 'SUSPENDED';
export type SupplierStatus = 'PENDING' | 'ACTIVE' | 'SUSPENDED' | 'REJECTED';

/* ---------- Records ---------- */

export interface Admin {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  status: AdminStatus;
  /** Returned by the admins list only. */
  createdAt?: string;
}

export interface AccountRow {
  id: string;
  email: string;
  phone: string;
  address: string;
  emailVerified: boolean;
  createdAt: string;
}

export interface Shop extends AccountRow {
  shopName: string;
  ownerName: string;
  status: ShopStatus;
}

export interface Supplier extends AccountRow {
  companyName: string;
  contactName: string;
  status: SupplierStatus;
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

/* ---------- Lists ---------- */

export interface Paginated<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

/** page: minimum 1, default 1. limit: 1 to 100, default 20. */
export interface PageQuery {
  page?: number;
  limit?: number;
}

export interface SupplierListQuery extends PageQuery {
  status?: SupplierStatus;
}

export interface ShopListQuery extends PageQuery {
  status?: ShopStatus;
}

/* ---------- Authentication ---------- */

/** POST /admin/auth/login */
export interface LoginBody {
  email: string;
  password: string;
}

/** The signed-in admin, as returned by login (no status). */
export type AuthAdmin = Pick<Admin, 'id' | 'name' | 'email' | 'role'>;

/** GET /admin/auth/me */
export type CurrentAdmin = AuthAdmin & Pick<Admin, 'status'>;

/** POST /admin/auth/logout */
export interface LogoutResponse {
  ok: boolean;
}

/** POST /admin/auth/forgot-password */
export interface ForgotPasswordBody {
  email: string;
}

/** POST /admin/auth/reset-password */
export interface ResetPasswordBody {
  email: string;
  otp: string;
  newPassword: string;
}

/* ---------- Admins and categories ---------- */

/** POST /admin/admins */
export interface CreateAdminBody {
  name: string;
  email: string;
  password: string;
}

export type CreatedAdmin = Omit<Admin, 'createdAt'>;

/** POST /admin/categories. Omit parentId for a root category. */
export interface CreateCategoryBody {
  name: string;
  parentId?: string;
}

/** PATCH /admin/categories/:id. Send only what changes. */
export interface UpdateCategoryBody {
  name?: string;
  isActive?: boolean;
}

/* ---------- Shared responses ---------- */

/** Actions and password endpoints answer with an Arabic message. */
export interface MessageResponse {
  message: string;
}

/** Error body. `message` is an array for validation errors (400). */
export interface ApiErrorBody {
  statusCode: number;
  message: string | string[];
  error: string;
}
