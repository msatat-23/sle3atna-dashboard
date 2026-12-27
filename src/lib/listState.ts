import { ApiError, getErrorMessage } from '../api/errors';
import type { Paginated } from '../types/api';
import type { ViewState } from '../types/view';

export function getLastPage(total: number, limit: number): number {
  return Math.max(1, Math.ceil(total / limit));
}

const isForbidden = (error: unknown) => error instanceof ApiError && error.status === 403;

/** Which state a paginated list shows. Loaded rows stay visible if a refresh fails. */
export function getListViewState(
  data: Paginated<unknown> | undefined,
  error: unknown,
): ViewState {
  if (isForbidden(error)) return 'error';
  if (!data) return error ? 'error' : 'loading';
  if (data.data.length > 0) return 'normal';
  // An empty page of a non-empty list: the previous page is about to load.
  return data.total > 0 ? 'loading' : 'empty';
}

export function getListError(error: unknown, title: string) {
  return {
    title: isForbidden(error) ? 'لا تملك صلاحية الوصول' : title,
    description: getErrorMessage(error),
  };
}
