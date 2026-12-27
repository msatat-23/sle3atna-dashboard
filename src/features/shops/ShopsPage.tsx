import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { getLastPage, getListError, getListViewState } from '../../lib/listState';
import type { Shop } from '../../types/api';
import { ShopConfirmDialog } from './components/ShopConfirmDialog';
import { ShopDetailsDrawer } from './components/ShopDetailsDrawer';
import { parseShopFilter, type ShopActionType, type ShopFilter } from './model/shopRules';
import { ShopsView } from './components/ShopsView';
import { useShopAction, useShopList, type ShopActionTarget } from './hooks/useShops';
import styles from './ShopsPage.module.css';

const PAGE_SIZE = 20;

export function ShopsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeFilter = parseShopFilter(searchParams.get('status'));
  // The page belongs to one tab, so any tab change starts again at page 1.
  const [paging, setPaging] = useState({ tab: activeFilter, page: 1 });
  if (paging.tab !== activeFilter) setPaging({ tab: activeFilter, page: 1 });
  const page = paging.tab === activeFilter ? paging.page : 1;
  const setPage = (next: number) => setPaging({ tab: activeFilter, page: next });

  // "All" is the list without a status parameter.
  const status = activeFilter === 'ALL' ? undefined : activeFilter;
  const list = useShopList({ status, page, limit: PAGE_SIZE });
  // An action can empty the last page.
  if (list.data && page > getLastPage(list.data.total, PAGE_SIZE)) {
    setPage(getLastPage(list.data.total, PAGE_SIZE));
  }

  const [selectedShop, setSelectedShop] = useState<Shop | null>(null);
  const [dialogTarget, setDialogTarget] = useState<ShopActionTarget | null>(null);
  const shopAction = useShopAction(() => setDialogTarget(null));

  const handleFilterChange = (filter: ShopFilter) => {
    setSearchParams(filter === 'ALL' ? {} : { status: filter }, { replace: true });
  };

  const handleAction = (shop: Shop, action: ShopActionType) => {
    setSelectedShop(null);
    setDialogTarget({ shop, action });
  };

  return (
    <div className={styles.page}>
      <ShopsView
        viewState={getListViewState(list.data, list.error)}
        activeFilter={activeFilter}
        shops={list.data?.data ?? []}
        page={page}
        limit={PAGE_SIZE}
        total={list.data?.total ?? 0}
        error={getListError(list.error, 'تعذّر تحميل قائمة المتاجر')}
        onFilterChange={handleFilterChange}
        onPageChange={setPage}
        onRetry={() => void list.refetch()}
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
        loading={shopAction.isPending}
        onClose={() => setDialogTarget(null)}
        onConfirm={() => {
          if (dialogTarget) shopAction.mutate(dialogTarget);
        }}
      />
    </div>
  );
}
