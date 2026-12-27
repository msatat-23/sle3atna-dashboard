import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { getListError } from '../../lib/listState';
import type { ViewState } from '../../types/view';
import type { Category } from '../../types/api';
import { CategoriesView } from './components/CategoriesView';
import { CategoryDeactivateDialog } from './components/CategoryDeactivateDialog';
import { CategoryFormDialog } from './components/CategoryFormDialog';
import {
  CATEGORY_DUPLICATE_NAME_ERROR,
  categorySchema,
  getAllRootIds,
  toggleExpandedId,
} from './model/categoryRules';
import {
  useCategoryTree,
  useSaveCategory,
  useSetCategoryActive,
  type CategoryFormTarget,
} from './hooks/useCategories';
import styles from './CategoriesPage.module.css';

export function CategoriesPage() {
  const tree = useCategoryTree();
  const categories = tree.data ?? [];
  const viewState: ViewState = tree.data ? 'normal' : tree.error ? 'error' : 'loading';

  const [expandedIds, setExpandedIds] = useState<string[]>([]);
  const [formTarget, setFormTarget] = useState<CategoryFormTarget | null>(null);
  const [deactivateTarget, setDeactivateTarget] = useState<{
    category: Category;
    parentName?: string;
  } | null>(null);

  const form = useForm({
    resolver: zodResolver(categorySchema),
    defaultValues: { name: '' },
  });
  const name = useWatch({ control: form.control, name: 'name' });
  const { errors, isSubmitted } = form.formState;

  const save = useSaveCategory({
    onDone: () => setFormTarget(null),
    onFieldError: (message) => form.setError('name', { message }),
    onDuplicate: () => form.setError('name', { message: CATEGORY_DUPLICATE_NAME_ERROR }),
  });
  const setActive = useSetCategoryActive(() => setDeactivateTarget(null));

  const openForm = (target: CategoryFormTarget) => {
    form.reset({ name: target.initialName });
    setFormTarget(target);
    // So that a new sub-category is visible once saved.
    const { parentId } = target;
    if (parentId && !expandedIds.includes(parentId)) {
      setExpandedIds((ids) => [...ids, parentId]);
    }
  };

  const submitForm = form.handleSubmit((values) => {
    if (!formTarget) return;
    if (values.name === formTarget.initialName) {
      setFormTarget(null);
      return;
    }
    save.mutate({ target: formTarget, name: values.name });
  });

  return (
    <div className={styles.page}>
      <CategoriesView
        viewState={viewState}
        categories={categories}
        error={getListError(tree.error, 'تعذّر تحميل التصنيفات')}
        expandedIds={expandedIds}
        onToggleExpand={(id) => setExpandedIds((ids) => toggleExpandedId(ids, id))}
        onExpandAll={() => setExpandedIds(getAllRootIds(categories))}
        onCollapseAll={() => setExpandedIds([])}
        onAddRoot={() => openForm({ mode: 'create-root', initialName: '' })}
        onAddSub={(root) =>
          openForm({ mode: 'create-sub', parentId: root.id, parentName: root.name, initialName: '' })
        }
        onRename={(category, parentName) =>
          openForm({ mode: 'rename', id: category.id, parentName, initialName: category.name })
        }
        onToggleActive={(category, parentName) => {
          if (category.isActive) setDeactivateTarget({ category, parentName });
          // Activating needs no confirmation.
          else if (!setActive.isPending) setActive.mutate({ category, isActive: true });
        }}
        onRetry={() => void tree.refetch()}
      />

      <CategoryFormDialog
        open={formTarget !== null}
        mode={formTarget?.mode ?? 'create-root'}
        name={name}
        parentName={formTarget?.parentName}
        error={errors.name?.message}
        loading={save.isPending}
        onNameChange={(value) => form.setValue('name', value, { shouldValidate: isSubmitted })}
        onClose={() => setFormTarget(null)}
        onSubmit={() => void submitForm()}
      />

      <CategoryDeactivateDialog
        open={deactivateTarget !== null}
        category={deactivateTarget?.category ?? null}
        parentName={deactivateTarget?.parentName}
        loading={setActive.isPending}
        onClose={() => setDeactivateTarget(null)}
        onConfirm={() => {
          if (deactivateTarget) {
            setActive.mutate({ category: deactivateTarget.category, isActive: false });
          }
        }}
      />
    </div>
  );
}
