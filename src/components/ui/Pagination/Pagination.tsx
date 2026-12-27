import { ChevronLeftIcon, ChevronRightIcon } from '../icons/icons';
import { cn } from '../../../lib/cn';
import { getPageBounds, getPaginationRange } from './pagination';
import styles from './Pagination.module.css';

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
      className={cn(styles.root, className)}
    >
      <p className={cn('type-label-sm', styles.summary)}>
        {total === 0 ? (
          'لا توجد نتائج'
        ) : (
          <>
            عرض{' '}
            <span className={cn('type-mono-data', styles.number)}>
              {start}–{end}
            </span>{' '}
            من{' '}
            <span className={cn('type-mono-data', styles.number)}>
              {total.toLocaleString('en-US')}
            </span>
          </>
        )}
      </p>

      <nav aria-label="التنقل بين الصفحات" className={styles.nav}>
        <button
          type="button"
          disabled={isFirst}
          onClick={() => onPageChange(safePage - 1)}
          aria-label="الصفحة السابقة"
          className={cn(styles.step, 'type-label-sm')}
        >
          <ChevronRightIcon className={styles.arrow} />
          <span>السابق</span>
        </button>

        {items.map((item) => {
          if (item === 'ellipsis-start' || item === 'ellipsis-end') {
            return (
              <span
                key={item}
                aria-hidden="true"
                className={cn('type-label-sm', styles.ellipsis)}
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
                styles.page,
                'type-mono-data',
                isCurrent ? styles.current : styles.other,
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
          className={cn(styles.step, 'type-label-sm')}
        >
          <span>التالي</span>
          <ChevronLeftIcon className={styles.arrow} />
        </button>
      </nav>
    </div>
  );
}
