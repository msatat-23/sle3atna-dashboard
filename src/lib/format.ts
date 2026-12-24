/**
 * Shared pure formatting and static-list helpers used across admin screens.
 */

/**
 * Formats an ISO 8601 UTC timestamp string as a compact YYYY-MM-DD date.
 */
export function formatIsoDate(iso: string): string {
  const match = iso.match(/^(\d{4}-\d{2}-\d{2})/);
  return match ? match[1] : iso;
}

/**
 * Slices a static array for visual pagination preview.
 */
export function paginateItems<T>(
  items: readonly T[],
  page: number,
  limit: number,
): T[] {
  const safeLimit = Math.max(1, limit);
  const safePage = Math.max(1, page);
  const startIndex = (safePage - 1) * safeLimit;
  return items.slice(startIndex, startIndex + safeLimit);
}
