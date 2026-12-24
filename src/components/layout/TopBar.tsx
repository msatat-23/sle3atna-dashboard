import type { CurrentAdmin } from '../../types/admin';
import { Button, LogOutIcon, MenuIcon, StatusBadge } from '../ui';
import { getRoleLabel } from './navigation';

export interface TopBarProps {
  title: string;
  admin: CurrentAdmin;
  onOpenMobileMenu: () => void;
  onLogout: () => void;
}

export function TopBar({ title, admin, onOpenMobileMenu, onLogout }: TopBarProps) {
  return (
    <header className="sticky top-0 z-20 h-16 bg-surface border-b border-border-default px-4 sm:px-6 flex items-center justify-between gap-4 shrink-0">
      <div className="flex items-center gap-3 min-w-0">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="فتح القائمة"
          className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-border-default bg-surface text-ink-primary hover:bg-surface-subtle transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <MenuIcon className="w-5 h-5" />
        </button>

        <span className="type-heading-md text-ink-primary truncate">{title}</span>
      </div>

      <div className="flex items-center gap-3 sm:gap-4 shrink-0">
        <div className="hidden sm:flex items-center gap-2.5">
          <span className="type-body-sm text-ink-primary whitespace-nowrap">
            {admin.name}
          </span>
          <StatusBadge
            status={admin.role === 'SUPERADMIN' ? 'INFO' : 'INACTIVE'}
            label={getRoleLabel(admin.role)}
          />
        </div>

        <Button
          variant="secondary"
          size="sm"
          startIcon={<LogOutIcon className="w-4 h-4" />}
          onClick={onLogout}
          aria-label="تسجيل الخروج"
        >
          <span className="hidden sm:inline">تسجيل الخروج</span>
        </Button>
      </div>
    </header>
  );
}
