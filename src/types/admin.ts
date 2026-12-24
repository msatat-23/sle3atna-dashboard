export type AdminRole = 'ADMIN' | 'SUPERADMIN';

export interface CurrentAdmin {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly role: AdminRole;
}
