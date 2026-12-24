import type { ReactNode } from 'react';
import { EmptyState } from './EmptyState';
import { Skeleton } from './Skeleton';
import { cn } from './utils';

export interface TableColumn<T> {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
  align?: 'start' | 'end' | 'center';
  dir?: 'rtl' | 'ltr';
  mobileLabel?: string;
  hideOnMobile?: boolean;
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

const alignClasses: Record<'start' | 'end' | 'center', string> = {
  start: 'text-start',
  end: 'text-end',
  center: 'text-center',
};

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
    <div className={cn('w-full', className)}>
      {/* Wide screens: native semantic table */}
      <div className="hidden xl:block bg-surface border border-border-default rounded-lg overflow-x-auto">
        <table className="w-full border-collapse text-start">
          {caption && <caption className="sr-only">{caption}</caption>}
          <thead>
            <tr className="bg-surface-subtle border-b border-border-default">
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={cn(
                    'py-3 px-4 type-label-sm text-ink-secondary whitespace-nowrap',
                    alignClasses[column.align ?? 'start'],
                    column.className,
                  )}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {loading
              ? Array.from({ length: skeletonRows }, (_, rowIndex) => (
                  <tr key={`skeleton-${rowIndex}`} aria-busy="true">
                    {columns.map((column) => (
                      <td key={column.key} className="py-3.5 px-4">
                        <Skeleton variant="text" className="w-3/4 max-w-40" />
                      </td>
                    ))}
                  </tr>
                ))
              : data.map((row) => (
                  <tr
                    key={rowKey(row)}
                    className="hover:bg-table-hover transition-colors duration-150"
                  >
                    {columns.map((column) => (
                      <td
                        key={column.key}
                        className={cn(
                          'py-3.5 px-4 type-body-sm text-ink-primary align-middle',
                          alignClasses[column.align ?? 'start'],
                          column.className,
                        )}
                      >
                        <span
                          dir={column.dir}
                          className={cn(
                            column.dir === 'ltr' && 'type-mono-data inline-block',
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
      <div className="xl:hidden grid gap-3 md:grid-cols-2 md:items-start" data-testid="table-mobile-cards">
        {loading
          ? Array.from({ length: Math.min(skeletonRows, 3) }, (_, cardIndex) => (
              <div
                key={`mobile-skeleton-${cardIndex}`}
                aria-busy="true"
                className="bg-surface border border-border-default rounded-lg p-4 space-y-3"
              >
                <Skeleton variant="heading" className="w-2/3 h-5" />
                <Skeleton variant="text" className="w-full" />
                <Skeleton variant="text" className="w-1/2" />
              </div>
            ))
          : data.map((row) => (
              <div
                key={rowKey(row)}
                className="bg-surface border border-border-default rounded-lg p-4 divide-y divide-border-subtle"
              >
                {columns
                  .filter((col) => !col.hideOnMobile)
                  .map((column) => (
                    <div
                      key={column.key}
                      className="py-2.5 first:pt-0 last:pb-0 flex items-center justify-between gap-4"
                    >
                      <span className="type-label-sm text-ink-muted shrink-0">
                        {column.mobileLabel ?? column.header}
                      </span>
                      <div
                        dir={column.dir}
                        className={cn(
                          'type-body-sm text-ink-primary text-end min-w-0 break-words',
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
