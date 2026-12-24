import { useState } from 'react';
import { StatePreviewBar } from '../../components/preview/StatePreviewBar';
import type { ViewState } from '../../types/view';
import { useToast } from '../../components/ui';
import type { Category, CategoryNode } from '../../types/api';
import { CategoriesView } from './CategoriesView';
import { CategoryDeactivateDialog } from './CategoryDeactivateDialog';
import { CategoryFormDialog } from './CategoryFormDialog';
import {
  CATEGORY_DUPLICATE_NAME_ERROR,
  getAllRootIds,
  toggleExpandedId,
  type CategoryFormMode,
} from './categoryRules';
import { SAMPLE_CATEGORIES } from './sample-data';

interface FormDialogState {
  mode: CategoryFormMode;
  name: string;
  parentName?: string;
  error?: string;
}

/**
 * Design-preview container for the Categories screen.
 * Connects static sample data, the temporary state switcher, dialogs, and toasts.
 */
export function CategoriesPage() {
  const toast = useToast();
  const [viewState, setViewState] = useState<ViewState>('normal');
  const [expandedIds, setExpandedIds] = useState<string[]>(() => [
    SAMPLE_CATEGORIES[0].id,
    SAMPLE_CATEGORIES[4].id,
  ]);
  const [formState, setFormState] = useState<FormDialogState | null>(null);
  const [deactivateTarget, setDeactivateTarget] = useState<{
    category: Category;
    parentName?: string;
  } | null>(null);
  const [dialogLoading, setDialogLoading] = useState(false);

  const openCreateRoot = () => {
    setFormState({ mode: 'create-root', name: '' });
  };

  const openCreateSub = (root: CategoryNode) => {
    setFormState({ mode: 'create-sub', name: '', parentName: root.name });
  };

  const openRename = (category: Category, parentName?: string) => {
    setFormState({ mode: 'rename', name: category.name, parentName });
  };

  const openDuplicateErrorPreview = () => {
    const existing = SAMPLE_CATEGORIES[0].children[0];
    setFormState({
      mode: 'create-sub',
      name: existing.name,
      parentName: SAMPLE_CATEGORIES[0].name,
      error: CATEGORY_DUPLICATE_NAME_ERROR,
    });
  };

  const handleToggleActive = (category: Category, parentName?: string) => {
    if (category.isActive) {
      setDeactivateTarget({ category, parentName });
      return;
    }

    toast.push({
      variant: 'success',
      title: 'تم تفعيل التصنيف بنجاح',
      description: `أصبح «${category.name}» ظاهرًا للموردين (معاينة مؤقتة).`,
    });
  };

  const handleFormSubmit = () => {
    if (!formState) return;
    const title =
      formState.mode === 'rename'
        ? 'تم تحديث اسم التصنيف بنجاح'
        : 'تمت إضافة التصنيف بنجاح';
    toast.push({
      variant: 'success',
      title,
      description: 'معاينة تصميم فقط — لم يتم حفظ تغييرات على خادم فعلي.',
    });
    setFormState(null);
  };

  const handleConfirmDeactivate = () => {
    if (!deactivateTarget) return;
    toast.push({
      variant: 'success',
      title: 'تم تعطيل التصنيف بنجاح',
      description: `تم إخفاء «${deactivateTarget.category.name}» (معاينة مؤقتة).`,
    });
    setDeactivateTarget(null);
  };

  const handleRetry = () => {
    toast.push({
      variant: 'info',
      title: 'إعادة المحاولة (معاينة فقط)',
      description: 'لا يوجد اتصال بخادم فعلي في وضع التصميم.',
    });
  };

  return (
    <div className="space-y-6">
      <StatePreviewBar
        viewState={viewState}
        onViewStateChange={setViewState}
        dialogActions={[
          {
            id: 'create-root',
            label: 'إضافة رئيسي',
            onClick: openCreateRoot,
          },
          {
            id: 'create-sub',
            label: 'إضافة فرعي',
            onClick: () => openCreateSub(SAMPLE_CATEGORIES[0]),
          },
          {
            id: 'rename',
            label: 'إعادة تسمية',
            onClick: () =>
              openRename(SAMPLE_CATEGORIES[0].children[0], SAMPLE_CATEGORIES[0].name),
          },
          {
            id: 'duplicate-error',
            label: 'خطأ اسم مكرر',
            onClick: openDuplicateErrorPreview,
          },
          {
            id: 'deactivate',
            label: 'حوار تعطيل',
            onClick: () => setDeactivateTarget({ category: SAMPLE_CATEGORIES[0] }),
          },
        ]}
        extraControls={[
          {
            id: 'dialog-loading',
            label: dialogLoading ? 'إرسال الحوار: مفعّل' : 'إرسال الحوار: معطّل',
            active: dialogLoading,
            onClick: () => setDialogLoading((prev) => !prev),
          },
        ]}
        toastActions={[
          {
            id: 'toast-success',
            label: 'إشعار نجاح',
            onClick: () =>
              toast.push({
                variant: 'success',
                title: 'تمت إضافة التصنيف بنجاح',
                description: 'تم تحديث شجرة التصنيفات (معاينة مؤقتة).',
              }),
          },
          {
            id: 'toast-404',
            label: 'إشعار 404',
            onClick: () =>
              toast.push({
                variant: 'error',
                title: 'التصنيف غير موجود',
                description: 'تعذّر العثور على التصنيف أو التصنيف الرئيسي المطلوب.',
              }),
          },
          {
            id: 'toast-409',
            label: 'إشعار اسم مكرر',
            onClick: () =>
              toast.push({
                variant: 'warning',
                title: 'اسم التصنيف مستخدم مسبقًا',
                description: 'الأسماء يجب أن تكون فريدة على مستوى الشجرة بالكامل.',
              }),
          },
        ]}
      />

      <CategoriesView
        viewState={viewState}
        categories={SAMPLE_CATEGORIES}
        expandedIds={expandedIds}
        onToggleExpand={(id) =>
          setExpandedIds((prev) => toggleExpandedId(prev, id))
        }
        onExpandAll={() => setExpandedIds(getAllRootIds(SAMPLE_CATEGORIES))}
        onCollapseAll={() => setExpandedIds([])}
        onAddRoot={openCreateRoot}
        onAddSub={openCreateSub}
        onRename={openRename}
        onToggleActive={handleToggleActive}
        onRetry={handleRetry}
      />

      <CategoryFormDialog
        open={formState !== null}
        mode={formState?.mode ?? 'create-root'}
        name={formState?.name ?? ''}
        parentName={formState?.parentName}
        error={formState?.error}
        loading={dialogLoading}
        onNameChange={(value) =>
          setFormState((prev) =>
            prev ? { ...prev, name: value, error: undefined } : prev,
          )
        }
        onClose={() => setFormState(null)}
        onSubmit={handleFormSubmit}
      />

      <CategoryDeactivateDialog
        open={deactivateTarget !== null}
        category={deactivateTarget?.category ?? null}
        parentName={deactivateTarget?.parentName}
        loading={dialogLoading}
        onClose={() => setDeactivateTarget(null)}
        onConfirm={handleConfirmDeactivate}
      />
    </div>
  );
}
