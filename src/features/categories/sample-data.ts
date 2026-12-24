import type { CategoryNode } from '../../types/api';

/**
 * Static design-preview two-level category tree.
 * Every field name matches the Sel3atna Admin API specification verbatim.
 */
export const SAMPLE_CATEGORIES: readonly CategoryNode[] = [
  {
    id: '3f2b8c1e-6a4d-4e2b-9a57-0c1d2e3f4a5b',
    name: 'المشروبات',
    slug: 'beverages',
    parentId: null,
    isActive: true,
    createdAt: '2026-12-20T09:30:00.000Z',
    children: [
      {
        id: '8a1c5d2e-1b3f-4c6a-8e9d-2f4a6b8c0d1e',
        name: 'العصائر',
        slug: 'juices',
        parentId: '3f2b8c1e-6a4d-4e2b-9a57-0c1d2e3f4a5b',
        isActive: true,
        createdAt: '2026-12-20T09:45:00.000Z',
      },
      {
        id: '9b2d6e3f-2c4a-4d7b-9f0e-3a5b7c9d1e2f',
        name: 'المياه المعدنية',
        slug: 'mineral-water',
        parentId: '3f2b8c1e-6a4d-4e2b-9a57-0c1d2e3f4a5b',
        isActive: true,
        createdAt: '2026-12-20T10:00:00.000Z',
      },
      {
        id: '0c3e7f4a-3d5b-4e8c-a01f-4b6c8d0e2f3a',
        name: 'مشروبات الطاقة',
        slug: 'energy-drinks',
        parentId: '3f2b8c1e-6a4d-4e2b-9a57-0c1d2e3f4a5b',
        isActive: false,
        createdAt: '2026-12-18T14:20:00.000Z',
      },
    ],
  },
  {
    id: '1d4f8a5b-4e6c-4f9d-b12a-5c7d9e1f3a4b',
    name: 'المواد الغذائية الأساسية',
    slug: 'staple-foods',
    parentId: null,
    isActive: true,
    createdAt: '2026-12-17T08:15:00.000Z',
    children: [
      {
        id: '2e5a9b6c-5f7d-4a0e-c23b-6d8e0f2a4b5c',
        name: 'الأرز والحبوب',
        slug: 'rice-and-grains',
        parentId: '1d4f8a5b-4e6c-4f9d-b12a-5c7d9e1f3a4b',
        isActive: true,
        createdAt: '2026-12-17T08:30:00.000Z',
      },
      {
        id: '3f6b0c7d-6a8e-4b1f-d34c-7e9f1a3b5c6d',
        name: 'الزيوت والسمون',
        slug: 'oils-and-ghee',
        parentId: '1d4f8a5b-4e6c-4f9d-b12a-5c7d9e1f3a4b',
        isActive: true,
        createdAt: '2026-12-17T08:45:00.000Z',
      },
      {
        id: '4a7c1d8e-7b9f-4c2a-e45d-8f0a2b4c6d7e',
        name: 'المعلبات والبقوليات',
        slug: 'canned-and-legumes',
        parentId: '1d4f8a5b-4e6c-4f9d-b12a-5c7d9e1f3a4b',
        isActive: true,
        createdAt: '2026-12-17T09:00:00.000Z',
      },
    ],
  },
  {
    id: '5b8d2e9f-8c0a-4d3b-f56e-9a1b3c5d7e8f',
    name: 'الألبان والأجبان',
    slug: 'dairy-and-cheese',
    parentId: null,
    isActive: true,
    createdAt: '2026-12-14T11:10:00.000Z',
    children: [
      {
        id: '6c9e3f0a-9d1b-4e4c-a67f-0b2c4d6e8f9a',
        name: 'الحليب طويل الأمد',
        slug: 'uht-milk',
        parentId: '5b8d2e9f-8c0a-4d3b-f56e-9a1b3c5d7e8f',
        isActive: true,
        createdAt: '2026-12-14T11:25:00.000Z',
      },
      {
        id: '7d0f4a1b-0e2c-4f5d-b78a-1c3d5e7f9a0b',
        name: 'الأجبان البيضاء',
        slug: 'white-cheese',
        parentId: '5b8d2e9f-8c0a-4d3b-f56e-9a1b3c5d7e8f',
        isActive: true,
        createdAt: '2026-12-14T11:40:00.000Z',
      },
    ],
  },
  {
    id: '8e1a5b2c-1f3d-4a6e-c89b-2d4e6f8a0b1c',
    name: 'المنظفات والعناية المنزلية',
    slug: 'cleaning-supplies',
    parentId: null,
    isActive: false,
    createdAt: '2026-12-10T13:05:00.000Z',
    children: [
      {
        id: '9f2b6c3d-2a4e-4b7f-d90c-3e5f7a9b1c2d',
        name: 'مساحيق الغسيل',
        slug: 'laundry-detergents',
        parentId: '8e1a5b2c-1f3d-4a6e-c89b-2d4e6f8a0b1c',
        isActive: false,
        createdAt: '2026-12-10T13:20:00.000Z',
      },
    ],
  },
  {
    id: 'a03c7d4e-3b5f-4c8a-e01d-4f6a8b0c2d3e',
    name: 'القرطاسية والمستلزمات',
    slug: 'stationery',
    parentId: null,
    isActive: true,
    createdAt: '2026-12-08T09:50:00.000Z',
    children: [],
  },
];
