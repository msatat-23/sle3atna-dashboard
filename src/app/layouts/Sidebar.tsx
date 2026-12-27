import { type ComponentType, type SVGProps, useEffect, useRef } from 'react';
import { NavLink } from 'react-router';
import type { AdminRole } from '../../types/api';
import {
  AdminsIcon,
  CategoriesIcon,
  CloseIcon,
  OverviewIcon,
  ShopsIcon,
  SuppliersIcon,
  registerModal,
} from '../../components/ui';
import { cn } from '../../lib/cn';
import { Logo } from '../../components/shared/Logo';
import { getNavItems, type NavItemId } from './navigation';
import styles from './Sidebar.module.css';

const navIcons: Record<NavItemId, ComponentType<SVGProps<SVGSVGElement>>> = {
  overview: OverviewIcon,
  suppliers: SuppliersIcon,
  shops: ShopsIcon,
  categories: CategoriesIcon,
  admins: AdminsIcon,
};

export interface SidebarProps {
  role: AdminRole;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

function SidebarNavContent({
  role,
  onNavigate,
}: {
  role: AdminRole;
  onNavigate?: () => void;
}) {
  const items = getNavItems(role);

  return (
    <nav aria-label="التنقل الرئيسي" className={styles.nav}>
      {items.map((item) => {
        const Icon = navIcons[item.id];
        return (
          <NavLink
            key={item.id}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(styles.link, 'type-body-sm', isActive && styles.linkActive)
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={cn(styles.icon, isActive && styles.iconActive)}
                />
                <span>{item.label}</span>
              </>
            )}
          </NavLink>
        );
      })}
    </nav>
  );
}

export function Sidebar({ role, mobileOpen, onMobileClose }: SidebarProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!mobileOpen) {
      if (dialog.open) dialog.close();
      return;
    }

    if (!dialog.open) dialog.showModal();
    return registerModal(dialog);
  }, [mobileOpen]);

  return (
    <>
      {/* Desktop: fixed-width right sidebar (start edge in RTL) */}
      <aside className={styles.aside}>
        <div className={styles.header}>
          <NavLink
            to="/"
            className={styles.logoLink}
          >
            <Logo inverse />
          </NavLink>
        </div>

        <SidebarNavContent role={role} />

        <div className={styles.footer}>
          <p className={cn(styles.footerText, 'type-label-sm')}>لوحة إدارة المنصة</p>
        </div>
      </aside>

      {/* Mobile / Tablet: native <dialog> drawer on start (right) edge */}
      <dialog
        ref={dialogRef}
        aria-label="قائمة التنقل"
        onCancel={(event) => {
          event.preventDefault();
          onMobileClose();
        }}
        onClick={(event) => {
          if (event.target === dialogRef.current) {
            onMobileClose();
          }
        }}
        className={styles.drawer}
      >
        <div className={cn(styles.header, styles.drawerHeader)}>
          <NavLink
            to="/"
            onClick={onMobileClose}
            className={styles.logoLink}
          >
            <Logo inverse />
          </NavLink>
          <button
            type="button"
            onClick={onMobileClose}
            aria-label="إغلاق القائمة"
            className={styles.close}
          >
            <CloseIcon className={styles.closeIcon} />
          </button>
        </div>

        <SidebarNavContent role={role} onNavigate={onMobileClose} />

        <div className={styles.footer}>
          <p className={cn(styles.footerText, 'type-label-sm')}>لوحة إدارة المنصة</p>
        </div>
      </dialog>
    </>
  );
}
