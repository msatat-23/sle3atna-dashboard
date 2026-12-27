import { useState } from 'react';
import { Navigate, Outlet, useLocation } from 'react-router';
import { ApiError, getErrorMessage } from '../api';
import { ErrorState } from '../components/ui';
import { SessionLoading, SessionProblem } from '../features/auth/components/SessionScreens';
import { useLogout } from '../features/auth/hooks/useLogout';
import { useCurrentAdmin, useSession } from '../features/auth/hooks/useSession';

/** Renders the dashboard only for a signed-in admin. */
export function RequireSession() {
  const session = useSession();
  const location = useLocation();
  const logout = useLogout();
  const [wasSignedIn, setWasSignedIn] = useState(false);
  if (session.data && !wasSignedIn) setWasSignedIn(true);

  if (session.isPending) return <SessionLoading />;

  if (session.data === undefined) {
    const forbidden = session.error instanceof ApiError && session.error.status === 403;
    return forbidden ? (
      <SessionProblem
        title="لا تملك صلاحية الوصول"
        description="هذا الحساب غير نشط. يرجى التواصل مع المشرف الأعلى."
        actionLabel="العودة لتسجيل الدخول"
        onAction={() => logout.mutate()}
        busy={logout.isPending}
      />
    ) : (
      <SessionProblem
        title="تعذّر التحقق من الجلسة"
        description={getErrorMessage(session.error)}
        actionLabel="إعادة المحاولة"
        onAction={() => void session.refetch()}
      />
    );
  }

  if (session.data === null) {
    // Return to the requested page after sign-in, but not after signing out.
    const from = wasSignedIn ? undefined : `${location.pathname}${location.search}`;
    return <Navigate to="/login" replace state={{ from }} />;
  }

  return <Outlet />;
}

/** Keeps signed-in admins away from the login and password screens. */
export function PublicOnly() {
  const { data } = useSession();
  const state = useLocation().state as { from?: unknown } | null;

  if (!data) return <Outlet />;

  const from = typeof state?.from === 'string' && /^\/(?!\/)/.test(state.from) ? state.from : '/';
  return <Navigate to={from} replace />;
}

export function RequireSuperAdmin() {
  if (useCurrentAdmin().role === 'SUPERADMIN') return <Outlet />;

  return (
    <ErrorState
      title="لا تملك صلاحية الوصول"
      description="هذه الصفحة متاحة للمشرف الأعلى فقط."
    />
  );
}
