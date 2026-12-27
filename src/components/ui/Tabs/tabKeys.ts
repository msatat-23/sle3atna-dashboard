/**
 * Computes the next active tab index for keyboard navigation.
 * Reverses ArrowLeft / ArrowRight correctly in RTL mode.
 */
export function getNextTabIndex(
  currentIndex: number,
  total: number,
  key: string,
  dir: 'rtl' | 'ltr' = 'rtl',
): number | null {
  if (total <= 0) return null;

  if (key === 'Home') return 0;
  if (key === 'End') return total - 1;

  const isNextKey = dir === 'rtl' ? key === 'ArrowLeft' : key === 'ArrowRight';
  const isPrevKey = dir === 'rtl' ? key === 'ArrowRight' : key === 'ArrowLeft';

  if (isNextKey) return (currentIndex + 1) % total;
  if (isPrevKey) return (currentIndex - 1 + total) % total;

  return null;
}
