import { Link } from 'react-router';
import { Logo } from '../components/layout';
import { Card, ChevronLeftIcon, cn } from '../components/ui';

/**
 * Clean 404 screen with a concise message and link back to the Overview screen.
 */
export function NotFoundPage() {
  return (
    <main className="min-h-screen bg-canvas text-ink-primary flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6 text-center">
        <div className="flex justify-center">
          <Logo className="h-10" />
        </div>

        <Card padding="lg" className="space-y-4">
          <p className="type-kpi text-action-accent text-center">404</p>
          <div className="space-y-1.5">
            <h1 className="type-heading-lg text-ink-primary">الصفحة غير موجودة</h1>
            <p className="type-body-sm text-ink-secondary">
              الرابط الذي حاولت الوصول إليه غير متوفر أو تم نقله.
            </p>
          </div>
          <div className="pt-2 flex justify-center">
            <Link
              to="/"
              className={cn(
                'inline-flex items-center justify-center gap-2 min-h-10 px-5 rounded-lg type-body-sm',
                'bg-action-primary text-ink-inverse border border-transparent hover:bg-action-primary-hover active:bg-action-primary-pressed',
                'transition-[background-color,color,border-color,transform] duration-150 active:scale-[0.98]',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring',
              )}
            >
              <span>العودة إلى نظرة عامة</span>
              <ChevronLeftIcon className="w-4 h-4" />
            </Link>
          </div>
        </Card>
      </div>
    </main>
  );
}
