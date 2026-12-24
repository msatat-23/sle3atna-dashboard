import { ChevronLeftIcon, ChevronRightIcon } from './icons';
import { cn, getPageBounds, getPaginationRange } from './utils';

export interface PaginationProps {
  page: number;
  limit: number;
  total: number;
  onPageChange: (page: number) => void;
  disabled?: boolean;
  className?: string;
}

export function Pagination({
  page,
  limit,
  total,
  onPageChange,
  disabled = false,
  className,
}: PaginationProps) {
  const { safePage, totalPages, start, end } = getPageBounds(page, limit, total);
  const items = getPaginationRange(safePage, totalPages);

  const isFirst = safePage <= 1 || disabled;
  const isLast = safePage >= totalPages || disabled;

  return (
    <div
      className={cn(
        'flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1',
        className,
      )}
    >
      <p className="type-label-sm text-ink-muted">
        {total === 0 ? (
          'لا توجد نتائج'
        ) : (
          <>
            عرض{' '}
            <span className="type-mono-data text-ink-primary">
              {start}–{end}
            </span>{' '}
            من{' '}
            <span className="type-mono-data text-ink-primary">
              {total.toLocaleString('en-US')}
            </span>
          </>
        )}
      </p>

      <nav aria-label="التنقل بين الصفحات" className="flex items-center gap-1 flex-wrap">
        <button
          type="button"
          disabled={isFirst}
          onClick={() => onPageChange(safePage - 1)}
          aria-label="الصفحة السابقة"
          className="inline-flex items-center gap-1 min-h-9 px-3 py-1.5 rounded-lg border border-border-default bg-surface text-ink-secondary type-label-sm transition-colors duration-150 cursor-pointer hover:bg-surface-subtle hover:text-ink-primary disabled:opacity-45 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <ChevronRightIcon className="w-4 h-4 shrink-0" />
          <span>السابق</span>
        </button>

        {items.map((item) => {
          if (item === 'ellipsis-start' || item === 'ellipsis-end') {
            return (
              <span
                key={item}
                aria-hidden="true"
                className="px-2 type-label-sm text-ink-muted select-none"
              >
                …
              </span>
            );
          }

          const isCurrent = item === safePage;
          return (
            <button
              key={item}
              type="button"
              disabled={disabled}
              aria-current={isCurrent ? 'page' : undefined}
              aria-label={`صفحة ${item}`}
              onClick={() => onPageChange(item)}
              className={cn(
                'min-w-9 min-h-9 px-2.5 py-1.5 rounded-lg border type-mono-data transition-colors duration-150 cursor-pointer',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring',
                'disabled:opacity-50 disabled:cursor-not-allowed',
                isCurrent
                  ? 'bg-action-primary text-ink-inverse border-transparent'
                  : 'bg-surface text-ink-primary border-border-default hover:bg-surface-subtle',
              )}
            >
              {item}
            </button>
          );
        })}

        <button
          type="button"
          disabled={isLast}
          onClick={() => onPageChange(safePage + 1)}
          aria-label="الصفحة التالية"
          className="inline-flex items-center gap-1 min-h-9 px-3 py-1.5 rounded-lg border border-border-default bg-surface text-ink-secondary type-label-sm transition-colors duration-150 cursor-pointer hover:bg-surface-subtle hover:text-ink-primary disabled:opacity-45 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
        >
          <span>التالي</span>
          <ChevronLeftIcon className="w-4 h-4 shrink-0" />
        </button>
      </nav>
    </div>
  );
}
