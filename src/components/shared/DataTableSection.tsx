import type { ReactNode } from 'react';
import type { ViewState } from '../../types/view';
import {
  EmptyState,
  ErrorState,
  Pagination,
  Table,
  Tabs,
  type TabItem,
  type TableColumn,
} from '../ui';
import styles from './DataTableSection.module.css';

export interface DataTableSectionProps<T> {
  viewState: ViewState;
  columns: readonly TableColumn<T>[];
  data: readonly T[];
  rowKey: (row: T) => string;
  caption: string;
  skeletonRows?: number;
  tabs?: {
    items: readonly TabItem[];
    value: string;
    onValueChange: (id: string) => void;
    ariaLabel: string;
  };
  emptyState: {
    title: string;
    description: string;
    action?: ReactNode;
  };
  errorState: {
    title: string;
    description: string;
    retryLabel?: string;
    onRetry: () => void;
  };
  pagination?: {
    page: number;
    limit: number;
    total: number;
    onPageChange: (page: number) => void;
  };
}

/**
 * Shared list section combining optional filter tabs, responsive Table
 * (desktop semantic table + mobile stacked cards), standardized empty/error/loading states,
 * and Pagination.
 */
export function DataTableSection<T>({
  viewState,
  columns,
  data,
  rowKey,
  caption,
  skeletonRows = 5,
  tabs,
  emptyState,
  errorState,
  pagination,
}: DataTableSectionProps<T>) {
  const displayData = viewState === 'empty' ? [] : data;

  return (
    <div className={styles.section}>
      {tabs && (
        <Tabs
          ariaLabel={tabs.ariaLabel}
          items={tabs.items}
          value={tabs.value}
          onValueChange={tabs.onValueChange}
        />
      )}

      <Table
        columns={columns}
        data={displayData}
        rowKey={rowKey}
        caption={caption}
        loading={viewState === 'loading'}
        skeletonRows={skeletonRows}
        emptyState={
          <EmptyState
            title={emptyState.title}
            description={emptyState.description}
            action={emptyState.action}
          />
        }
        errorState={
          viewState === 'error' ? (
            <ErrorState
              title={errorState.title}
              description={errorState.description}
              retryLabel={errorState.retryLabel ?? 'إعادة المحاولة'}
              onRetry={errorState.onRetry}
            />
          ) : undefined
        }
      />

      {viewState === 'normal' && pagination && pagination.total > 0 && (
        <Pagination
          page={pagination.page}
          limit={pagination.limit}
          total={pagination.total}
          onPageChange={pagination.onPageChange}
        />
      )}
    </div>
  );
}
