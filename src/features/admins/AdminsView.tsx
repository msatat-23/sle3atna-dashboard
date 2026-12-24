import { getRoleLabel, PageHeader } from '../../components/layout';
import type { ViewState } from '../../types/view';
import {
  ActionRow,
  DataTableSection,
  DateCell,
  LtrMonoText,
} from '../../components/shared';
import {
  Button,
  PlusIcon,
  StatusBadge,
  type TableColumn,
} from '../../components/ui';
import type { Admin } from '../../types/api';
import {
  ADMIN_EMPTY_COPY,
  getAdminAction,
  getAdminRoleBadgeStatus,
  type AdminActionType,
} from './adminRules';

export interface AdminsViewProps {
  viewState: ViewState;
  admins: readonly Admin[];
  page: number;
  limit: number;
  total: number;
  onPageChange: (page: number) => void;
  onAddAdmin: () => void;
  onAction: (admin: Admin, action: AdminActionType) => void;
  onRetry: () => void;
}

/**
 * Pure presentational Admins screen (SUPERADMIN only).
 * Reuses shared DataTableSection, cell helpers, StatusBadge, and Pagination.
 * No tabs, no search, no edit, no delete, no actions on SUPERADMIN rows.
 */
export function AdminsView({
  viewState,
  admins,
  page,
  limit,
  total,
  onPageChange,
  onAddAdmin,
  onAction,
  onRetry,
}: AdminsViewProps) {
  const columns: TableColumn<Admin>[] = [
    {
      key: 'name',
      header: 'الاسم',
      className: 'whitespace-nowrap',
      render: (row) => (
        <span className="type-body-sm text-ink-primary">{row.name}</span>
      ),
    },
    {
      key: 'email',
      header: 'البريد الإلكتروني',
      render: (row) => <LtrMonoText>{row.email}</LtrMonoText>,
    },
    {
      key: 'role',
      header: 'الدور',
      className: 'whitespace-nowrap',
      render: (row) => (
        <StatusBadge
          status={getAdminRoleBadgeStatus(row.role)}
          label={getRoleLabel(row.role)}
        />
      ),
    },
    {
      key: 'status',
      header: 'الحالة',
      className: 'whitespace-nowrap',
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'createdAt',
      header: 'تاريخ الإنشاء',
      className: 'whitespace-nowrap',
      render: (row) =>
        row.createdAt ? (
          <DateCell isoDate={row.createdAt} />
        ) : (
          <span className="type-body-sm text-ink-muted" aria-label="غير متوفر">
            —
          </span>
        ),
    },
    {
      key: 'actions',
      header: 'الإجراءات',
      className: 'whitespace-nowrap',
      render: (row) => {
        const actionSpec = getAdminAction(row);
        if (!actionSpec) {
          return (
            <span
              className="type-body-sm text-ink-muted inline-block"
              aria-label="لا توجد إجراءات متاحة"
            >
              —
            </span>
          );
        }

        return (
          <ActionRow
            subject={row.name}
            actions={[
              {
                key: actionSpec.action,
                label: actionSpec.label,
                variant: actionSpec.variant,
                onClick: () => onAction(row, actionSpec.action),
              },
            ]}
          />
        );
      },
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="المشرفون"
        description="إضافة حسابات المشرفين وإيقافها أو إعادة تفعيلها (متاح للمشرف الأعلى فقط)."
        action={
          <Button
            variant="primary"
            startIcon={<PlusIcon className="w-4 h-4" />}
            onClick={onAddAdmin}
          >
            إضافة مشرف
          </Button>
        }
      />

      <DataTableSection
        viewState={viewState}
        columns={columns}
        data={admins}
        rowKey={(row) => row.id}
        caption="قائمة المشرفين"
        skeletonRows={5}
        emptyState={{
          title: ADMIN_EMPTY_COPY.title,
          description: ADMIN_EMPTY_COPY.description,
          action: (
            <Button
              variant="primary"
              size="sm"
              startIcon={<PlusIcon className="w-4 h-4" />}
              onClick={onAddAdmin}
            >
              إضافة مشرف
            </Button>
          ),
        }}
        errorState={{
          title: 'تعذّر تحميل قائمة المشرفين',
          description: 'حدث خطأ أثناء تحميل السجلات. يرجى المحاولة مرة أخرى.',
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
