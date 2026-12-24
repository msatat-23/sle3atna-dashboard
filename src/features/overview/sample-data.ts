import type { OverviewCounts } from './overviewRules';

/**
 * Static design-preview sample counts for the Overview screen.
 * Per the Sel3atna Admin API specification, overview exposes only these four totals.
 */
export const SAMPLE_OVERVIEW_COUNTS: OverviewCounts = {
  pendingSuppliers: 6,
  activeSuppliers: 4,
  activeShops: 9,
  suspendedShops: 5,
};

export const ZERO_PENDING_OVERVIEW_COUNTS: OverviewCounts = {
  ...SAMPLE_OVERVIEW_COUNTS,
  pendingSuppliers: 0,
};

export const EMPTY_OVERVIEW_COUNTS: OverviewCounts = {
  pendingSuppliers: 0,
  activeSuppliers: 0,
  activeShops: 0,
  suspendedShops: 0,
};
