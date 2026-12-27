import { Link } from 'react-router';
import { Logo } from '../components/shared/Logo';
import { Card, ChevronLeftIcon } from '../components/ui';
import { cn } from '../lib/cn';
import styles from './NotFoundPage.module.css';

/**
 * Clean 404 screen with a concise message and link back to the Overview screen.
 */
export function NotFoundPage() {
  return (
    <main className={styles.root}>
      <div className={styles.column}>
        <div className={styles.logoRow}>
          <Logo className={styles.logo} />
        </div>

        <Card>
          <p className={cn(styles.code, 'type-kpi')}>404</p>
          <div className={styles.message}>
            <h1 className={cn(styles.title, 'type-heading-lg')}>الصفحة غير موجودة</h1>
            <p className={cn(styles.text, 'type-body-sm')}>
              الرابط الذي حاولت الوصول إليه غير متوفر أو تم نقله.
            </p>
          </div>
          <div className={styles.actions}>
            <Link
              to="/"
              className={cn(styles.homeLink, 'type-body-sm')}
            >
              <span>العودة إلى نظرة عامة</span>
              <ChevronLeftIcon className={styles.linkIcon} />
            </Link>
          </div>
        </Card>
      </div>
    </main>
  );
}
