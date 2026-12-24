import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { StatePreviewBar } from '../../components/preview/StatePreviewBar';
import type { ViewState } from '../../types/view';
import { useToast } from '../../components/ui';
import { paginateItems } from '../../lib/format';
import type { Supplier, SupplierStatus } from '../../types/api';
import {
  SAMPLE_SUPPLIERS,
  SUPPLIERS_PREVIEW_PAGE_SIZE,
  getSampleSuppliersByStatus,
} from './sample-data';
import { SupplierConfirmDialog } from './SupplierConfirmDialog';
import { SupplierDetailsDrawer } from './SupplierDetailsDrawer';
import { parseSupplierStatus, type SupplierActionType } from './supplierRules';
import { SuppliersView } from './SuppliersView';

const ACTION_SUCCESS_TOAST: Record<SupplierActionType, { title: string; description: string }> = {
  approve: {
    title: 'تم اعتماد المورد بنجاح',
    description: 'أصبح الحساب نشطًا ويمكنه استقبال طلبات المتاجر.',
  },
  reactivate: {
    title: 'تم إعادة تفعيل المورد بنجاح',
    description: 'يمكن للمورد الآن تسجيل الدخول واستقبال الطلبات.',
  },
  reject: {
    title: 'تم رفض طلب المورد',
    description: 'تم تحديث حالة الطلب إلى مرفوض (معاينة مؤقتة).',
  },
  suspend: {
    title: 'تم إيقاف المورد وإنهاء جلساته',
    description: 'تم تحديث حالة الحساب إلى موقوف (معاينة مؤقتة).',
  },
};

function findPreviewSupplier(status: SupplierStatus): Supplier {
  return (
    SAMPLE_SUPPLIERS.find((item) => item.status === status && item.emailVerified) ??
    SAMPLE_SUPPLIERS[0]
  );
}

/**
 * Design-preview container for the Suppliers screen.
 * Connects static sample data, the temporary state switcher, dialogs, and toasts.
 */
export function SuppliersPage() {
  const toast = useToast();
  const [viewState, setViewState] = useState<ViewState>('normal');
  const [searchParams, setSearchParams] = useSearchParams();
  const activeStatus = parseSupplierStatus(searchParams.get('status'));
  // The page belongs to one tab, so any tab change starts again at page 1.
  const [paging, setPaging] = useState({ tab: activeStatus, page: 1 });
  if (paging.tab !== activeStatus) setPaging({ tab: activeStatus, page: 1 });
  const page = paging.tab === activeStatus ? paging.page : 1;
  const setPage = (next: number) => setPaging({ tab: activeStatus, page: next });
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);
  const [dialogTarget, setDialogTarget] = useState<{
    supplier: Supplier;
    action: SupplierActionType;
  } | null>(null);
  const [dialogLoading, setDialogLoading] = useState(false);

  const statusRows = getSampleSuppliersByStatus(activeStatus);
  const pagedRows = paginateItems(statusRows, page, SUPPLIERS_PREVIEW_PAGE_SIZE);

  const handleStatusChange = (status: SupplierStatus) => {
    setSearchParams({ status }, { replace: true });
  };

  const handleAction = (supplier: Supplier, action: SupplierActionType) => {
    setSelectedSupplier(null);
    setDialogTarget({ supplier, action });
  };

  const handleConfirm = () => {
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
            id: 'approve',
            label: 'حوار اعتماد',
            onClick: () =>
              setDialogTarget({
                supplier: findPreviewSupplier('PENDING'),
                action: 'approve',
              }),
          },
          {
            id: 'reactivate',
            label: 'حوار إعادة تفعيل',
            onClick: () =>
              setDialogTarget({
                supplier: findPreviewSupplier('SUSPENDED'),
                action: 'reactivate',
              }),
          },
          {
            id: 'reject',
            label: 'حوار رفض',
            onClick: () =>
              setDialogTarget({
                supplier: findPreviewSupplier('PENDING'),
                action: 'reject',
              }),
          },
          {
            id: 'suspend',
            label: 'حوار إيقاف',
            onClick: () =>
              setDialogTarget({
                supplier: findPreviewSupplier('ACTIVE'),
                action: 'suspend',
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
                title: ACTION_SUCCESS_TOAST.approve.title,
                description: ACTION_SUCCESS_TOAST.approve.description,
              }),
          },
          {
            id: 'toast-404',
            label: 'إشعار 404',
            onClick: () =>
              toast.push({
                variant: 'error',
                title: 'المورد غير موجود',
                description: 'تعذّر العثور على السجل المطلوب. تم تحديث القائمة.',
              }),
          },
          {
            id: 'toast-409',
            label: 'إشعار 409',
            onClick: () =>
              toast.push({
                variant: 'warning',
                title: 'تعارض في حالة المورد',
                description: 'لا يمكن تنفيذ هذا الإجراء في الحالة الحالية أو البريد غير موثّق.',
              }),
          },
        ]}
      />

      <SuppliersView
        viewState={viewState}
        activeStatus={activeStatus}
        suppliers={pagedRows}
        page={page}
        limit={SUPPLIERS_PREVIEW_PAGE_SIZE}
        total={statusRows.length}
        onStatusChange={handleStatusChange}
        onPageChange={setPage}
        onRetry={handleRetry}
        onAction={handleAction}
        onSelectSupplier={setSelectedSupplier}
      />

      <SupplierDetailsDrawer
        open={selectedSupplier !== null}
        supplier={selectedSupplier}
        onClose={() => setSelectedSupplier(null)}
        onAction={handleAction}
      />

      <SupplierConfirmDialog
        open={dialogTarget !== null}
        supplier={dialogTarget?.supplier ?? null}
        action={dialogTarget?.action ?? null}
        loading={dialogLoading}
        onClose={() => setDialogTarget(null)}
        onConfirm={handleConfirm}
      />
    </div>
  );
}
