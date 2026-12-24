import { Link } from 'react-router';
import { PageHeader } from '../../components/layout';
import type { ViewState } from '../../types/view';
import {
  Card,
  CheckIcon,
  ChevronLeftIcon,
  ErrorState,
  Skeleton,
  StatCard,
  SuppliersIcon,
  cn,
} from '../../components/ui';
import {
  ALL_SUPPLIERS_PATH,
  PENDING_SUPPLIERS_PATH,
  buildOverviewCards,
  formatPendingSuppliersMessage,
  hasPendingSuppliers,
  type OverviewCounts,
} from './overviewRules';

export interface OverviewViewProps {
  viewState: ViewState;
  counts: OverviewCounts;
  onRetry: () => void;
}

const ACTION_LINK_BASE =
  'inline-flex items-center justify-center gap-2 min-h-10 px-4 rounded-lg type-body-sm transition-[background-color,color,border-color,transform] duration-150 whitespace-nowrap shrink-0 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring';

/**
 * Pure presentational Overview screen.
 * Displays strictly the four specification counts (no charts, trends, percentages, or activity)
 * plus a shortcut card to review pending suppliers (with a friendly zero state).
 */
export function OverviewView({
  viewState,
  counts,
  onRetry,
}: OverviewViewProps) {
  const isLoading = viewState === 'loading';
  const isError = viewState === 'error';
  const cards = buildOverviewCards(counts);
  const pendingExist = hasPendingSuppliers(counts);

  return (
    <div className="space-y-6">
      <PageHeader
        title="نظرة عامة"
        description="ملخص أعداد الموردين والمتاجر مع اختصار مباشر لمراجعة الطلبات المعلّقة."
      />

      {isError ? (
        <ErrorState
          title="تعذّر تحميل الإحصائيات"
          description="حدث خطأ أثناء تحميل أعداد الموردين والمتاجر. يرجى المحاولة مرة أخرى."
          retryLabel="إعادة المحاولة"
          onRetry={onRetry}
        />
      ) : (
        <>
          <section aria-label="ملخص الإحصائيات">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {cards.map((card) =>
                isLoading ? (
                  <StatCard
                    key={card.id}
                    label={card.label}
                    value={0}
                    description={card.description}
                    loading
                  />
                ) : (
                  <Link
                    key={card.id}
                    to={card.to}
                    className="group block h-full rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                  >
                    <StatCard
                      label={card.label}
                      value={card.value}
                      description={card.description}
                      tone={card.tone}
                      className="h-full transition-colors duration-150 group-hover:border-border-strong group-hover:bg-table-hover"
                      action={
                        <ChevronLeftIcon className="w-4 h-4 text-ink-muted transition-transform duration-150 group-hover:text-ink-primary group-hover:-translate-x-0.5" />
                      }
                    />
                  </Link>
                ),
              )}
            </div>
          </section>

          <section aria-label="مراجعة الموردين المعلّقين">
            <Card padding="lg">
              {isLoading ? (
                <div
                  role="status"
                  aria-label="جاري التحميل"
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-start gap-4 flex-1 min-w-0">
                    <Skeleton variant="rect" className="w-11 h-11 shrink-0" />
                    <div className="space-y-2 flex-1 max-w-md">
                      <Skeleton variant="heading" className="w-44 h-6" />
                      <Skeleton variant="text" className="w-full max-w-sm" />
                    </div>
                  </div>
                  <Skeleton variant="rect" className="w-36 h-10 shrink-0" />
                </div>
              ) : (
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  <div className="flex items-start gap-4 min-w-0">
                    <div
                      className={cn(
                        'w-11 h-11 rounded-lg border flex items-center justify-center shrink-0',
                        pendingExist
                          ? 'bg-status-warning-bg border-status-warning-border text-status-warning-text'
                          : 'bg-status-success-bg border-status-success-border text-status-success-text',
                      )}
                    >
                      {pendingExist ? (
                        <SuppliersIcon className="w-5 h-5" />
                      ) : (
                        <CheckIcon className="w-5 h-5" />
                      )}
                    </div>

                    <div className="space-y-1 min-w-0">
                      <h2 className="type-heading-md text-ink-primary">
                        {pendingExist
                          ? 'مراجعة طلبات الموردين'
                          : 'لا توجد طلبات موردين معلّقة'}
                      </h2>
                      <p className="type-body-md text-ink-secondary">
                        {formatPendingSuppliersMessage(counts.pendingSuppliers)}
                      </p>
                    </div>
                  </div>

                  {pendingExist ? (
                    <Link
                      to={PENDING_SUPPLIERS_PATH}
                      className={cn(
                        ACTION_LINK_BASE,
                        'bg-action-primary text-ink-inverse border border-transparent hover:bg-action-primary-hover active:bg-action-primary-pressed w-full sm:w-auto',
                      )}
                    >
                      <span>مراجعة الطلبات</span>
                      <ChevronLeftIcon className="w-4 h-4" />
                    </Link>
                  ) : (
                    <Link
                      to={ALL_SUPPLIERS_PATH}
                      className={cn(
                        ACTION_LINK_BASE,
                        'bg-surface border border-border-strong text-ink-primary hover:bg-surface-subtle w-full sm:w-auto',
                      )}
                    >
                      <span>عرض الموردين</span>
                      <ChevronLeftIcon className="w-4 h-4" />
                    </Link>
                  )}
                </div>
              )}
            </Card>
          </section>
        </>
      )}
    </div>
  );
}
