import { useId } from 'react';
import { Button, Dialog, Input } from '../../../components/ui';
import {
  CATEGORY_NAME_MAX_LENGTH,
  type CategoryFormMode,
} from '../model/categoryRules';
import { cn } from '../../../lib/cn';
import styles from './CategoryFormDialog.module.css';

export interface CategoryFormDialogProps {
  open: boolean;
  mode: CategoryFormMode;
  name: string;
  parentName?: string;
  error?: string;
  loading?: boolean;
  onNameChange: (value: string) => void;
  onClose: () => void;
  onSubmit: () => void;
}

const DIALOG_COPY: Record<
  CategoryFormMode,
  { title: string; description: string; submitLabel: string }
> = {
  'create-root': {
    title: 'إضافة تصنيف رئيسي',
    description: 'سيتم إنشاء التصنيف في المستوى الرئيسي للشجرة.',
    submitLabel: 'إضافة التصنيف',
  },
  'create-sub': {
    title: 'إضافة تصنيف فرعي',
    description: 'سيتم إضافة التصنيف الفرعي تحت التصنيف الرئيسي المحدد.',
    submitLabel: 'إضافة التصنيف',
  },
  rename: {
    title: 'إعادة تسمية التصنيف',
    description: 'يمكن تعديل اسم التصنيف فقط دون تغيير التصنيف الرئيسي.',
    submitLabel: 'حفظ الاسم',
  },
};

/**
 * Single-field dialog for creating a root/sub category or renaming an existing category.
 * Per specification: no slug input, no parent selector, max 100 characters.
 */
export function CategoryFormDialog({
  open,
  mode,
  name,
  parentName,
  error,
  loading = false,
  onNameChange,
  onClose,
  onSubmit,
}: CategoryFormDialogProps) {
  const formId = useId();
  const copy = DIALOG_COPY[mode];

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={copy.title}
      description={copy.description}
      size="sm"
      closeDisabled={loading}
      footer={
        <>
          <Button variant="secondary" disabled={loading} onClick={onClose}>
            إلغاء
          </Button>
          <Button
            type="submit"
            form={formId}
            variant="primary"
            loading={loading}
          >
            {copy.submitLabel}
          </Button>
        </>
      }
    >
      <form
        id={formId}
        noValidate
        className={styles.form}
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
      >
        {mode === 'create-sub' && parentName && (
          <div className={styles.parentBox}>
            <span className={cn(styles.parentLabel, 'type-label-sm')}>
              التصنيف الرئيسي
            </span>
            <span className={cn(styles.parentName, 'type-body-sm')}>
              {parentName}
            </span>
          </div>
        )}

        <Input
          label="اسم التصنيف"
          placeholder="مثال: المشروبات الباردة"
          value={name}
          maxLength={CATEGORY_NAME_MAX_LENGTH}
          required
          disabled={loading}
          error={error}
          hint={`${name.length} / ${CATEGORY_NAME_MAX_LENGTH} حرف · الاسم فريد على مستوى الشجرة بالكامل.`}
          onChange={(event) => onNameChange(event.target.value)}
        />
      </form>
    </Dialog>
  );
}
