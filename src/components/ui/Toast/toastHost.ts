import styles from './Toast.module.css';

/**
 * A modal <dialog> sits in the browser top layer and makes the rest of the page
 * inert. To keep toasts visible and clickable, their host element moves into the
 * most recently opened dialog, and is shown as a popover above it.
 */
const openModals: HTMLDialogElement[] = [];
let host: HTMLDivElement | null = null;

function place(element: HTMLDivElement) {
  const parent: HTMLElement = openModals[openModals.length - 1] ?? document.body;
  parent.appendChild(element);

  // Moving an element closes its popover, so it has to be shown again.
  if (typeof element.showPopover === 'function' && !element.matches(':popover-open')) {
    element.showPopover();
  }
}

export function getToastHost(): HTMLDivElement {
  if (!host) {
    host = document.createElement('div');
    host.className = styles.host;
    host.setAttribute('popover', 'manual');
    host.setAttribute('aria-label', 'الإشعارات');
    place(host);
  }
  return host;
}

/** Call right after showModal(). Returns the cleanup for when the dialog closes. */
export function registerModal(dialog: HTMLDialogElement): () => void {
  openModals.push(dialog);
  place(getToastHost());

  return () => {
    const index = openModals.lastIndexOf(dialog);
    if (index !== -1) openModals.splice(index, 1);
    place(getToastHost());
  };
}
