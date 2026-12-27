import { getRoleLabel } from '../../../lib/roles';
import { PageHeader } from '../../../components/shared/PageHeader';
import type { ViewState } from '../../../types/view';
import {
  ActionRow,
  DataTableSection,
  DateCell,
  LtrMonoText,
} from '../../../components/shared';
import {
  Button,
  PlusIcon,
  StatusBadge,
  type TableColumn,
} from '../../../components/ui';
import type { Admin } from '../../../types/api';
import {
  ADMIN_EMPTY_COPY,
  getAdminAction,
  getAdminRoleBadgeStatus,
  type AdminActionType,
} from '../model/adminRules';
import { cn } from '../../../lib/cn';
import styles from './AdminsView.module.css';

export interface AdminsViewProps {
  viewState: ViewState;
  admins: readonly Admin[];
  page: number;
  limit: number;
  total: number;
  error: { title: string; description: string };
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
  error,
  onPageChange,
  onAddAdmin,
  onAction,
  onRetry,
}: AdminsViewProps) {
  const columns: TableColumn<Admin>[] = [
    {
      key: 'name',
      header: 'الاسم',
      className: styles.nowrap,
      render: (row) => (
        <span className={cn(styles.name, 'type-body-sm')}>{row.name}</span>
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
      className: styles.nowrap,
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
      className: styles.nowrap,
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: 'createdAt',
      header: 'تاريخ الإنشاء',
      className: styles.nowrap,
      render: (row) =>
        row.createdAt ? (
          <DateCell isoDate={row.createdAt} />
        ) : (
          <span className={cn(styles.muted, 'type-body-sm')} aria-label="غير متوفر">
            —
          </span>
        ),
    },
    {
      key: 'actions',
      header: 'الإجراءات',
      className: styles.nowrap,
      render: (row) => {
        const actionSpec = getAdminAction(row);
        if (!actionSpec) {
          return (
            <span
              className={cn(styles.muted, styles.noAction, 'type-body-sm')}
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
    <div className={styles.page}>
      <PageHeader
        title="المشرفون"
        description="إضافة حسابات المشرفين وإيقافها أو إعادة تفعيلها (متاح للمشرف الأعلى فقط)."
        action={
          <Button
            variant="primary"
            startIcon={<PlusIcon className={styles.icon} />}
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
              startIcon={<PlusIcon className={styles.icon} />}
              onClick={onAddAdmin}
            >
              إضافة مشرف
            </Button>
          ),
        }}
        errorState={{
          ...error,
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
