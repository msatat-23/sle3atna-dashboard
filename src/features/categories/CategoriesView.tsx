import { PageHeader } from '../../components/layout';
import type { ViewState } from '../../types/view';
import {
  Button,
  ChevronLeftIcon,
  EmptyState,
  ErrorState,
  PlusIcon,
  Skeleton,
  StatusBadge,
} from '../../components/ui';
import type { Category, CategoryNode } from '../../types/api';
import {
  countCategoryTree,
  getCategoryStatusMeta,
  getCategoryToggleLabel,
} from './categoryRules';

export interface CategoriesViewProps {
  viewState: ViewState;
  categories: readonly CategoryNode[];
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
    <div className="space-y-6">
      <PageHeader
        title="التصنيفات"
        description="إدارة شجرة التصنيفات الرئيسية والفرعية وتفعيلها أو إخفائها."
        action={
          <Button
            variant="accent"
            startIcon={<PlusIcon className="w-4 h-4" />}
            onClick={onAddRoot}
          >
            إضافة تصنيف
          </Button>
        }
      />

      {viewState === 'loading' && <CategoriesTreeSkeleton />}

      {viewState === 'error' && (
        <ErrorState
          title="تعذّر تحميل التصنيفات"
          description="حدث خطأ أثناء تحميل شجرة التصنيفات. يرجى المحاولة مرة أخرى."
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
              startIcon={<PlusIcon className="w-4 h-4" />}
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
              startIcon={<PlusIcon className="w-4 h-4" />}
              onClick={onAddRoot}
            >
              إضافة تصنيف
            </Button>
          }
        />
      )}

      {viewState === 'normal' && categories.length > 0 && (
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p className="type-label-sm text-ink-muted">
              <span>
                <span className="type-mono-data text-ink-primary">{counts.roots}</span>{' '}
                رئيسية
              </span>
              <span aria-hidden="true" className="mx-2">
                ·
              </span>
              <span>
                <span className="type-mono-data text-ink-primary">{counts.subs}</span>{' '}
                فرعية
              </span>
              <span aria-hidden="true" className="mx-2">
                ·
              </span>
              <span>
                <span className="type-mono-data text-ink-primary">{counts.active}</span>{' '}
                مفعّل
              </span>
              <span aria-hidden="true" className="mx-2">
                ·
              </span>
              <span>
                <span className="type-mono-data text-ink-primary">{counts.inactive}</span>{' '}
                غير مفعّل
              </span>
            </p>

            <div className="flex items-center gap-1">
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

          <div className="bg-surface border border-border-default rounded-lg overflow-hidden">
            <ul className="divide-y divide-border-default">
              {categories.map((root) => {
                const isExpanded = expandedIds.includes(root.id);
                const statusMeta = getCategoryStatusMeta(root.isActive);
                const childCount = root.children.length;

                return (
                  <li key={root.id}>
                    <div className="px-4 sm:px-5 py-3.5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 hover:bg-table-hover transition-colors duration-150">
                      <div className="flex items-center gap-2.5 min-w-0">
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
                          className="inline-flex items-center justify-center w-8 h-8 rounded-md text-ink-secondary hover:text-ink-primary hover:bg-surface-subtle transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-focus-ring"
                        >
                          <ChevronLeftIcon
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isExpanded ? '-rotate-90' : 'rotate-0'
                            }`}
                          />
                        </button>

                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 min-w-0">
                          <span className="type-body-md text-ink-primary">
                            {root.name}
                          </span>
                          <span className="type-label-sm text-ink-muted">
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

                      <div className="flex flex-wrap items-center gap-2 ps-10 lg:ps-0 shrink-0">
                        <Button
                          variant="secondary"
                          size="sm"
                          startIcon={<PlusIcon className="w-3.5 h-3.5" />}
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
                              ? 'text-status-danger-text hover:bg-status-danger-bg hover:text-status-danger-text'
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
                        className="panel-reveal border-t border-border-subtle bg-canvas divide-y divide-border-subtle"
                      >
                        {root.children.length === 0 ? (
                          <li className="ps-12 sm:ps-14 pe-4 sm:pe-5 py-3 flex flex-wrap items-center justify-between gap-2">
                            <span className="type-label-sm text-ink-muted">
                              لا توجد تصنيفات فرعية ضمن «{root.name}» بعد.
                            </span>
                            <Button
                              variant="ghost"
                              size="sm"
                              startIcon={<PlusIcon className="w-3.5 h-3.5" />}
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
                                className="ps-10 sm:ps-14 pe-4 sm:pe-5 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <span
                                    aria-hidden="true"
                                    className="w-3 h-px bg-border-strong shrink-0"
                                  />
                                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 min-w-0">
                                    <span className="type-body-sm text-ink-primary">
                                      {child.name}
                                    </span>
                                    <StatusBadge
                                      status={childStatus.status}
                                      label={childStatus.label}
                                    />
                                  </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-2 ps-5 sm:ps-0 shrink-0">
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
                                        ? 'text-status-danger-text hover:bg-status-danger-bg hover:text-status-danger-text'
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
      className="bg-surface border border-border-default rounded-lg divide-y divide-border-default overflow-hidden"
    >
      <div className="px-5 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1">
          <Skeleton className="w-6 h-6 rounded-md shrink-0" />
          <Skeleton variant="text" className="w-40" />
        </div>
        <Skeleton className="w-28 h-8 rounded-lg shrink-0" />
      </div>
      <div className="ps-14 pe-5 py-3 bg-canvas flex items-center justify-between gap-4">
        <Skeleton variant="text" className="w-32" />
        <Skeleton className="w-24 h-7 rounded-lg shrink-0" />
      </div>
      <div className="ps-14 pe-5 py-3 bg-canvas flex items-center justify-between gap-4">
        <Skeleton variant="text" className="w-28" />
        <Skeleton className="w-24 h-7 rounded-lg shrink-0" />
      </div>
      <div className="px-5 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1">
          <Skeleton className="w-6 h-6 rounded-md shrink-0" />
          <Skeleton variant="text" className="w-48" />
        </div>
        <Skeleton className="w-28 h-8 rounded-lg shrink-0" />
      </div>
      <div className="px-5 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 flex-1">
          <Skeleton className="w-6 h-6 rounded-md shrink-0" />
          <Skeleton variant="text" className="w-36" />
        </div>
        <Skeleton className="w-28 h-8 rounded-lg shrink-0" />
      </div>
    </div>
  );
}
