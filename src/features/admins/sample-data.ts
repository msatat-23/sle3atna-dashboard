import type { Admin, Paginated } from '../../types/api';

/**
 * Static design-preview sample data for the Admins screen.
 * Every field name matches the Sel3atna Admin API specification verbatim.
 */
export const SAMPLE_ADMINS: readonly Admin[] = [
  {
    id: '3f2b8c1e-6a4d-4e2b-9a57-0c1d2e3f4a5b',
    name: 'سارة علي',
    email: 'sara@example.com',
    role: 'SUPERADMIN',
    status: 'ACTIVE',
    createdAt: '2026-10-05T08:00:00.000Z',
  },
  {
    id: '4a1c9d2f-7b5e-4f3c-8b68-1d2e3f4a5b6c',
    name: 'طارق المنصور',
    email: 'tariq.mansour@sel3atna.example',
    role: 'ADMIN',
    status: 'ACTIVE',
    createdAt: '2026-12-21T11:30:00.000Z',
  },
  {
    id: '5b2d0e3a-8c6f-4a4d-9c79-2e3f4a5b6c7d',
    name: 'رنا الحسن',
    email: 'rana.hassan@sel3atna.example',
    role: 'ADMIN',
    status: 'ACTIVE',
    createdAt: '2026-12-18T14:15:00.000Z',
  },
  {
    id: '6c3e1f4b-9d7a-4b5e-8d8a-3f4a5b6c7d8e',
    name: 'ماجد خطيب',
    email: 'majed.khatib@sel3atna.example',
    role: 'ADMIN',
    status: 'SUSPENDED',
    createdAt: '2026-12-12T09:45:00.000Z',
  },
  {
    id: '7d4f2a5c-0e8b-4c6f-9e9b-4a5b6c7d8e9f',
    name: 'ديمة الصباغ',
    email: 'dima.sabbagh@sel3atna.example',
    role: 'ADMIN',
    status: 'ACTIVE',
    createdAt: '2026-12-08T16:20:00.000Z',
  },
  {
    id: '8e5a3b6d-1f9c-4d7a-8f0c-5b6c7d8e9f0a',
    name: 'خالد العبدالله',
    email: 'khaled@sel3atna.example',
    role: 'SUPERADMIN',
    status: 'ACTIVE',
    createdAt: '2026-10-01T07:30:00.000Z',
  },
  {
    id: '9f6b4c7e-2a0d-4e8b-9a1d-6c7d8e9f0a1b',
    name: 'هبة زيدان',
    email: 'hiba.zeidan@sel3atna.example',
    role: 'ADMIN',
    status: 'PENDING',
    createdAt: '2026-12-02T10:05:00.000Z',
  },
  {
    id: '0a7c5d8f-3b1e-4f9c-8b2e-7d8e9f0a1b2c',
    name: 'عمر الدباس',
    email: 'omar.dabbas@sel3atna.example',
    role: 'ADMIN',
    status: 'SUSPENDED',
    createdAt: '2026-11-26T13:40:00.000Z',
  },
  {
    id: '1b8d6e9a-4c2f-4a0d-9c3f-8e9f0a1b2c3d',
    name: 'ليلى ناصر',
    email: 'layla.nasser@sel3atna.example',
    role: 'ADMIN',
    status: 'ACTIVE',
    createdAt: '2026-11-19T09:10:00.000Z',
  },
];

export const ADMINS_PREVIEW_PAGE_SIZE = 5;

export const SAMPLE_ADMINS_PAGE_RESPONSE: Paginated<Admin> = {
  data: SAMPLE_ADMINS.slice(0, ADMINS_PREVIEW_PAGE_SIZE),
  total: SAMPLE_ADMINS.length,
  page: 1,
  limit: ADMINS_PREVIEW_PAGE_SIZE,
};
