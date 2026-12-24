import { ConfirmDialog } from '../../components/ui';
import type { Category } from '../../types/api';
import { isRootCategory } from './categoryRules';

export interface CategoryDeactivateDialogProps {
  open: boolean;
  category: Category | null;
  parentName?: string;
  loading?: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function CategoryDeactivateDialog({
  open,
  category,
  parentName,
  loading = false,
  onClose,
  onConfirm,
}: CategoryDeactivateDialogProps) {
  const isRoot = category ? isRootCategory(category) : false;

  return (
    <ConfirmDialog
      open={open && category !== null}
      onClose={onClose}
      onConfirm={onConfirm}
      title="تعطيل التصنيف"
      description={
        isRoot
          ? 'سيتم إخفاء هذا التصنيف الرئيسي دون حذفه من السجل.'
          : 'سيتم إخفاء هذا التصنيف الفرعي دون حذفه من السجل.'
      }
      confirmLabel="تعطيل التصنيف"
      cancelLabel="إلغاء"
      variant="danger"
      loading={loading}
    >
      {category && (
        <div className="bg-surface-subtle border border-border-default rounded-lg px-3.5 py-2.5 space-y-0.5 text-start">
          <p className="type-body-sm text-ink-primary">{category.name}</p>
          {parentName && (
            <p className="type-label-sm text-ink-muted">
              ضمن: {parentName}
            </p>
          )}
        </div>
      )}
    </ConfirmDialog>
  );
}
