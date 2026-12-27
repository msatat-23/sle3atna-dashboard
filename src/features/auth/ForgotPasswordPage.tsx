import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useForm, useWatch } from 'react-hook-form';
import { api, ApiError } from '../../api';
import type { ForgotPasswordBody } from '../../types/api';
import type { ForgotPasswordViewState } from './model/authRules';
import { ForgotPasswordView } from './components/ForgotPasswordView';
import { forgotPasswordSchema } from './model/schemas';

export function ForgotPasswordPage() {
  const form = useForm<ForgotPasswordBody>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: '' },
  });
  const email = useWatch({ control: form.control, name: 'email' });
  const { errors, isSubmitted } = form.formState;

  const request = useMutation({
    mutationFn: (body: ForgotPasswordBody) => api.auth.forgotPassword(body),
    meta: { public: true },
  });

  const viewState: ForgotPasswordViewState = request.isPending
    ? 'submitting'
    : request.isSuccess
      ? 'success'
      : request.error instanceof ApiError && request.error.status === 429
        ? 'rate-limited'
        : request.isError
          ? 'failed'
          : 'normal';

  return (
    <ForgotPasswordView
      viewState={viewState}
      email={email}
      emailError={errors.email?.message}
      onEmailChange={(value) => {
        form.setValue('email', value, { shouldValidate: isSubmitted });
        if (request.isError) request.reset();
      }}
      onSubmit={() => void form.handleSubmit((body) => request.mutate(body))()}
    />
  );
}
