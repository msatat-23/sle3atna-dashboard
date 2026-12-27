/**
 * Formats an ISO 8601 UTC timestamp string as a compact YYYY-MM-DD date.
 */
export function formatIsoDate(iso: string): string {
  const match = iso.match(/^(\d{4}-\d{2}-\d{2})/);
  return match ? match[1] : iso;
}
