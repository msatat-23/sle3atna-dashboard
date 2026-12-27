import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { api, ApiError, getErrorMessage } from '../../../api';
import { useToast } from '../../../components/ui';
import type { Category } from '../../../types/api';
import type { CategoryFormMode } from '../model/categoryRules';

export const CATEGORIES_KEY = ['categories'] as const;

export function useCategoryTree() {
  return useQuery({ queryKey: CATEGORIES_KEY, queryFn: () => api.categories.list() });
}

/** What the form dialog is editing. */
export interface CategoryFormTarget {
  mode: CategoryFormMode;
  /** Set when renaming. */
  id?: string;
  /** Set when adding a sub-category. */
  parentId?: string;
  parentName?: string;
  initialName: string;
}

interface SaveHandlers {
  /** The dialog is no longer needed. */
  onDone: () => void;
  /** Shown under the name field; the dialog stays open. */
  onFieldError: (message: string) => void;
  onDuplicate: () => void;
}

/** Creates or renames a category. */
export function useSaveCategory({ onDone, onFieldError, onDuplicate }: SaveHandlers) {
  const client = useQueryClient();
  const toast = useToast();

  return useMutation({
    mutationFn: ({ target, name }: { target: CategoryFormTarget; name: string }) => {
      if (target.id) return api.categories.update(target.id, { name });
      const { parentId } = target;
      return api.categories.create(parentId ? { name, parentId } : { name });
    },
    onSuccess: (_category, { target }) => {
      toast.push({
        variant: 'success',
        title: target.id ? 'تم تحديث اسم التصنيف بنجاح' : 'تمت إضافة التصنيف بنجاح',
      });
    },
    onError: (error) => {
      const status = error instanceof ApiError ? error.status : 0;
      if (status === 409) return onDuplicate();
      if (status === 400) return onFieldError(getErrorMessage(error));
      toast.push({ variant: 'error', title: getErrorMessage(error) });
    },
    onSettled: async (_category, error) => {
      await client.invalidateQueries({ queryKey: CATEGORIES_KEY });
      // 404: the category or its parent no longer exists.
      if (!error || (error instanceof ApiError && error.status === 404)) onDone();
    },
  });
}

/** Activates or deactivates a category. */
export function useSetCategoryActive(onDone: () => void) {
  const client = useQueryClient();
  const toast = useToast();

  return useMutation({
    mutationFn: ({ category, isActive }: { category: Category; isActive: boolean }) =>
      api.categories.update(category.id, { isActive }),
    onSuccess: (_category, { isActive }) => {
      toast.push({
        variant: 'success',
        title: isActive ? 'تم تفعيل التصنيف بنجاح' : 'تم تعطيل التصنيف بنجاح',
      });
    },
    onError: (error) => toast.push({ variant: 'error', title: getErrorMessage(error) }),
    onSettled: async (_category, error) => {
      await client.invalidateQueries({ queryKey: CATEGORIES_KEY });
      if (!error || (error instanceof ApiError && error.status === 404)) onDone();
    },
  });
}
