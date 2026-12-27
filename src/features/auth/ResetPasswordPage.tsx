import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm, useWatch } from 'react-hook-form';
import { useLocation, useNavigate } from 'react-router';
import { api, ApiError } from '../../api';
import { useToast } from '../../components/ui';
import type { ResetPasswordBody } from '../../types/api';
import { RESET_PASSWORD_INVALID_CODE_ERROR, type ResetPasswordViewState } from './model/authRules';
import { ResetPasswordView } from './components/ResetPasswordView';
import { resetPasswordSchema } from './model/schemas';
import { endSession } from './model/sessionCache';

const ERROR_STATES: Record<number, ResetPasswordViewState> = {
  400: 'invalid-code',
  429: 'rate-limited',
};

export function ResetPasswordPage() {
  const navigate = useNavigate();
  const toast = useToast();
  const client = useQueryClient();
  // The forgot-password screen passes the email along.
  const state = useLocation().state as { email?: string } | null;

  const form = useForm<ResetPasswordBody>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { email: state?.email ?? '', otp: '', newPassword: '' },
  });
  const values = useWatch({ control: form.control }) as ResetPasswordBody;
  const { errors, isSubmitted } = form.formState;

  const reset = useMutation({
    mutationFn: (body: ResetPasswordBody) => api.auth.resetPassword(body),
    meta: { public: true },
    onSuccess: async ({ message }) => {
      // The server ended every session of this account.
      await endSession(client);
      toast.push({ variant: 'success', title: message });
      navigate('/login', { replace: true });
    },
  });

  const status = reset.error instanceof ApiError ? reset.error.status : 0;
  const viewState: ResetPasswordViewState = reset.isPending
    ? 'submitting'
    : reset.isError
      ? (ERROR_STATES[status] ?? 'failed')
      : 'normal';

  return (
    <ResetPasswordView
      viewState={viewState}
      values={values}
      errors={{
        email: errors.email?.message,
        otp:
          errors.otp?.message ??
          (viewState === 'invalid-code' ? RESET_PASSWORD_INVALID_CODE_ERROR : undefined),
        newPassword: errors.newPassword?.message,
      }}
      onChange={(field, value) => {
        form.setValue(field, value, { shouldValidate: isSubmitted });
        if (reset.isError) reset.reset();
      }}
      onSubmit={() => void form.handleSubmit((body) => reset.mutate(body))()}
    />
  );
}
