import { cn } from './utils';

export type StatusKind =
  | 'ACTIVE'
  | 'PENDING'
  | 'SUSPENDED'
  | 'REJECTED'
  | 'INACTIVE'
  | 'INFO';

export interface StatusBadgeProps {
  status: StatusKind;
  label?: string;
  className?: string;
}

const statusStyles: Record<StatusKind, { defaultLabel: string; classes: string }> = {
  ACTIVE: {
    defaultLabel: 'نشط',
    classes:
      'text-status-success-text bg-status-success-bg border-status-success-border',
  },
  PENDING: {
    defaultLabel: 'قيد المراجعة',
    classes:
      'text-status-warning-text bg-status-warning-bg border-status-warning-border',
  },
  SUSPENDED: {
    defaultLabel: 'موقوف',
    classes:
      'text-status-suspended-text bg-status-suspended-bg border-status-suspended-border',
  },
  REJECTED: {
    defaultLabel: 'مرفوض',
    classes:
      'text-status-danger-text bg-status-danger-bg border-status-danger-border',
  },
  INACTIVE: {
    defaultLabel: 'غير مفعّل',
    classes:
      'text-status-inactive-text bg-status-inactive-bg border-status-inactive-border',
  },
  INFO: {
    defaultLabel: 'معلومة',
    classes: 'text-status-info-text bg-status-info-bg border-status-info-border',
  },
};

export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  const config = statusStyles[status];

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-md border type-label-sm whitespace-nowrap shrink-0',
        config.classes,
        className,
      )}
    >
      {label ?? config.defaultLabel}
    </span>
  );
}
