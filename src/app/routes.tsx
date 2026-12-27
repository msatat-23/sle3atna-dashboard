import { Route, Routes } from 'react-router';
import { AppLayout } from './layouts/AppLayout';
import { AuthLayout } from './layouts/AuthLayout';
import { AdminsPage } from '../features/admins/AdminsPage';
import { ForgotPasswordPage } from '../features/auth/ForgotPasswordPage';
import { LoginPage } from '../features/auth/LoginPage';
import { ResetPasswordPage } from '../features/auth/ResetPasswordPage';
import { CategoriesPage } from '../features/categories/CategoriesPage';
import { NotFoundPage } from './NotFoundPage';
import { OverviewPage } from '../features/overview/OverviewPage';
import { ShopsPage } from '../features/shops/ShopsPage';
import { SuppliersPage } from '../features/suppliers/SuppliersPage';
import { PublicOnly, RequireSession, RequireSuperAdmin } from './guards';

/** Declarative route tree. Guards decide who sees each group. */
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicOnly />}>
        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
        </Route>
      </Route>

      <Route element={<RequireSession />}>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<OverviewPage />} />
          <Route path="suppliers" element={<SuppliersPage />} />
          <Route path="shops" element={<ShopsPage />} />
          <Route path="categories" element={<CategoriesPage />} />
          <Route element={<RequireSuperAdmin />}>
            <Route path="admins" element={<AdminsPage />} />
          </Route>
        </Route>
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
