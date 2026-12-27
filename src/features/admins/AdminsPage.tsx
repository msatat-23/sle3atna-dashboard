import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm, useWatch } from 'react-hook-form';
import { getLastPage, getListError, getListViewState } from '../../lib/listState';
import type { Admin, CreateAdminBody } from '../../types/api';
import { AdminConfirmDialog } from './components/AdminConfirmDialog';
import { AdminCreateDialog } from './components/AdminCreateDialog';
import { ADMIN_EMAIL_EXISTS_ERROR, createAdminSchema, type AdminActionType } from './model/adminRules';
import { AdminsView } from './components/AdminsView';
import { useAdminAction, useAdminList, useCreateAdmin, type AdminActionTarget } from './hooks/useAdmins';
import styles from './AdminsPage.module.css';

const PAGE_SIZE = 20;
const EMPTY_FORM: CreateAdminBody = { name: '', email: '', password: '' };

export function AdminsPage() {
  const [page, setPage] = useState(1);
  const list = useAdminList({ page, limit: PAGE_SIZE });
  if (list.data && page > getLastPage(list.data.total, PAGE_SIZE)) {
    setPage(getLastPage(list.data.total, PAGE_SIZE));
  }

  const [createOpen, setCreateOpen] = useState(false);
  const [dialogTarget, setDialogTarget] = useState<AdminActionTarget | null>(null);

  const form = useForm<CreateAdminBody>({
    resolver: zodResolver(createAdminSchema),
    defaultValues: EMPTY_FORM,
  });
  const values = useWatch({ control: form.control }) as CreateAdminBody;
  const { errors, isSubmitted } = form.formState;

  const create = useCreateAdmin({
    onCreated: () => {
      setCreateOpen(false);
      // Do not keep the password in memory after the account exists.
      form.reset(EMPTY_FORM);
      // Newest first, so the new account is on the first page.
      setPage(1);
    },
    onEmailTaken: () => form.setError('email', { message: ADMIN_EMAIL_EXISTS_ERROR }),
  });
  const adminAction = useAdminAction(() => setDialogTarget(null));

  const openCreate = () => {
    form.reset(EMPTY_FORM);
    setCreateOpen(true);
  };

  return (
    <div className={styles.page}>
      <AdminsView
        viewState={getListViewState(list.data, list.error)}
        admins={list.data?.data ?? []}
        page={page}
        limit={PAGE_SIZE}
        total={list.data?.total ?? 0}
        error={getListError(list.error, 'تعذّر تحميل قائمة المشرفين')}
        onPageChange={setPage}
        onAddAdmin={openCreate}
        onAction={(admin: Admin, action: AdminActionType) => setDialogTarget({ admin, action })}
        onRetry={() => void list.refetch()}
      />

      <AdminCreateDialog
        open={createOpen}
        values={values}
        errors={{
          name: errors.name?.message,
          email: errors.email?.message,
          password: errors.password?.message,
        }}
        loading={create.isPending}
        onChange={(field, value) => form.setValue(field, value, { shouldValidate: isSubmitted })}
        onClose={() => {
          setCreateOpen(false);
          form.reset(EMPTY_FORM);
        }}
        onSubmit={() => void form.handleSubmit((body) => create.mutate(body))()}
      />

      <AdminConfirmDialog
        open={dialogTarget !== null}
        admin={dialogTarget?.admin ?? null}
        action={dialogTarget?.action ?? null}
        loading={adminAction.isPending}
        onClose={() => setDialogTarget(null)}
        onConfirm={() => {
          if (dialogTarget) adminAction.mutate(dialogTarget);
        }}
      />
    </div>
  );
}
