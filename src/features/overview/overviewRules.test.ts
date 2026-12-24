import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildOverviewCards,
  formatPendingSuppliersMessage,
  hasPendingSuppliers,
} from './overviewRules';

test('buildOverviewCards returns exactly four linked cards in spec order', () => {
  const cards = buildOverviewCards({
    pendingSuppliers: 6,
    activeSuppliers: 4,
    activeShops: 9,
    suspendedShops: 5,
  });

  assert.equal(cards.length, 4);
  assert.deepEqual(
    cards.map((card) => ({ id: card.id, value: card.value, to: card.to, tone: card.tone })),
    [
      {
        id: 'pendingSuppliers',
        value: 6,
        to: '/suppliers?status=PENDING',
        tone: 'warning',
      },
      {
        id: 'activeSuppliers',
        value: 4,
        to: '/suppliers?status=ACTIVE',
        tone: 'success',
      },
      {
        id: 'activeShops',
        value: 9,
        to: '/shops?status=ACTIVE',
        tone: 'accent',
      },
      {
        id: 'suspendedShops',
        value: 5,
        to: '/shops?status=SUSPENDED',
        tone: 'danger',
      },
    ],
  );
});

test('buildOverviewCards softens warning and danger tones when counts are zero', () => {
  const cards = buildOverviewCards({
    pendingSuppliers: 0,
    activeSuppliers: 0,
    activeShops: 0,
    suspendedShops: 0,
  });

  assert.equal(cards[0].tone, 'default');
  assert.equal(cards[3].tone, 'default');
  assert.equal(hasPendingSuppliers({ pendingSuppliers: 0, activeSuppliers: 0, activeShops: 0, suspendedShops: 0 }), false);
});

test('formatPendingSuppliersMessage handles zero, singular, dual, small plural, and large counts', () => {
  assert.match(formatPendingSuppliersMessage(0), /تمت مراجعة جميع طلبات الموردين/);
  assert.match(formatPendingSuppliersMessage(1), /طلب مورد واحد/);
  assert.match(formatPendingSuppliersMessage(2), /طلبا موردين/);
  assert.match(formatPendingSuppliersMessage(6), /6 طلبات موردين/);
  assert.match(formatPendingSuppliersMessage(15), /15 طلب مورد/);
});
