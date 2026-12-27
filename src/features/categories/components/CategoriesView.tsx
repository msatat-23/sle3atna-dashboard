import { PageHeader } from '../../../components/shared/PageHeader';
import type { ViewState } from '../../../types/view';
import {
  Button,
  ChevronLeftIcon,
  EmptyState,
  ErrorState,
  PlusIcon,
  Skeleton,
  StatusBadge,
} from '../../../components/ui';
import type { Category, CategoryNode } from '../../../types/api';
import {
  countCategoryTree,
  getCategoryStatusMeta,
  getCategoryToggleLabel,
} from '../model/categoryRules';
import { cn } from '../../../lib/cn';
import styles from './CategoriesView.module.css';

export interface CategoriesViewProps {
  viewState: ViewState;
  categories: readonly CategoryNode[];
  error: { title: string; description: string };
  expandedIds: readonly string[];
  onToggleExpand: (id: string) => void;
  onExpandAll: () => void;
  onCollapseAll: () => void;
  onAddRoot: () => void;
  onAddSub: (root: CategoryNode) => void;
  onRename: (category: Category, parentName?: string) => void;
  onToggleActive: (category: Category, parentName?: string) => void;
  onRetry: () => void;
}

/**
 * Pure presentational Categories screen displaying a two-level category tree.
 * Receives all data, expanded state, and callbacks strictly through props.
 */
export function CategoriesView({
  viewState,
  categories,
  error,
  expandedIds,
  onToggleExpand,
  onExpandAll,
  onCollapseAll,
  onAddRoot,
  onAddSub,
  onRename,
  onToggleActive,
  onRetry,
}: CategoriesViewProps) {
  const counts = countCategoryTree(categories);
  const allExpanded =
    categories.length > 0 && expandedIds.length >= categories.length;

  return (
    <div className={styles.page}>
      <PageHeader
        title="التصنيفات"
        description="إدارة شجرة التصنيفات الرئيسية والفرعية وتفعيلها أو إخفائها."
        action={
          <Button
            variant="accent"
            startIcon={<PlusIcon className={styles.icon} />}
            onClick={onAddRoot}
          >
            إضافة تصنيف
          </Button>
        }
      />

      {viewState === 'loading' && <CategoriesTreeSkeleton />}

      {viewState === 'error' && (
        <ErrorState
          {...error}
          retryLabel="إعادة المحاولة"
          onRetry={onRetry}
        />
      )}

      {viewState === 'empty' && (
        <EmptyState
          title="لا توجد تصنيفات بعد"
          description="أضف أول تصنيف رئيسي ليتمكن الموردون من ربط منتجاتهم به."
          action={
            <Button
              variant="accent"
              startIcon={<PlusIcon className={styles.icon} />}
              onClick={onAddRoot}
            >
              إضافة تصنيف
            </Button>
          }
        />
      )}

      {viewState === 'normal' && categories.length === 0 && (
        <EmptyState
          title="لا توجد تصنيفات بعد"
          description="أضف أول تصنيف رئيسي ليتمكن الموردون من ربط منتجاتهم به."
          action={
            <Button
              variant="accent"
              startIcon={<PlusIcon className={styles.icon} />}
              onClick={onAddRoot}
            >
              إضافة تصنيف
            </Button>
          }
        />
      )}

      {viewState === 'normal' && categories.length > 0 && (
        <div className={styles.content}>
          <div className={styles.toolbar}>
            <p className={cn(styles.counts, 'type-label-sm')}>
              <span>
                <span className={cn(styles.count, 'type-mono-data')}>{counts.roots}</span>{' '}
                رئيسية
              </span>
              <span aria-hidden="true" className={styles.separator}>
                ·
              </span>
              <span>
                <span className={cn(styles.count, 'type-mono-data')}>{counts.subs}</span>{' '}
                فرعية
              </span>
              <span aria-hidden="true" className={styles.separator}>
                ·
              </span>
              <span>
                <span className={cn(styles.count, 'type-mono-data')}>{counts.active}</span>{' '}
                مفعّل
              </span>
              <span aria-hidden="true" className={styles.separator}>
                ·
              </span>
              <span>
                <span className={cn(styles.count, 'type-mono-data')}>{counts.inactive}</span>{' '}
                غير مفعّل
              </span>
            </p>

            <div className={styles.toolbarActions}>
              <Button
                variant="ghost"
                size="sm"
                disabled={allExpanded}
                onClick={onExpandAll}
              >
                توسيع الكل
              </Button>
              <Button
                variant="ghost"
                size="sm"
                disabled={expandedIds.length === 0}
                onClick={onCollapseAll}
              >
                طي الكل
              </Button>
            </div>
          </div>

          <div className={styles.tree}>
            <ul className={styles.roots}>
              {categories.map((root) => {
                const isExpanded = expandedIds.includes(root.id);
                const statusMeta = getCategoryStatusMeta(root.isActive);
                const childCount = root.children.length;

                return (
                  <li key={root.id}>
                    <div className={styles.rootRow}>
                      <div className={styles.rowMain}>
                        <button
                          type="button"
                          aria-expanded={isExpanded}
                          aria-controls={`category-children-${root.id}`}
                          aria-label={
                            isExpanded
                              ? `طي تصنيفات ${root.name}`
                              : `توسيع تصنيفات ${root.name}`
                          }
                          onClick={() => onToggleExpand(root.id)}
                          className={styles.toggle}
                        >
                          <ChevronLeftIcon
                            className={cn(styles.chevron, isExpanded && styles.chevronOpen)}
                          />
                        </button>

                        <div className={styles.rowLabels}>
                          <span className={cn(styles.rootName, 'type-body-md')}>
                            {root.name}
                          </span>
                          <span className={cn(styles.counts, 'type-label-sm')}>
                            {childCount > 0
                              ? `${childCount} فرعية`
                              : 'بدون فرعية'}
                          </span>
                          <StatusBadge
                            status={statusMeta.status}
                            label={statusMeta.label}
                          />
                        </div>
                      </div>

                      <div className={styles.rootActions}>
                        <Button
                          variant="secondary"
                          size="sm"
                          startIcon={<PlusIcon className={styles.smallIcon} />}
                          aria-label={`إضافة فرعي: ${root.name}`}
                          onClick={() => onAddSub(root)}
                        >
                          إضافة فرعي
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          aria-label={`إعادة تسمية: ${root.name}`}
                          onClick={() => onRename(root)}
                        >
                          إعادة تسمية
                        </Button>
                        <Button
                          variant={root.isActive ? 'ghost' : 'secondary'}
                          size="sm"
                          className={
                            root.isActive
                              ? styles.danger
                              : undefined
                          }
                          aria-label={`${getCategoryToggleLabel(root.isActive)}: ${root.name}`}
                          onClick={() => onToggleActive(root)}
                        >
                          {getCategoryToggleLabel(root.isActive)}
                        </Button>
                      </div>
                    </div>

                    {isExpanded && (
                      <ul
                        id={`category-children-${root.id}`}
                        className={cn(styles.children, 'panel-reveal')}
                      >
                        {root.children.length === 0 ? (
                          <li className={styles.noChildren}>
                            <span className={cn(styles.counts, 'type-label-sm')}>
                              لا توجد تصنيفات فرعية ضمن «{root.name}» بعد.
                            </span>
                            <Button
                              variant="ghost"
                              size="sm"
                              startIcon={<PlusIcon className={styles.smallIcon} />}
                              onClick={() => onAddSub(root)}
                            >
                              إضافة تصنيف فرعي
                            </Button>
                          </li>
                        ) : (
                          root.children.map((child) => {
                            const childStatus = getCategoryStatusMeta(child.isActive);
                            return (
                              <li
                                key={child.id}
                                className={styles.childRow}
                              >
                                <div className={styles.rowMain}>
                                  <span
                                    aria-hidden="true"
                                    className={styles.dash}
                                  />
                                  <div className={styles.rowLabels}>
                                    <span className={cn(styles.childName, 'type-body-sm')}>
                                      {child.name}
                                    </span>
                                    <StatusBadge
                                      status={childStatus.status}
                                      label={childStatus.label}
                                    />
                                  </div>
                                </div>

                                <div className={styles.childActions}>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    aria-label={`إعادة تسمية: ${child.name}`}
                                    onClick={() => onRename(child, root.name)}
                                  >
                                    إعادة تسمية
                                  </Button>
                                  <Button
                                    variant={child.isActive ? 'ghost' : 'secondary'}
                                    size="sm"
                                    className={
                                      child.isActive
                                        ? styles.danger
                                        : undefined
                                    }
                                    aria-label={`${getCategoryToggleLabel(child.isActive)}: ${child.name}`}
                                    onClick={() => onToggleActive(child, root.name)}
                                  >
                                    {getCategoryToggleLabel(child.isActive)}
                                  </Button>
                                </div>
                              </li>
                            );
                          })
                        )}
                      </ul>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}

function CategoriesTreeSkeleton() {
  return (
    <div
      role="status"
      aria-label="جاري تحميل التصنيفات"
      className={cn(styles.tree, styles.roots)}
    >
      <div className={styles.skeletonRow}>
        <div className={styles.skeletonMain}>
          <Skeleton className={styles.skeletonSquare} />
          <Skeleton variant="text" />
        </div>
        <Skeleton className={styles.skeletonButton} />
      </div>
      <div className={styles.skeletonSubRow}>
        <Skeleton variant="text" />
        <Skeleton className={styles.skeletonSmallButton} />
      </div>
      <div className={styles.skeletonSubRow}>
        <Skeleton variant="text" />
        <Skeleton className={styles.skeletonSmallButton} />
      </div>
      <div className={styles.skeletonRow}>
        <div className={styles.skeletonMain}>
          <Skeleton className={styles.skeletonSquare} />
          <Skeleton variant="text" />
        </div>
        <Skeleton className={styles.skeletonButton} />
      </div>
      <div className={styles.skeletonRow}>
        <div className={styles.skeletonMain}>
          <Skeleton className={styles.skeletonSquare} />
          <Skeleton variant="text" />
        </div>
        <Skeleton className={styles.skeletonButton} />
      </div>
    </div>
  );
}
