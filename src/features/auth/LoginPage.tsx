import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm, useWatch } from 'react-hook-form';
import { api, ApiError } from '../../api';
import type { LoginBody } from '../../types/api';
import type { LoginViewState } from './model/authRules';
import { LoginView } from './components/LoginView';
import { loginSchema } from './model/schemas';
import { startSession } from './model/sessionCache';

const ERROR_STATES: Record<number, LoginViewState> = {
  401: 'wrong-credentials',
  403: 'account-inactive',
  429: 'rate-limited',
};

export function LoginPage() {
  const client = useQueryClient();
  const form = useForm<LoginBody>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });
  const values = useWatch({ control: form.control }) as LoginBody;
  const { errors, isSubmitted } = form.formState;

  const login = useMutation({
    mutationFn: (body: LoginBody) => api.auth.login(body),
    meta: { public: true },
    // PublicOnly redirects as soon as the session exists.
    onSuccess: (admin) => startSession(client, admin),
  });

  const status = login.error instanceof ApiError ? login.error.status : 0;
  const viewState: LoginViewState = login.isPending
    ? 'submitting'
    : login.isError
      ? (ERROR_STATES[status] ?? 'failed')
      : 'normal';

  return (
    <LoginView
      viewState={viewState}
      values={values}
      errors={{ email: errors.email?.message, password: errors.password?.message }}
      onChange={(field, value) => {
        form.setValue(field, value, { shouldValidate: isSubmitted });
        if (login.isError) login.reset();
      }}
      onSubmit={() => void form.handleSubmit((body) => login.mutate(body))()}
    />
  );
}
