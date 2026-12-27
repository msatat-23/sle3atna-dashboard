import type { QueryClient } from '@tanstack/react-query';
import { ApiError } from '../../../api/errors';
import type { AuthAdmin } from '../../../types/api';

/** Cached value: the signed-in admin, or null when signed out. */
export const SESSION_KEY = ['session'] as const;

async function replaceSession(client: QueryClient, admin: AuthAdmin | null) {
  // A /me request still in flight must not overwrite the new value.
  await client.cancelQueries({ queryKey: SESSION_KEY });
  // Data loaded for one account is never shown to another.
  client.removeQueries({ predicate: (query) => query.queryKey[0] !== SESSION_KEY[0] });
  client.setQueryData(SESSION_KEY, admin);
}

export const startSession = (client: QueryClient, admin: AuthAdmin) =>
  replaceSession(client, admin);

export const endSession = (client: QueryClient) => replaceSession(client, null);

/** A 401 from any signed-in request means the session is over. */
export function handleSessionError(client: QueryClient, error: unknown): void {
  if (error instanceof ApiError && error.status === 401) void endSession(client);
}
