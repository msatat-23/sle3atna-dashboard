import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { getLastPage, getListError, getListViewState } from '../../lib/listState';
import type { Supplier, SupplierStatus } from '../../types/api';
import { SupplierConfirmDialog } from './components/SupplierConfirmDialog';
import { SupplierDetailsDrawer } from './components/SupplierDetailsDrawer';
import { parseSupplierStatus, type SupplierActionType } from './model/supplierRules';
import { SuppliersView } from './components/SuppliersView';
import { useSupplierAction, useSupplierList, type SupplierActionTarget } from './hooks/useSuppliers';
import styles from './SuppliersPage.module.css';

const PAGE_SIZE = 20;

export function SuppliersPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeStatus = parseSupplierStatus(searchParams.get('status'));
  // The page belongs to one tab, so any tab change starts again at page 1.
  const [paging, setPaging] = useState({ tab: activeStatus, page: 1 });
  if (paging.tab !== activeStatus) setPaging({ tab: activeStatus, page: 1 });
  const page = paging.tab === activeStatus ? paging.page : 1;
  const setPage = (next: number) => setPaging({ tab: activeStatus, page: next });

  const list = useSupplierList({ status: activeStatus, page, limit: PAGE_SIZE });
  // An action can empty the last page.
  if (list.data && page > getLastPage(list.data.total, PAGE_SIZE)) {
    setPage(getLastPage(list.data.total, PAGE_SIZE));
  }

  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);
  const [dialogTarget, setDialogTarget] = useState<SupplierActionTarget | null>(null);
  const supplierAction = useSupplierAction(() => setDialogTarget(null));

  const handleAction = (supplier: Supplier, action: SupplierActionType) => {
    setSelectedSupplier(null);
    setDialogTarget({ supplier, action });
  };

  return (
    <div className={styles.page}>
      <SuppliersView
        viewState={getListViewState(list.data, list.error)}
        activeStatus={activeStatus}
        suppliers={list.data?.data ?? []}
        page={page}
        limit={PAGE_SIZE}
        total={list.data?.total ?? 0}
        error={getListError(list.error, 'تعذّر تحميل قائمة الموردين')}
        onStatusChange={(status: SupplierStatus) => setSearchParams({ status }, { replace: true })}
        onPageChange={setPage}
        onRetry={() => void list.refetch()}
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
        loading={supplierAction.isPending}
        onClose={() => setDialogTarget(null)}
        onConfirm={() => {
          if (dialogTarget) supplierAction.mutate(dialogTarget);
        }}
      />
    </div>
  );
}
