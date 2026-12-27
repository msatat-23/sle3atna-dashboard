import { useState } from 'react';
import { Outlet, useLocation } from 'react-router';
import { useLogout } from '../../features/auth/hooks/useLogout';
import { useCurrentAdmin } from '../../features/auth/hooks/useSession';
import { getPageTitle } from './navigation';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import styles from './AppLayout.module.css';

export function AppLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const admin = useCurrentAdmin();
  const logout = useLogout();

  const pageTitle = getPageTitle(location.pathname);

  return (
    <div className={styles.root}>
      <Sidebar
        role={admin.role}
        mobileOpen={mobileMenuOpen}
        onMobileClose={() => setMobileMenuOpen(false)}
      />

      <div className={styles.column}>
        <TopBar
          title={pageTitle}
          admin={admin}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onLogout={() => logout.mutate()}
          loggingOut={logout.isPending}
        />

        <main className={styles.main}>
          <div className={styles.content}>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
