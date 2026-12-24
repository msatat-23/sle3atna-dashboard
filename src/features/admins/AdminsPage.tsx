import { useState } from 'react';
import { StatePreviewBar } from '../../components/preview/StatePreviewBar';
import type { ViewState } from '../../types/view';
import { useToast } from '../../components/ui';
import { paginateItems } from '../../lib/format';
import type { Admin, AdminStatus } from '../../types/api';
import { AdminConfirmDialog } from './AdminConfirmDialog';
import { AdminCreateDialog, type AdminFormValues } from './AdminCreateDialog';
import {
  ADMIN_EMAIL_EXISTS_ERROR,
  ADMIN_SAMPLE_VALIDATION_ERRORS,
  type AdminActionType,
  type AdminFieldErrors,
} from './adminRules';
import { AdminsView } from './AdminsView';
import { ADMINS_PREVIEW_PAGE_SIZE, SAMPLE_ADMINS } from './sample-data';

const EMPTY_FORM_VALUES: AdminFormValues = {
  name: '',
  email: '',
  password: '',
};

const ACTION_SUCCESS_TOAST: Record<
  AdminActionType,
  { title: string; description: string }
> = {
  suspend: {
    title: 'تم إيقاف حساب المشرف وإنهاء جلساته',
    description: 'تم تحديث حالة الحساب إلى موقوف (معاينة مؤقتة).',
  },
  activate: {
    title: 'تم تفعيل حساب المشرف بنجاح',
    description: 'يمكن للمشرف الآن تسجيل الدخول إلى لوحة التحكم.',
  },
};

function findPreviewAdmin(status: AdminStatus): Admin {
  return (
    SAMPLE_ADMINS.find(
      (item) => item.role === 'ADMIN' && item.status === status,
    ) ?? SAMPLE_ADMINS[1]
  );
}

/**
 * Design-preview container for the Admins screen (SUPERADMIN only).
 * Connects static sample data, the temporary state switcher, dialogs, and toasts.
 */
export function AdminsPage() {
  const toast = useToast();
  const [viewState, setViewState] = useState<ViewState>('normal');
  const [page, setPage] = useState(1);
  const [createOpen, setCreateOpen] = useState(false);
  const [formValues, setFormValues] = useState<AdminFormValues>(EMPTY_FORM_VALUES);
  const [formErrors, setFormErrors] = useState<AdminFieldErrors>({});
  const [dialogTarget, setDialogTarget] = useState<{
    admin: Admin;
    action: AdminActionType;
  } | null>(null);
  const [dialogLoading, setDialogLoading] = useState(false);

  const pagedRows = paginateItems(SAMPLE_ADMINS, page, ADMINS_PREVIEW_PAGE_SIZE);

  const openCleanCreate = () => {
    setFormValues(EMPTY_FORM_VALUES);
    setFormErrors({});
    setCreateOpen(true);
  };

  const openValidationErrorsPreview = () => {
    setFormValues({
      name: '',
      email: 'not-an-email',
      password: '123',
    });
    setFormErrors(ADMIN_SAMPLE_VALIDATION_ERRORS);
    setCreateOpen(true);
  };

  const openEmailExistsPreview = () => {
    setFormValues({
      name: 'أحمد العلي',
      email: SAMPLE_ADMINS[0].email,
      password: 'password123',
    });
    setFormErrors({ email: ADMIN_EMAIL_EXISTS_ERROR });
    setCreateOpen(true);
  };

  const handleFieldChange = (field: keyof AdminFormValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    setFormErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleCreateSubmit = () => {
    toast.push({
      variant: 'success',
      title: 'تمت إضافة المشرف بنجاح',
      description: 'تم إنشاء الحساب بدور مشرف وحالة نشطة (معاينة مؤقتة).',
    });
    setCreateOpen(false);
  };

  const handleAction = (admin: Admin, action: AdminActionType) => {
    setDialogTarget({ admin, action });
  };

  const handleConfirmAction = () => {
    if (!dialogTarget) return;
    const message = ACTION_SUCCESS_TOAST[dialogTarget.action];
    toast.push({
      variant: 'success',
      title: message.title,
      description: message.description,
    });
    setDialogTarget(null);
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
            id: 'create',
            label: 'حوار إضافة مشرف',
            onClick: openCleanCreate,
          },
          {
            id: 'validation-errors',
            label: 'أخطاء الحقول',
            onClick: openValidationErrorsPreview,
          },
          {
            id: 'email-exists',
            label: 'خطأ بريد مسجّل',
            onClick: openEmailExistsPreview,
          },
          {
            id: 'suspend',
            label: 'حوار إيقاف',
            onClick: () =>
              setDialogTarget({
                admin: findPreviewAdmin('ACTIVE'),
                action: 'suspend',
              }),
          },
          {
            id: 'activate',
            label: 'حوار تفعيل',
            onClick: () =>
              setDialogTarget({
                admin: findPreviewAdmin('SUSPENDED'),
                action: 'activate',
              }),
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
                title: 'تمت إضافة المشرف بنجاح',
                description: 'تم تحديث قائمة المشرفين (معاينة مؤقتة).',
              }),
          },
          {
            id: 'toast-403',
            label: 'إشعار 403',
            onClick: () =>
              toast.push({
                variant: 'error',
                title: 'غير مسموح بهذا الإجراء',
                description: 'لا يمكن إيقاف أو تفعيل حساب مشرف أعلى.',
              }),
          },
          {
            id: 'toast-404',
            label: 'إشعار 404',
            onClick: () =>
              toast.push({
                variant: 'error',
                title: 'المشرف غير موجود',
                description: 'تعذّر العثور على الحساب المطلوب. تم تحديث القائمة.',
              }),
          },
          {
            id: 'toast-409',
            label: 'إشعار 409',
            onClick: () =>
              toast.push({
                variant: 'warning',
                title: 'تعارض في حالة الحساب',
                description: 'البريد الإلكتروني مسجّل مسبقًا أو الإجراء غير متاح حاليًا.',
              }),
          },
        ]}
      />

      <AdminsView
        viewState={viewState}
        admins={pagedRows}
        page={page}
        limit={ADMINS_PREVIEW_PAGE_SIZE}
        total={SAMPLE_ADMINS.length}
        onPageChange={setPage}
        onAddAdmin={openCleanCreate}
        onAction={handleAction}
        onRetry={handleRetry}
      />

      <AdminCreateDialog
        open={createOpen}
        values={formValues}
        errors={formErrors}
        loading={dialogLoading}
        onChange={handleFieldChange}
        onClose={() => setCreateOpen(false)}
        onSubmit={handleCreateSubmit}
      />

      <AdminConfirmDialog
        open={dialogTarget !== null}
        admin={dialogTarget?.admin ?? null}
        action={dialogTarget?.action ?? null}
        loading={dialogLoading}
        onClose={() => setDialogTarget(null)}
        onConfirm={handleConfirmAction}
      />
    </div>
  );
}
