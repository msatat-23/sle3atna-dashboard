import type { ReactNode } from 'react';
import { ToastProvider } from '../components/ui';

export interface AppProvidersProps {
  children: ReactNode;
}

/**
 * Global application providers composed in one place.
 * Future providers (e.g., QueryClientProvider, AuthProvider) mount here.
 */
export function AppProviders({ children }: AppProvidersProps) {
  return <ToastProvider>{children}</ToastProvider>;
}
