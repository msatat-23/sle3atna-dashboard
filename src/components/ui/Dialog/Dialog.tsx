import { type ReactNode, useEffect, useId, useRef } from 'react';
import { CloseIcon } from '../icons/icons';
import { registerModal } from '../Toast/toastHost';
import { cn } from '../../../lib/cn';
import styles from './Dialog.module.css';

export type DialogSize = 'sm' | 'md';

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  size?: DialogSize;
  closeDisabled?: boolean;
  footer?: ReactNode;
  children?: ReactNode;
}

export function Dialog({
  open,
  onClose,
  title,
  description,
  size = 'md',
  closeDisabled = false,
  footer,
  children,
}: DialogProps) {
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
        if (!closeDisabled) onClose();
      }}
      onClick={(event) => {
        if (!closeDisabled && event.target === dialogRef.current) {
          onClose();
        }
      }}
      className={cn(styles.dialog, styles[size])}
    >
      <div className={styles.header}>
        <div className={styles.heading}>
          <h2 id={titleId} className={cn('type-heading-lg', styles.title)}>
            {title}
          </h2>
          {description && (
            <p id={descriptionId} className={cn('type-body-sm', styles.description)}>
              {description}
            </p>
          )}
        </div>
        <button
          type="button"
          disabled={closeDisabled}
          onClick={onClose}
          aria-label="إغلاق النافذة"
          className={styles.close}
        >
          <CloseIcon className={styles.closeIcon} />
        </button>
      </div>

      {children && <div className={styles.body}>{children}</div>}

      {footer && (
        <div className={styles.footer}>
          {footer}
        </div>
      )}
    </dialog>
  );
}
