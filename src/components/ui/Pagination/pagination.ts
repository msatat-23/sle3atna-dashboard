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
