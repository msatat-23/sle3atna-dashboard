/**
 * Pure helper utilities for base UI components.
 * Decoupled from React/DOM so behavior can be tested via node:test.
 */

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

/**
 * Computes the next active tab index for keyboard navigation.
 * Reverses ArrowLeft / ArrowRight correctly in RTL mode.
 */
export function getNextTabIndex(
  currentIndex: number,
  total: number,
  key: string,
  dir: 'rtl' | 'ltr' = 'rtl',
): number | null {
  if (total <= 0) return null;

  if (key === 'Home') return 0;
  if (key === 'End') return total - 1;

  const isNextKey = dir === 'rtl' ? key === 'ArrowLeft' : key === 'ArrowRight';
  const isPrevKey = dir === 'rtl' ? key === 'ArrowRight' : key === 'ArrowLeft';

  if (isNextKey) return (currentIndex + 1) % total;
  if (isPrevKey) return (currentIndex - 1 + total) % total;

  return null;
}

/**
 * Keeps only ASCII digits (and converts Arabic-Indic digits ٠-٩ to 0-9).
 */
export function normalizeOtpDigits(raw: string, maxLength?: number): string {
  const converted = raw.replace(/[٠-٩]/g, (ch) => String(ch.charCodeAt(0) - 0x0660));
  const digitsOnly = converted.replace(/\D/g, '');
  return typeof maxLength === 'number' ? digitsOnly.slice(0, maxLength) : digitsOnly;
}

/** Splits an OTP value into slots. A space marks an empty slot. */
export function toOtpSlots(value: string, length: number): string[] {
  return Array.from({ length }, (_, idx) => (value[idx] ?? '').trim());
}

/** Joins slots back without shifting digits; trailing empty slots are dropped. */
export function joinOtpSlots(slots: readonly string[]): string {
  return slots.map((slot) => slot || ' ').join('').trimEnd();
}

/**
 * Applies a pasted string starting at startIndex in an OTP array.
 */
export function applyOtpPaste(
  currentValue: string,
  startIndex: number,
  pastedText: string,
  length: number,
): { value: string; nextFocusIndex: number } {
  const digits = normalizeOtpDigits(pastedText);
  const chars = toOtpSlots(currentValue, length);

  if (digits.length === 0) {
    return { value: joinOtpSlots(chars), nextFocusIndex: Math.min(startIndex, length - 1) };
  }

  let cursor = Math.max(0, Math.min(startIndex, length - 1));
  for (let i = 0; i < digits.length && cursor < length; i += 1) {
    chars[cursor] = digits[i];
    cursor += 1;
  }

  const nextFocusIndex = Math.min(cursor, length - 1);
  return { value: joinOtpSlots(chars), nextFocusIndex };
}

/**
 * Computes pagination boundaries and total pages.
 */
export function getPageBounds(
  page: number,
  limit: number,
  total: number,
): { safePage: number; totalPages: number; start: number; end: number } {
  const safeLimit = Math.max(1, limit);
  const safeTotal = Math.max(0, total);
  const totalPages = Math.max(1, Math.ceil(safeTotal / safeLimit));
  const safePage = Math.max(1, Math.min(page, totalPages));

  if (safeTotal === 0) {
    return { safePage: 1, totalPages: 1, start: 0, end: 0 };
  }

  const start = (safePage - 1) * safeLimit + 1;
  const end = Math.min(safePage * safeLimit, safeTotal);
  return { safePage, totalPages, start, end };
}

export type PaginationItem = number | 'ellipsis-start' | 'ellipsis-end';

/**
 * Builds a compact page window with ellipsis markers.
 */
export function getPaginationRange(page: number, totalPages: number): PaginationItem[] {
  const safeTotal = Math.max(1, totalPages);
  const current = Math.max(1, Math.min(page, safeTotal));

  if (safeTotal <= 7) {
    return Array.from({ length: safeTotal }, (_, i) => i + 1);
  }

  const items: PaginationItem[] = [1];

  const windowStart = Math.max(2, current - 1);
  const windowEnd = Math.min(safeTotal - 1, current + 1);

  if (windowStart > 2) items.push('ellipsis-start');
  for (let p = windowStart; p <= windowEnd; p += 1) {
    items.push(p);
  }
  if (windowEnd < safeTotal - 1) items.push('ellipsis-end');

  items.push(safeTotal);
  return items;
}
