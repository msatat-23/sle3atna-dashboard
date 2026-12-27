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
import type { Supplier, SupplierStatus } from '../../../types/api';
import {
  SUPPLIER_EMPTY_COPY,
  SUPPLIER_STATUS_LABELS,
  SUPPLIER_STATUS_ORDER,
  getSupplierActions,
  type SupplierActionType,
} from '../model/supplierRules';
import styles from './SuppliersView.module.css';

export interface SuppliersViewProps {
  viewState: ViewState;
  activeStatus: SupplierStatus;
  suppliers: readonly Supplier[];
  page: number;
  limit: number;
  total: number;
  error: { title: string; description: string };
  onStatusChange: (status: SupplierStatus) => void;
  onPageChange: (page: number) => void;
  onRetry: () => void;
  onAction: (supplier: Supplier, action: SupplierActionType) => void;
  onSelectSupplier: (supplier: Supplier) => void;
}

/**
 * Pure presentational Suppliers screen using shared table, cell, and pagination components.
 */
export function SuppliersView({
  viewState,
  activeStatus,
  suppliers,
  page,
  limit,
  total,
  error,
  onStatusChange,
  onPageChange,
  onRetry,
  onAction,
  onSelectSupplier,
}: SuppliersViewProps) {
  const tabItems: TabItem[] = SUPPLIER_STATUS_ORDER.map((status) => ({
    id: status,
    label: SUPPLIER_STATUS_LABELS[status],
  }));

  const columns: TableColumn<Supplier>[] = [
    {
      key: 'company',
      header: 'المورد',
      render: (row) => (
        <RecordNameButton
          label={row.companyName}
          secondary={[row.contactName, row.address]}
          onClick={() => onSelectSupplier(row)}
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
      render: (row) => row.phone,
    },
    {
      key: 'createdAt',
      header: 'تاريخ التسجيل',
      render: (row) => <DateCell isoDate={row.createdAt} />,
    },
    {
      key: 'status',
      header: 'الحالة',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'actions',
      header: 'الإجراءات',
      render: (row) => (
        <ActionRow
          subject={row.companyName}
          actions={getSupplierActions(row).map((item) => ({
            key: item.action,
            label: item.label,
            variant: item.variant,
            disabled: item.disabled,
            disabledReason: item.disabledReason,
            onClick: () => onAction(row, item.action),
          }))}
        />
      ),
    },
  ];

  return (
    <div className={styles.page}>
      <PageHeader
        title="الموردون"
        description="مراجعة طلبات الموردين واعتمادها أو رفضها أو إيقافها."
      />

      <DataTableSection
        viewState={viewState}
        columns={columns}
        data={suppliers}
        rowKey={(row) => row.id}
        caption="قائمة الموردين"
        skeletonRows={5}
        tabs={{
          ariaLabel: 'تصفية الموردين حسب الحالة',
          items: tabItems,
          value: activeStatus,
          onValueChange: (id) => onStatusChange(id as SupplierStatus),
        }}
        emptyState={SUPPLIER_EMPTY_COPY[activeStatus]}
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
