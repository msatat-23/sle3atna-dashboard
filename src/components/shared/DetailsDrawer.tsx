import { type ReactNode, useEffect, useId, useRef } from 'react';
import { CloseIcon, registerModal } from '../ui';
import { cn } from '../../lib/cn';
import styles from './DetailsDrawer.module.css';

export interface DetailsDrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  footer?: ReactNode;
  children?: ReactNode;
}

/**
 * Accessible side drawer built on native <dialog> and showModal().
 * Anchors to the inline-end edge (left side in RTL, opposite the right sidebar)
 * and collapses to full width on narrow mobile viewports.
 */
export function DetailsDrawer({
  open,
  onClose,
  title,
  description,
  footer,
  children,
}: DetailsDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (!open) {
      if (dialog.open) dialog.close();
      return;
    }

    if (!dialog.open) dialog.showModal();
    return registerModal(dialog);
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
      className={styles.drawer}
    >
      <div className={styles.header}>
        <div className={styles.heading}>
          <h2 id={titleId} className={cn(styles.title, 'type-heading-lg')}>
            {title}
          </h2>
          {description && (
            <p id={descriptionId} className={cn(styles.description, 'type-body-sm')}>
              {description}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق اللوحة"
          className={styles.close}
        >
          <CloseIcon className={styles.closeIcon} />
        </button>
      </div>

      <div className={styles.body}>{children}</div>

      {footer && (
        <div className={styles.footer}>
          {footer}
        </div>
      )}
    </dialog>
  );
}

export function DetailList({ children }: { children: ReactNode }) {
  return <dl className={styles.list}>{children}</dl>;
}

export function DetailRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className={styles.row}>
      <dt className={cn(styles.label, 'type-label-sm')}>{label}</dt>
      <dd className={cn(styles.value, 'type-body-sm')}>
        {children}
      </dd>
    </div>
  );
}
