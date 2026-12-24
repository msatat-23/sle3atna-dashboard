import { type KeyboardEvent, type ReactNode, useId, useRef } from 'react';
import { cn, getNextTabIndex } from './utils';

export interface TabItem {
  id: string;
  label: string;
  count?: number;
  disabled?: boolean;
  content?: ReactNode;
}

export interface TabsProps {
  items: readonly TabItem[];
  value: string;
  onValueChange: (id: string) => void;
  ariaLabel: string;
  dir?: 'rtl' | 'ltr';
  variant?: 'underline' | 'segmented';
  className?: string;
}

export function Tabs({
  items,
  value,
  onValueChange,
  ariaLabel,
  dir = 'rtl',
  variant = 'underline',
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

  const activeItem = items.find((item) => item.id === value) ?? items[0];
  const hasPanels = items.some((item) => item.content !== undefined);

  return (
    <div dir={dir} className={cn('w-full', className)}>
      <div
        role="tablist"
        aria-label={ariaLabel}
        className={cn(
          'flex items-center overflow-x-auto',
          variant === 'underline'
            ? 'gap-1 border-b border-border-default'
            : 'gap-1 p-1 bg-surface-subtle rounded-lg w-fit max-w-full',
        )}
      >
        {items.map((item, index) => {
          const isSelected = item.id === value;
          const tabId = `${baseId}-tab-${item.id}`;
          const panelId = `${baseId}-panel-${item.id}`;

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
              aria-controls={hasPanels ? panelId : undefined}
              tabIndex={isSelected ? 0 : -1}
              onClick={() => onValueChange(item.id)}
              onKeyDown={(event) => handleKeyDown(index, event)}
              className={cn(
                'inline-flex items-center gap-1.5 sm:gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-150',
                'focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-focus-ring',
                'disabled:opacity-50 disabled:cursor-not-allowed',
                variant === 'underline'
                  ? cn(
                      'px-2.5 sm:px-4 py-2.5 type-body-sm border-b-2 -mb-px',
                      isSelected
                        ? 'border-action-accent text-ink-primary'
                        : 'border-transparent text-ink-secondary hover:text-ink-primary hover:border-border-strong',
                    )
                  : cn(
                      'px-3.5 py-1.5 type-label-sm rounded-md border',
                      isSelected
                        ? 'bg-surface text-ink-primary border-border-default'
                        : 'bg-transparent text-ink-secondary border-transparent hover:text-ink-primary',
                    ),
              )}
            >
              <span>{item.label}</span>
              {typeof item.count === 'number' && (
                <span
                  className={cn(
                    'type-mono-data',
                    isSelected ? 'text-action-accent' : 'text-ink-muted',
                  )}
                >
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {hasPanels && activeItem && (
        <div
          id={`${baseId}-panel-${activeItem.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${activeItem.id}`}
          tabIndex={0}
          className="pt-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring rounded-md"
        >
          {activeItem.content}
        </div>
      )}
    </div>
  );
}
