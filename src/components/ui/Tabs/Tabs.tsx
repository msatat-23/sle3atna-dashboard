import { type KeyboardEvent, useId, useRef } from 'react';
import { cn } from '../../../lib/cn';
import { getNextTabIndex } from './tabKeys';
import styles from './Tabs.module.css';

export interface TabItem {
  id: string;
  label: string;
  count?: number;
  disabled?: boolean;
}

export interface TabsProps {
  items: readonly TabItem[];
  value: string;
  onValueChange: (id: string) => void;
  ariaLabel: string;
  dir?: 'rtl' | 'ltr';
  className?: string;
}

export function Tabs({
  items,
  value,
  onValueChange,
  ariaLabel,
  dir = 'rtl',
  className,
}: TabsProps) {
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const enabledIndices = items
    .map((item, idx) => (item.disabled ? -1 : idx))
    .filter((idx) => idx !== -1);

  const handleKeyDown = (index: number, event: KeyboardEvent<HTMLButtonElement>) => {
    const enabledPos = enabledIndices.indexOf(index);
    if (enabledPos === -1) return;

    const nextEnabledPos = getNextTabIndex(enabledPos, enabledIndices.length, event.key, dir);
    if (nextEnabledPos === null) return;

    event.preventDefault();
    const nextIndex = enabledIndices[nextEnabledPos];
    const nextItem = items[nextIndex];
    if (!nextItem) return;

    onValueChange(nextItem.id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <div dir={dir} className={cn(styles.root, className)}>
      <div
        role="tablist"
        aria-label={ariaLabel}
        className={styles.list}
      >
        {items.map((item, index) => {
          const isSelected = item.id === value;
          const tabId = `${baseId}-tab-${item.id}`;

          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={tabId}
              type="button"
              role="tab"
              disabled={item.disabled}
              aria-selected={isSelected}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => onValueChange(item.id)}
              onKeyDown={(event) => handleKeyDown(index, event)}
              className={cn(
                styles.tab,
                'type-body-sm',
                isSelected ? styles.selected : styles.unselected,
              )}
            >
              <span>{item.label}</span>
              {typeof item.count === 'number' && (
                <span
                  className={cn(
                    'type-mono-data',
                    isSelected ? styles.selectedCount : styles.count,
                  )}
                >
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
