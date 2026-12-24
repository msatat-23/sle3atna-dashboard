import { Outlet } from 'react-router';
import { Card } from '../ui';
import { Logo } from './Logo';

export function AuthLayout() {
  return (
    <div className="min-h-screen bg-canvas text-ink-primary flex flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-md space-y-6">
        <div className="flex justify-center">
          <Logo className="h-10" />
        </div>

        <Card padding="lg">
          <Outlet />
        </Card>

        <p className="type-label-sm text-ink-muted text-center">
          سلعتنا — لوحة تحكم الإدارة
        </p>
      </div>
    </div>
  );
}
