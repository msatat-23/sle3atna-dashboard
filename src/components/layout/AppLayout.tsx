import { useState } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router';
import { tempAdmin } from '../../lib/tempAdmin';
import { useToast } from '../ui';
import { getPageTitle } from './navigation';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';

export function AppLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const toast = useToast();

  const pageTitle = getPageTitle(location.pathname);

  const handleLogout = () => {
    toast.push({
      variant: 'info',
      title: 'تم تسجيل الخروج (معاينة مؤقتة)',
    });
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex bg-canvas text-ink-primary">
      <Sidebar
        role={tempAdmin.role}
        mobileOpen={mobileMenuOpen}
        onMobileClose={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0 min-h-screen">
        <TopBar
          title={pageTitle}
          admin={tempAdmin}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
          onLogout={handleLogout}
        />

        <main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <div className="max-w-6xl mx-auto w-full">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
