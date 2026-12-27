import type { PageQuery, Paginated } from '../../types/api';
import { ApiError } from '../errors';

export function fail(status: number, message: string): never {
  throw new ApiError(status, message);
}

/** The server rejects unknown body fields and query parameters with 400. */
export function onlyKeys(input: object, allowed: readonly string[]): void {
  const unknown = Object.keys(input).filter((key) => !allowed.includes(key));
  if (unknown.length > 0) fail(400, `Unknown property: ${unknown.join(', ')}`);
}

export function checkLength(value: unknown, min: number, max: number, field: string): void {
  if (typeof value !== 'string' || value.length < min || value.length > max) {
    fail(400, `${field} must be ${min} to ${max} characters`);
  }
}

export function checkEmail(value: unknown): void {
  if (typeof value !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    fail(400, 'email must be a valid email');
  }
}

export function paginate<R>(rows: readonly R[], query: PageQuery): Paginated<R> {
  const { page = 1, limit = 20 } = query;
  if (!Number.isInteger(page) || page < 1) fail(400, 'page must be at least 1');
  if (!Number.isInteger(limit) || limit < 1 || limit > 100) fail(400, 'limit must be 1 to 100');

  const start = (page - 1) * limit;
  return { data: rows.slice(start, start + limit), total: rows.length, page, limit };
}

/** Allows `max` calls per key inside a sliding window, then answers 429. */
export function createRateLimiter(now: () => number) {
  const hits = new Map<string, number[]>();

  return (key: string, max: number, windowMs: number): void => {
    const recent = (hits.get(key) ?? []).filter((time) => now() - time < windowMs);
    if (recent.length >= max) fail(429, 'Too many requests');
    hits.set(key, [...recent, now()]);
  };
}
