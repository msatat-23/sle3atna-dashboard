import type { ViewState } from '../../types/view';
import { Button, Tabs, type TabItem } from '../ui';

export interface PreviewQuickAction {
  id: string;
  label: string;
  onClick: () => void;
  active?: boolean;
}

export interface StatePreviewBarProps {
  viewState: ViewState;
  onViewStateChange: (state: ViewState) => void;
  label?: string;
  dialogActions?: readonly PreviewQuickAction[];
  toastActions?: readonly PreviewQuickAction[];
  extraControls?: readonly PreviewQuickAction[];
}

const VIEW_STATE_TABS: readonly TabItem[] = [
  { id: 'normal', label: 'عادي' },
  { id: 'loading', label: 'تحميل' },
  { id: 'empty', label: 'فارغ' },
  { id: 'error', label: 'خطأ' },
];

/**
 * Temporary design-only toolbar for switching screen states, dialogs, and toasts.
 * Keep outside presentational screen components so it can be removed cleanly later.
 */
export function StatePreviewBar({
  viewState,
  onViewStateChange,
  label = 'معاينة الحالات (مؤقت)',
  dialogActions,
  toastActions,
  extraControls,
}: StatePreviewBarProps) {
  return (
    <div
      role="region"
      aria-label={label}
      className="bg-surface-subtle border border-border-default rounded-lg px-4 py-3 flex flex-col gap-3"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <span className="type-label-sm text-ink-muted whitespace-nowrap shrink-0">
          {label}
        </span>

        <div className="w-fit max-w-full">
          <Tabs
            ariaLabel="تبديل حالة الشاشة"
            variant="segmented"
            items={VIEW_STATE_TABS}
            value={viewState}
            onValueChange={(id) => onViewStateChange(id as ViewState)}
          />
        </div>
      </div>

      {(dialogActions?.length || toastActions?.length || extraControls?.length) ? (
        <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-4 gap-y-2.5 pt-2.5 border-t border-border-default">
          {(dialogActions?.length || extraControls?.length) ? (
            <div className="flex flex-wrap items-center gap-2">
              {dialogActions?.map((item) => (
                <Button
                  key={item.id}
                  variant={item.active ? 'primary' : 'secondary'}
                  size="sm"
                  onClick={item.onClick}
                >
                  {item.label}
                </Button>
              ))}

              {extraControls?.map((item) => (
                <Button
                  key={item.id}
                  variant={item.active ? 'accent' : 'ghost'}
                  size="sm"
                  aria-pressed={item.active}
                  onClick={item.onClick}
                >
                  {item.label}
                </Button>
              ))}
            </div>
          ) : null}

          {toastActions && toastActions.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 sm:border-s sm:border-border-strong sm:ps-4">
              <span className="type-label-sm text-ink-muted me-1">إشعارات:</span>
              {toastActions.map((item) => (
                <Button
                  key={item.id}
                  variant="ghost"
                  size="sm"
                  onClick={item.onClick}
                >
                  {item.label}
                </Button>
              ))}
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
