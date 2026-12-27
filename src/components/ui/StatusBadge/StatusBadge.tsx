import { cn } from '../../../lib/cn';
import styles from './StatusBadge.module.css';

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
    classes: styles.success,
  },
  PENDING: {
    defaultLabel: 'قيد المراجعة',
    classes: styles.warning,
  },
  SUSPENDED: {
    defaultLabel: 'موقوف',
    classes: styles.suspended,
  },
  REJECTED: {
    defaultLabel: 'مرفوض',
    classes: styles.danger,
  },
  INACTIVE: {
    defaultLabel: 'غير مفعّل',
    classes: styles.inactive,
  },
  INFO: {
    defaultLabel: 'معلومة',
    classes: styles.info,
  },
};

export function StatusBadge({ status, label, className }: StatusBadgeProps) {
  const config = statusStyles[status];

  return (
    <span
      className={cn(
        styles.badge,
        'type-label-sm',
        config.classes,
        className,
      )}
    >
      {label ?? config.defaultLabel}
    </span>
  );
}
