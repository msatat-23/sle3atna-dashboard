import { Link } from 'react-router';
import { PageHeader } from '../../../components/shared/PageHeader';
import type { ViewState } from '../../../types/view';
import {
  Card,
  CheckIcon,
  ChevronLeftIcon,
  ErrorState,
  Skeleton,
  StatCard,
  SuppliersIcon,
} from '../../../components/ui';
import { cn } from '../../../lib/cn';
import {
  ALL_SUPPLIERS_PATH,
  PENDING_SUPPLIERS_PATH,
  buildOverviewCards,
  formatPendingSuppliersMessage,
  hasPendingSuppliers,
  type OverviewCounts,
} from '../model/overviewRules';
import styles from './OverviewView.module.css';

export interface OverviewViewProps {
  viewState: ViewState;
  counts: OverviewCounts;
  error: { title: string; description: string };
  onRetry: () => void;
}

/**
 * Pure presentational Overview screen.
 * Displays strictly the four specification counts (no charts, trends, percentages, or activity)
 * plus a shortcut card to review pending suppliers (with a friendly zero state).
 */
export function OverviewView({
  viewState,
  counts,
  error,
  onRetry,
}: OverviewViewProps) {
  const isLoading = viewState === 'loading';
  const isError = viewState === 'error';
  const cards = buildOverviewCards(counts);
  const pendingExist = hasPendingSuppliers(counts);

  return (
    <div className={styles.page}>
      <PageHeader
        title="نظرة عامة"
        description="ملخص أعداد الموردين والمتاجر مع اختصار مباشر لمراجعة الطلبات المعلّقة."
      />

      {isError ? (
        <ErrorState
          {...error}
          retryLabel="إعادة المحاولة"
          onRetry={onRetry}
        />
      ) : (
        <>
          <section aria-label="ملخص الإحصائيات">
            <div className={styles.grid}>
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
                    className={styles.cardLink}
                  >
                    <StatCard
                      label={card.label}
                      value={card.value}
                      description={card.description}
                      tone={card.tone}
                      className={styles.statCard}
                      action={
                        <ChevronLeftIcon className={styles.cardArrow} />
                      }
                    />
                  </Link>
                ),
              )}
            </div>
          </section>

          <section aria-label="مراجعة الموردين المعلّقين">
            <Card>
              {isLoading ? (
                <div
                  role="status"
                  aria-label="جاري التحميل"
                  className={styles.pending}
                >
                  <div className={cn(styles.pendingMain, styles.grow)}>
                    <Skeleton variant="rect" className={styles.fixed} />
                    <div className={styles.skeletonText}>
                      <Skeleton variant="heading" />
                      <Skeleton variant="text" className={styles.skeletonLine} />
                    </div>
                  </div>
                  <Skeleton variant="rect" className={styles.fixed} />
                </div>
              ) : (
                <div className={cn(styles.pending, styles.ready)}>
                  <div className={styles.pendingMain}>
                    <div
                      className={cn(styles.badge, pendingExist ? styles.badgeWarning : styles.badgeSuccess)}
                    >
                      {pendingExist ? (
                        <SuppliersIcon className={styles.badgeIcon} />
                      ) : (
                        <CheckIcon className={styles.badgeIcon} />
                      )}
                    </div>

                    <div className={styles.message}>
                      <h2 className={cn(styles.title, 'type-heading-md')}>
                        {pendingExist
                          ? 'مراجعة طلبات الموردين'
                          : 'لا توجد طلبات موردين معلّقة'}
                      </h2>
                      <p className={cn(styles.text, 'type-body-md')}>
                        {formatPendingSuppliersMessage(counts.pendingSuppliers)}
                      </p>
                    </div>
                  </div>

                  {pendingExist ? (
                    <Link
                      to={PENDING_SUPPLIERS_PATH}
                      className={cn(styles.action, styles.actionPrimary, 'type-body-sm')}
                    >
                      <span>مراجعة الطلبات</span>
                      <ChevronLeftIcon className={styles.icon} />
                    </Link>
                  ) : (
                    <Link
                      to={ALL_SUPPLIERS_PATH}
                      className={cn(styles.action, styles.actionSecondary, 'type-body-sm')}
                    >
                      <span>عرض الموردين</span>
                      <ChevronLeftIcon className={styles.icon} />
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
