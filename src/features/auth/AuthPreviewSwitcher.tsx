import { Button } from '../../components/ui';

export interface AuthStateOption<T extends string> {
  readonly id: T;
  readonly label: string;
}

export interface AuthPreviewSwitcherProps<T extends string> {
  options: readonly AuthStateOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel?: string;
}

/**
 * Compact temporary state switcher for design-previewing auth screen states
 * without modifying the approved AuthLayout wrapper.
 */
export function AuthPreviewSwitcher<T extends string>({
  options,
  value,
  onChange,
  ariaLabel = 'معاينة حالات الشاشة (مؤقت)',
}: AuthPreviewSwitcherProps<T>) {
  return (
    <div
      role="region"
      aria-label={ariaLabel}
      className="pt-4 mt-5 border-t border-border-default space-y-2.5"
    >
      <p className="type-label-sm text-ink-muted">{ariaLabel}</p>
      <div className="flex flex-wrap gap-1.5">
        {options.map((option) => {
          const active = option.id === value;
          return (
            <Button
              key={option.id}
              variant={active ? 'accent' : 'secondary'}
              size="sm"
              aria-pressed={active}
              onClick={() => onChange(option.id)}
            >
              {option.label}
            </Button>
          );
        })}
      </div>
    </div>
  );
}
