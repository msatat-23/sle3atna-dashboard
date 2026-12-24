import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { StatePreviewBar } from '../../components/preview/StatePreviewBar';
import type { ViewState } from '../../types/view';
import { useToast } from '../../components/ui';
import { paginateItems } from '../../lib/format';
import type { Shop, ShopStatus } from '../../types/api';
import {
  SAMPLE_SHOPS,
  SHOPS_PREVIEW_PAGE_SIZE,
} from './sample-data';
import { ShopConfirmDialog } from './ShopConfirmDialog';
import { ShopDetailsDrawer } from './ShopDetailsDrawer';
import {
  filterShopsByTab,
  parseShopFilter,
  type ShopActionType,
  type ShopFilter,
} from './shopRules';
import { ShopsView } from './ShopsView';

const ACTION_SUCCESS_TOAST: Record<
  ShopActionType,
  { title: string; description: string }
> = {
  suspend: {
    title: 'تم إيقاف المتجر وإنهاء جلساته',
    description: 'تم تحديث حالة الحساب إلى موقوف (معاينة مؤقتة).',
  },
  activate: {
    title: 'تم تفعيل المتجر بنجاح',
    description: 'يمكن للمتجر الآن تسجيل الدخول وتقديم الطلبات.',
  },
};

function findPreviewShop(status: ShopStatus): Shop {
  return SAMPLE_SHOPS.find((item) => item.status === status) ?? SAMPLE_SHOPS[0];
}

/**
 * Design-preview container for the Shops screen.
 * Connects static sample data, the temporary state switcher, drawer, confirm dialogs, and toasts.
 */
export function ShopsPage() {
  const toast = useToast();
  const [viewState, setViewState] = useState<ViewState>('normal');
  const [searchParams, setSearchParams] = useSearchParams();
  const activeFilter = parseShopFilter(searchParams.get('status'));
  // The page belongs to one tab, so any tab change starts again at page 1.
  const [paging, setPaging] = useState({ tab: activeFilter, page: 1 });
  if (paging.tab !== activeFilter) setPaging({ tab: activeFilter, page: 1 });
  const page = paging.tab === activeFilter ? paging.page : 1;
  const setPage = (next: number) => setPaging({ tab: activeFilter, page: next });
  const [selectedShop, setSelectedShop] = useState<Shop | null>(null);
  const [dialogTarget, setDialogTarget] = useState<{
    shop: Shop;
    action: ShopActionType;
  } | null>(null);
  const [dialogLoading, setDialogLoading] = useState(false);

  const filteredRows = filterShopsByTab(SAMPLE_SHOPS, activeFilter);
  const pagedRows = paginateItems(filteredRows, page, SHOPS_PREVIEW_PAGE_SIZE);

  const handleFilterChange = (filter: ShopFilter) => {
    setSearchParams(filter === 'ALL' ? {} : { status: filter }, { replace: true });
  };

  const handleAction = (shop: Shop, action: ShopActionType) => {
    setSelectedShop(null);
    setDialogTarget({ shop, action });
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
            id: 'suspend',
            label: 'حوار إيقاف',
            onClick: () =>
              setDialogTarget({
                shop: findPreviewShop('ACTIVE'),
                action: 'suspend',
              }),
          },
          {
            id: 'activate',
            label: 'حوار تفعيل',
            onClick: () =>
              setDialogTarget({
                shop: findPreviewShop('SUSPENDED'),
                action: 'activate',
              }),
          },
          {
            id: 'details',
            label: 'درج التفاصيل',
            onClick: () => setSelectedShop(findPreviewShop('ACTIVE')),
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
                title: ACTION_SUCCESS_TOAST.activate.title,
                description: ACTION_SUCCESS_TOAST.activate.description,
              }),
          },
          {
            id: 'toast-404',
            label: 'إشعار 404',
            onClick: () =>
              toast.push({
                variant: 'error',
                title: 'المتجر غير موجود',
                description: 'تعذّر العثور على السجل المطلوب. تم تحديث القائمة.',
              }),
          },
          {
            id: 'toast-409',
            label: 'إشعار 409',
            onClick: () =>
              toast.push({
                variant: 'warning',
                title: 'تعارض في حالة المتجر',
                description: 'لا يمكن تنفيذ هذا الإجراء في الحالة الحالية للحساب.',
              }),
          },
        ]}
      />

      <ShopsView
        viewState={viewState}
        activeFilter={activeFilter}
        shops={pagedRows}
        page={page}
        limit={SHOPS_PREVIEW_PAGE_SIZE}
        total={filteredRows.length}
        onFilterChange={handleFilterChange}
        onPageChange={setPage}
        onRetry={handleRetry}
        onAction={handleAction}
        onSelectShop={setSelectedShop}
      />

      <ShopDetailsDrawer
        open={selectedShop !== null}
        shop={selectedShop}
        onClose={() => setSelectedShop(null)}
        onAction={handleAction}
      />

      <ShopConfirmDialog
        open={dialogTarget !== null}
        shop={dialogTarget?.shop ?? null}
        action={dialogTarget?.action ?? null}
        loading={dialogLoading}
        onClose={() => setDialogTarget(null)}
        onConfirm={handleConfirm}
      />
    </div>
  );
}
