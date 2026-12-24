import { type ReactNode, useEffect, useId, useRef } from 'react';
import { CloseIcon } from './icons';
import { registerModal } from './toastHost';
import { cn } from './utils';

export type DialogSize = 'sm' | 'md' | 'lg';

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  size?: DialogSize;
  closeDisabled?: boolean;
  closeOnBackdropClick?: boolean;
  footer?: ReactNode;
  children?: ReactNode;
}

const sizeClasses: Record<DialogSize, string> = {
  sm: 'max-w-md',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
};

export function Dialog({
  open,
  onClose,
  title,
  description,
  size = 'md',
  closeDisabled = false,
  closeOnBackdropClick = true,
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
        if (closeOnBackdropClick && !closeDisabled && event.target === dialogRef.current) {
          onClose();
        }
      }}
      className={cn(
        'dialog-pop m-auto w-[calc(100%-2rem)] rounded-lg border border-border-default bg-surface p-0 text-ink-primary open:flex open:flex-col max-h-[calc(100vh-3rem)]',
        sizeClasses[size],
      )}
    >
      <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-border-default">
        <div className="space-y-1 min-w-0">
          <h2 id={titleId} className="type-heading-lg text-ink-primary">
            {title}
          </h2>
          {description && (
            <p id={descriptionId} className="type-body-sm text-ink-secondary">
              {description}
            </p>
          )}
        </div>
        <button
          type="button"
          disabled={closeDisabled}
          onClick={onClose}
          aria-label="إغلاق النافذة"
          className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-ink-muted hover:text-ink-primary hover:bg-surface-subtle transition-colors duration-150 shrink-0 cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-focus-ring"
        >
          <CloseIcon className="w-5 h-5" />
        </button>
      </div>

      {children && <div className="px-6 py-5 overflow-y-auto">{children}</div>}

      {footer && (
        <div className="flex flex-wrap items-center justify-end gap-3 px-6 py-4 border-t border-border-subtle bg-canvas">
          {footer}
        </div>
      )}
    </dialog>
  );
}
