import { z } from 'zod';
import type { StatusKind } from '../../../components/ui';
import type { Category, CategoryNode } from '../../../types/api';

export const CATEGORY_NAME_MAX_LENGTH = 100;

export const CATEGORY_DUPLICATE_NAME_ERROR =
  'اسم التصنيف مستخدم مسبقًا. يرجى اختيار اسم مختلف.';

export type CategoryFormMode = 'create-root' | 'create-sub' | 'rename';

export const categorySchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, 'يرجى إدخال اسم التصنيف.')
    .max(CATEGORY_NAME_MAX_LENGTH, `يجب ألا يتجاوز الاسم ${CATEGORY_NAME_MAX_LENGTH} حرف.`),
});

export interface CategoryTreeCounts {
  roots: number;
  subs: number;
  active: number;
  inactive: number;
}

export function getAllRootIds(tree: readonly CategoryNode[]): string[] {
  return tree.map((node) => node.id);
}

export function countCategoryTree(
  tree: readonly CategoryNode[],
): CategoryTreeCounts {
  let subs = 0;
  let active = 0;
  let inactive = 0;

  for (const root of tree) {
    if (root.isActive) active += 1;
    else inactive += 1;

    for (const child of root.children) {
      subs += 1;
      if (child.isActive) active += 1;
      else inactive += 1;
    }
  }

  return {
    roots: tree.length,
    subs,
    active,
    inactive,
  };
}

export function toggleExpandedId(
  expandedIds: readonly string[],
  id: string,
): string[] {
  return expandedIds.includes(id)
    ? expandedIds.filter((item) => item !== id)
    : [...expandedIds, id];
}

export function getCategoryStatusMeta(isActive: boolean): {
  status: StatusKind;
  label: string;
} {
  return isActive
    ? { status: 'ACTIVE', label: 'مفعّل' }
    : { status: 'INACTIVE', label: 'غير مفعّل' };
}

export function getCategoryToggleLabel(isActive: boolean): 'تعطيل' | 'تفعيل' {
  return isActive ? 'تعطيل' : 'تفعيل';
}

export function isRootCategory(category: Pick<Category, 'parentId'>): boolean {
  return category.parentId === null;
}
