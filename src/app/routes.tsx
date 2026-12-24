import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router';
import { AppLayout, AuthLayout } from '../components/layout';
import { AdminsPage } from '../features/admins/AdminsPage';
import { ForgotPasswordPage } from '../features/auth/ForgotPasswordPage';
import { LoginPage } from '../features/auth/LoginPage';
import { ResetPasswordPage } from '../features/auth/ResetPasswordPage';
import { CategoriesPage } from '../features/categories/CategoriesPage';
import { NotFoundPage } from '../features/NotFoundPage';
import { OverviewPage } from '../features/overview/OverviewPage';
import { ShopsPage } from '../features/shops/ShopsPage';
import { SuppliersPage } from '../features/suppliers/SuppliersPage';
import type { AdminRole } from '../types/admin';

// Component gallery for development; not included in the production build.
const DesignSystemPage = import.meta.env.DEV
  ? lazy(() =>
      import('../design-system/DesignSystemPage').then((module) => ({
        default: module.DesignSystemPage,
      })),
    )
  : null;

export interface AppRoutesProps {
  role: AdminRole;
}

/**
 * Declarative route tree built with React Router <Routes> and <Route>.
 * Exposes /admins only when the active admin role is SUPERADMIN.
 */
export function AppRoutes({ role }: AppRoutesProps) {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password" element={<ResetPasswordPage />} />
      </Route>

      <Route path="/" element={<AppLayout />}>
        <Route index element={<OverviewPage />} />
        <Route path="suppliers" element={<SuppliersPage />} />
        <Route path="shops" element={<ShopsPage />} />
        <Route path="categories" element={<CategoriesPage />} />
        {role === 'SUPERADMIN' && <Route path="admins" element={<AdminsPage />} />}
      </Route>

      {DesignSystemPage && (
        <Route
          path="/design-system"
          element={
            <Suspense fallback={null}>
              <DesignSystemPage />
            </Suspense>
          }
        />
      )}
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
