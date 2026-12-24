import { type ComponentType, type SVGProps, useEffect, useRef } from 'react';
import { NavLink } from 'react-router';
import type { AdminRole } from '../../types/admin';
import {
  AdminsIcon,
  CategoriesIcon,
  CloseIcon,
  OverviewIcon,
  ShopsIcon,
  SuppliersIcon,
  cn,
  registerModal,
} from '../ui';
import { Logo } from './Logo';
import { getNavItems, type NavItemId } from './navigation';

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
    <nav aria-label="التنقل الرئيسي" className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
      {items.map((item) => {
        const Icon = navIcons[item.id];
        return (
          <NavLink
            key={item.id}
            to={item.to}
            end={item.end}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 px-3.5 py-2.5 rounded-lg type-body-sm whitespace-nowrap transition-colors duration-150',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400',
                isActive
                  ? 'bg-sidebar-active text-ink-inverse'
                  : 'text-ink-inverse-muted hover:bg-sidebar-hover hover:text-ink-inverse',
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={cn(
                    'w-5 h-5 shrink-0',
                    isActive ? 'text-teal-300' : 'text-ink-inverse-muted',
                  )}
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
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:shrink-0 bg-sidebar text-ink-inverse border-e border-navy-700 h-screen sticky top-0">
        <div className="h-16 px-5 flex items-center border-b border-navy-700 shrink-0">
          <NavLink
            to="/"
            className="text-ink-inverse focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 rounded-md"
          >
            <Logo inverse />
          </NavLink>
        </div>

        <SidebarNavContent role={role} />

        <div className="px-5 py-4 border-t border-navy-700 shrink-0">
          <p className="type-label-sm text-ink-inverse-muted">لوحة إدارة المنصة</p>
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
        className="drawer-slide-start lg:hidden m-0 ms-0 me-auto fixed inset-y-0 start-0 h-dvh max-h-dvh w-72 max-w-full bg-sidebar text-ink-inverse p-0 border-0 border-e border-navy-700 open:flex open:flex-col"
      >
        <div className="h-16 px-5 flex items-center justify-between gap-3 border-b border-navy-700 shrink-0">
          <NavLink
            to="/"
            onClick={onMobileClose}
            className="text-ink-inverse focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400 rounded-md"
          >
            <Logo inverse />
          </NavLink>
          <button
            type="button"
            onClick={onMobileClose}
            aria-label="إغلاق القائمة"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-ink-inverse-muted hover:text-ink-inverse hover:bg-sidebar-hover transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-teal-400"
          >
            <CloseIcon className="w-5 h-5" />
          </button>
        </div>

        <SidebarNavContent role={role} onNavigate={onMobileClose} />

        <div className="px-5 py-4 border-t border-navy-700 shrink-0">
          <p className="type-label-sm text-ink-inverse-muted">لوحة إدارة المنصة</p>
        </div>
      </dialog>
    </>
  );
}
