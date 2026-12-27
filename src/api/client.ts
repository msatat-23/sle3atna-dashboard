import type * as T from '../types/api';

/** Every request the dashboard can make. Implemented by the real and mock clients. */
export interface ApiClient {
  auth: {
    login(body: T.LoginBody): Promise<T.AuthAdmin>;
    me(): Promise<T.CurrentAdmin>;
    logout(): Promise<T.LogoutResponse>;
    forgotPassword(body: T.ForgotPasswordBody): Promise<T.MessageResponse>;
    resetPassword(body: T.ResetPasswordBody): Promise<T.MessageResponse>;
  };
  suppliers: {
    list(query?: T.SupplierListQuery): Promise<T.Paginated<T.Supplier>>;
    approve(id: string): Promise<T.MessageResponse>;
    reject(id: string): Promise<T.MessageResponse>;
    suspend(id: string): Promise<T.MessageResponse>;
  };
  shops: {
    list(query?: T.ShopListQuery): Promise<T.Paginated<T.Shop>>;
    suspend(id: string): Promise<T.MessageResponse>;
    activate(id: string): Promise<T.MessageResponse>;
  };
  categories: {
    list(): Promise<T.CategoryNode[]>;
    create(body: T.CreateCategoryBody): Promise<T.Category>;
    update(id: string, body: T.UpdateCategoryBody): Promise<T.Category>;
  };
  admins: {
    list(query?: T.PageQuery): Promise<T.Paginated<T.Admin>>;
    create(body: T.CreateAdminBody): Promise<T.CreatedAdmin>;
    suspend(id: string): Promise<T.MessageResponse>;
    activate(id: string): Promise<T.MessageResponse>;
  };
}
