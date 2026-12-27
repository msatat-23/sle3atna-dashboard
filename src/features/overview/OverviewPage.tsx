import { getListError } from '../../lib/listState';
import type { ViewState } from '../../types/view';
import { useShopList } from '../shops/hooks/useShops';
import { useSupplierList } from '../suppliers/hooks/useSuppliers';
import { OverviewView } from './components/OverviewView';
import styles from './OverviewPage.module.css';

export function OverviewPage() {
  // There is no statistics endpoint: each count is the `total` of a one-row list.
  const pendingSuppliers = useSupplierList({ status: 'PENDING', limit: 1 });
  const activeSuppliers = useSupplierList({ status: 'ACTIVE', limit: 1 });
  const activeShops = useShopList({ status: 'ACTIVE', limit: 1 });
  const suspendedShops = useShopList({ status: 'SUSPENDED', limit: 1 });

  const queries = [pendingSuppliers, activeSuppliers, activeShops, suspendedShops];
  // A count with no value yet would read as zero, so wait for all four.
  const ready = queries.every((query) => query.data);
  const error = queries.find((query) => query.error)?.error;
  const viewState: ViewState = ready ? 'normal' : error ? 'error' : 'loading';

  return (
    <div className={styles.page}>
      <OverviewView
        viewState={viewState}
        counts={{
          pendingSuppliers: pendingSuppliers.data?.total ?? 0,
          activeSuppliers: activeSuppliers.data?.total ?? 0,
          activeShops: activeShops.data?.total ?? 0,
          suspendedShops: suspendedShops.data?.total ?? 0,
        }}
        error={getListError(error, 'تعذّر تحميل الإحصائيات')}
        onRetry={() => {
          for (const query of queries) if (query.error) void query.refetch();
        }}
      />
    </div>
  );
}
