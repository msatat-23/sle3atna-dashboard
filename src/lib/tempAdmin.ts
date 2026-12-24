import type { AuthAdmin } from '../types/api';

/**
 * Temporary hard-coded admin for layout and routing preview.
 * Will be replaced by real session auth (GET /admin/auth/me) in a later step.
 */
export const tempAdmin: AuthAdmin = {
  id: '3f2b8c1e-6a4d-4e2b-9a57-0c1d2e3f4a5b',
  name: 'سارة علي',
  email: 'sara@example.com',
  role: 'SUPERADMIN',
};