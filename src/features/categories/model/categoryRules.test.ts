import test from 'node:test';
import assert from 'node:assert/strict';
import type { CategoryNode } from '../../../types/api';
import {
  categorySchema,
  countCategoryTree,
  getAllRootIds,
  getCategoryStatusMeta,
  getCategoryToggleLabel,
  isRootCategory,
  toggleExpandedId,
} from './categoryRules';

const fixtureTree: readonly CategoryNode[] = [
  {
    id: 'r1',
    name: 'المشروبات',
    slug: 'beverages',
    parentId: null,
    isActive: true,
    createdAt: '2026-12-20T09:30:00.000Z',
    children: [
      {
        id: 'c1',
        name: 'العصائر',
        slug: 'juices',
        parentId: 'r1',
        isActive: true,
        createdAt: '2026-12-20T10:00:00.000Z',
      },
      {
        id: 'c2',
        name: 'المياه',
        slug: 'water',
        parentId: 'r1',
        isActive: false,
        createdAt: '2026-12-20T10:05:00.000Z',
      },
    ],
  },
  {
    id: 'r2',
    name: 'المخبوزات',
    slug: 'bakery',
    parentId: null,
    isActive: false,
    createdAt: '2026-12-19T09:00:00.000Z',
    children: [],
  },
];

test('getAllRootIds returns only root category ids', () => {
  assert.deepEqual(getAllRootIds(fixtureTree), ['r1', 'r2']);
});

test('countCategoryTree tallies roots, subs, active, and inactive nodes', () => {
  assert.deepEqual(countCategoryTree(fixtureTree), {
    roots: 2,
    subs: 2,
    active: 2,
    inactive: 2,
  });
});

test('toggleExpandedId adds missing id and removes existing id', () => {
  assert.deepEqual(toggleExpandedId(['r1'], 'r2'), ['r1', 'r2']);
  assert.deepEqual(toggleExpandedId(['r1', 'r2'], 'r1'), ['r2']);
});

test('status meta and toggle labels match active/inactive state', () => {
  assert.deepEqual(getCategoryStatusMeta(true), {
    status: 'ACTIVE',
    label: 'مفعّل',
  });
  assert.deepEqual(getCategoryStatusMeta(false), {
    status: 'INACTIVE',
    label: 'غير مفعّل',
  });
  assert.equal(getCategoryToggleLabel(true), 'تعطيل');
  assert.equal(getCategoryToggleLabel(false), 'تفعيل');
});

test('isRootCategory distinguishes root nodes from sub-categories', () => {
  assert.equal(isRootCategory({ parentId: null }), true);
  assert.equal(isRootCategory({ parentId: 'r1' }), false);
});

test('category name is trimmed and limited to 1-100 characters', () => {
  assert.equal(categorySchema.parse({ name: ' مياه ' }).name, 'مياه');
  assert.ok(!categorySchema.safeParse({ name: '   ' }).success);
  assert.ok(!categorySchema.safeParse({ name: 'x'.repeat(101) }).success);
});
