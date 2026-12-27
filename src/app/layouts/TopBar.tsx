import type { AuthAdmin } from '../../types/api';
import { Button, LogOutIcon, MenuIcon, StatusBadge } from '../../components/ui';
import { getRoleLabel } from '../../lib/roles';
import { cn } from '../../lib/cn';
import styles from './TopBar.module.css';

export interface TopBarProps {
  title: string;
  admin: AuthAdmin;
  onOpenMobileMenu: () => void;
  onLogout: () => void;
  loggingOut?: boolean;
}

export function TopBar({ title, admin, onOpenMobileMenu, onLogout, loggingOut }: TopBarProps) {
  return (
    <header className={styles.topBar}>
      <div className={styles.start}>
        <button
          type="button"
          onClick={onOpenMobileMenu}
          aria-label="فتح القائمة"
          className={styles.menuButton}
        >
          <MenuIcon className={styles.menuIcon} />
        </button>

        <span className={cn(styles.title, 'type-heading-md')}>{title}</span>
      </div>

      <div className={styles.end}>
        <div className={styles.account}>
          <span className={cn(styles.name, 'type-body-sm')}>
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
          startIcon={<LogOutIcon className={styles.logoutIcon} />}
          onClick={onLogout}
          loading={loggingOut}
          aria-label="تسجيل الخروج"
        >
          <span className={styles.logoutLabel}>تسجيل الخروج</span>
        </Button>
      </div>
    </header>
  );
}
