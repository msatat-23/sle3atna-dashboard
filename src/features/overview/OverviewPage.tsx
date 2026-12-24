import { useState } from 'react';
import { StatePreviewBar } from '../../components/preview/StatePreviewBar';
import type { ViewState } from '../../types/view';
import { useToast } from '../../components/ui';
import { OverviewView } from './OverviewView';
import {
  EMPTY_OVERVIEW_COUNTS,
  SAMPLE_OVERVIEW_COUNTS,
  ZERO_PENDING_OVERVIEW_COUNTS,
} from './sample-data';

/**
 * Design-preview container for the Overview screen.
 * Connects static sample counts and the temporary state switcher.
 */
export function OverviewPage() {
  const toast = useToast();
  const [viewState, setViewState] = useState<ViewState>('normal');
  const [showZeroPending, setShowZeroPending] = useState(false);

  const counts =
    viewState === 'empty'
      ? EMPTY_OVERVIEW_COUNTS
      : showZeroPending
        ? ZERO_PENDING_OVERVIEW_COUNTS
        : SAMPLE_OVERVIEW_COUNTS;

  const handleRetry = () => {
    toast.push({
      variant: 'info',
      title: 'إعادة المحاولة (معاينة فقط)',
      description: 'لا يوجد اتصال بخادم فعلي في وضع التصميم.',
    });
  };

  return (
    <div className="space-y-6">
      <StatePreviewBar
        viewState={viewState}
        onViewStateChange={setViewState}
        extraControls={[
          {
            id: 'zero-pending',
            label: showZeroPending
              ? 'الطلبات المعلّقة: 0 (مفعّل)'
              : 'معاينة: لا يوجد موردون معلّقون',
            active: showZeroPending,
            onClick: () => {
              setViewState('normal');
              setShowZeroPending((prev) => !prev);
            },
          },
        ]}
      />

      <OverviewView
        viewState={viewState}
        counts={counts}
        onRetry={handleRetry}
      />
    </div>
  );
}
