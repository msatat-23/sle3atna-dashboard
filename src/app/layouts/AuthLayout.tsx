import { Outlet } from 'react-router';
import { Card } from '../../components/ui';
import { Logo } from '../../components/shared/Logo';
import { cn } from '../../lib/cn';
import styles from './AuthLayout.module.css';

export function AuthLayout() {
  return (
    <div className={styles.root}>
      <div className={styles.column}>
        <div className={styles.logoRow}>
          <Logo className={styles.logo} />
        </div>

        <Card>
          <Outlet />
        </Card>

        <p className={cn(styles.caption, 'type-label-sm')}>
          سلعتنا — لوحة تحكم الإدارة
        </p>
      </div>
    </div>
  );
}
