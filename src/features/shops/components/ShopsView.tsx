import { PageHeader } from '../../../components/shared/PageHeader';
import type { ViewState } from '../../../types/view';
import {
  ActionRow,
  DataTableSection,
  DateCell,
  EmailWithVerificationCell,
  RecordNameButton,
} from '../../../components/shared';
import { StatusBadge, type TabItem, type TableColumn } from '../../../components/ui';
import type { Shop } from '../../../types/api';
import {
  SHOP_EMPTY_COPY,
  SHOP_FILTER_LABELS,
  SHOP_FILTER_ORDER,
  getShopAction,
  type ShopActionType,
  type ShopFilter,
} from '../model/shopRules';
import styles from './ShopsView.module.css';

export interface ShopsViewProps {
  viewState: ViewState;
  activeFilter: ShopFilter;
  shops: readonly Shop[];
  page: number;
  limit: number;
  total: number;
  error: { title: string; description: string };
  onFilterChange: (filter: ShopFilter) => void;
  onPageChange: (page: number) => void;
  onRetry: () => void;
  onAction: (shop: Shop, action: ShopActionType) => void;
  onSelectShop: (shop: Shop) => void;
}

/**
 * Pure presentational Shops screen reusing shared table, cell, and pagination components.
 */
export function ShopsView({
  viewState,
  activeFilter,
  shops,
  page,
  limit,
  total,
  error,
  onFilterChange,
  onPageChange,
  onRetry,
  onAction,
  onSelectShop,
}: ShopsViewProps) {
  const tabItems: TabItem[] = SHOP_FILTER_ORDER.map((filter) => ({
    id: filter,
    label: SHOP_FILTER_LABELS[filter],
  }));

  const columns: TableColumn<Shop>[] = [
    {
      key: 'shop',
      header: 'المتجر',
      render: (row) => (
        <RecordNameButton
          label={row.shopName}
          secondary={[row.ownerName, row.address]}
          onClick={() => onSelectShop(row)}
        />
      ),
    },
    {
      key: 'email',
      header: 'البريد الإلكتروني',
      render: (row) => (
        <EmailWithVerificationCell email={row.email} verified={row.emailVerified} />
      ),
    },
    {
      key: 'phone',
      header: 'الهاتف',
      dir: 'ltr',
      className: styles.nowrap,
      render: (row) => row.phone,
    },
    {
      key: 'status',
      header: 'الحالة',
      className: styles.nowrap,
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'createdAt',
      header: 'تاريخ التسجيل',
      className: styles.nowrap,
      render: (row) => <DateCell isoDate={row.createdAt} />,
    },
    {
      key: 'actions',
      header: 'الإجراءات',
      className: styles.nowrap,
      render: (row) => {
        const actionSpec = getShopAction(row);
        return (
          <ActionRow
            subject={row.shopName}
            actions={[
              {
                key: actionSpec.action,
                label: actionSpec.label,
                variant: actionSpec.variant,
                onClick: () => onAction(row, actionSpec.action),
              },
            ]}
          />
        );
      },
    },
  ];

  return (
    <div className={styles.page}>
      <PageHeader
        title="المتاجر"
        description="عرض حسابات المتاجر وإيقافها أو إعادة تفعيلها."
      />

      <DataTableSection
        viewState={viewState}
        columns={columns}
        data={shops}
        rowKey={(row) => row.id}
        caption="قائمة المتاجر"
        skeletonRows={5}
        tabs={{
          ariaLabel: 'تصفية المتاجر حسب الحالة',
          items: tabItems,
          value: activeFilter,
          onValueChange: (id) => onFilterChange(id as ShopFilter),
        }}
        emptyState={SHOP_EMPTY_COPY[activeFilter]}
        errorState={{
          ...error,
          onRetry,
        }}
        pagination={{
          page,
          limit,
          total,
          onPageChange,
        }}
      />
    </div>
  );
}
