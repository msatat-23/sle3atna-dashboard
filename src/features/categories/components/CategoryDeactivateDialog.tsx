import { ConfirmDialog } from '../../../components/ui';
import type { Category } from '../../../types/api';
import { isRootCategory } from '../model/categoryRules';
import { cn } from '../../../lib/cn';
import styles from './CategoryDeactivateDialog.module.css';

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
        <div className={styles.summary}>
          <p className={cn(styles.name, 'type-body-sm')}>{category.name}</p>
          {parentName && (
            <p className={cn(styles.parent, 'type-label-sm')}>
              ضمن: {parentName}
            </p>
          )}
        </div>
      )}
    </ConfirmDialog>
  );
}
