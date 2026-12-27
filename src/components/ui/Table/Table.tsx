import type { ReactNode } from 'react';
import { EmptyState } from '../EmptyState/EmptyState';
import { Skeleton } from '../Skeleton/Skeleton';
import { cn } from '../../../lib/cn';
import styles from './Table.module.css';

export interface TableColumn<T> {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
  dir?: 'rtl' | 'ltr';
  className?: string;
}

export interface TableProps<T> {
  columns: readonly TableColumn<T>[];
  data: readonly T[];
  rowKey: (row: T) => string;
  caption?: string;
  loading?: boolean;
  skeletonRows?: number;
  emptyState?: ReactNode;
  errorState?: ReactNode;
  className?: string;
}

export function Table<T>({
  columns,
  data,
  rowKey,
  caption,
  loading = false,
  skeletonRows = 4,
  emptyState,
  errorState,
  className,
}: TableProps<T>) {
  if (errorState) {
    return <div className={className}>{errorState}</div>;
  }

  if (!loading && data.length === 0) {
    return (
      <div className={className}>
        {emptyState ?? (
          <EmptyState
            title="لا توجد بيانات لعرضها"
            description="ستظهر السجلات هنا بمجرد إضافتها أو تغيير خيارات التصفية."
          />
        )}
      </div>
    );
  }

  return (
    <div className={cn(styles.root, className)}>
      {/* Wide screens: native semantic table */}
      <div className={styles.wide}>
        <table className={styles.table}>
          {caption && <caption className={styles.caption}>{caption}</caption>}
          <thead>
            <tr className={styles.headRow}>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={cn(
                    styles.th,
                    'type-label-sm',
                    column.className,
                  )}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className={styles.tbody}>
            {loading
              ? Array.from({ length: skeletonRows }, (_, rowIndex) => (
                  <tr key={`skeleton-${rowIndex}`} aria-busy="true">
                    {columns.map((column) => (
                      <td key={column.key} className={styles.skeletonCell}>
                        <Skeleton variant="text" className={styles.skeletonLine} />
                      </td>
                    ))}
                  </tr>
                ))
              : data.map((row) => (
                  <tr
                    key={rowKey(row)}
                    className={styles.row}
                  >
                    {columns.map((column) => (
                      <td
                        key={column.key}
                        className={cn(
                          styles.td,
                          'type-body-sm',
                          column.className,
                        )}
                      >
                        <span
                          dir={column.dir}
                          className={cn(
                            column.dir === 'ltr' && cn('type-mono-data', styles.ltr),
                          )}
                        >
                          {column.render(row)}
                        </span>
                      </td>
                    ))}
                  </tr>
                ))}
          </tbody>
        </table>
      </div>

      {/* Smaller screens: stacked cards, two per row from tablet width */}
      <div className={styles.cards} data-testid="table-mobile-cards">
        {loading
          ? Array.from({ length: Math.min(skeletonRows, 3) }, (_, cardIndex) => (
              <div
                key={`mobile-skeleton-${cardIndex}`}
                aria-busy="true"
                className={cn(styles.card, styles.skeletonCard)}
              >
                <Skeleton variant="heading" />
                <Skeleton variant="text" />
                <Skeleton variant="text" />
              </div>
            ))
          : data.map((row) => (
              <div
                key={rowKey(row)}
                className={cn(styles.card, styles.fields)}
              >
                {columns.map((column) => (
                    <div
                      key={column.key}
                      className={styles.field}
                    >
                      <span className={cn('type-label-sm', styles.fieldLabel)}>
                        {column.header}
                      </span>
                      <div
                        dir={column.dir}
                        className={cn(
                          styles.fieldValue,
                          'type-body-sm',
                          column.dir === 'ltr' && 'type-mono-data',
                        )}
                      >
                        {column.render(row)}
                      </div>
                    </div>
                  ))}
              </div>
            ))}
      </div>
    </div>
  );
}
