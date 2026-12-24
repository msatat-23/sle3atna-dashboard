import { type ReactNode, useEffect, useId, useRef } from 'react';
import { CloseIcon, registerModal } from '../ui';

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
      className="drawer-slide-end m-0 ms-auto me-0 h-dvh max-h-dvh w-full max-w-md border-s border-border-default bg-surface p-0 text-ink-primary open:flex open:flex-col"
    >
      <div className="flex items-start justify-between gap-4 px-6 py-5 border-b border-border-default shrink-0">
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
          onClick={onClose}
          aria-label="إغلاق اللوحة"
          className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-ink-muted hover:text-ink-primary hover:bg-surface-subtle transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-focus-ring"
        >
          <CloseIcon className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>

      {footer && (
        <div className="px-6 py-4 border-t border-border-subtle bg-canvas shrink-0">
          {footer}
        </div>
      )}
    </dialog>
  );
}

export function DetailList({ children }: { children: ReactNode }) {
  return <dl className="divide-y divide-border-subtle">{children}</dl>;
}

export function DetailRow({
  label,
  children,
}: {
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4">
      <dt className="type-label-sm text-ink-muted shrink-0">{label}</dt>
      <dd className="type-body-sm text-ink-primary sm:text-end min-w-0 break-words">
        {children}
      </dd>
    </div>
  );
}
