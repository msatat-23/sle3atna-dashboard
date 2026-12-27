import type { ReactNode } from 'react';
import { Logo } from '../../../components/shared/Logo';
import { ErrorState, SkeletonLines } from '../../../components/ui';
import styles from './auth.module.css';

/** Full-page frame for the states shown before the dashboard can render. */
function SessionFrame({ children }: { children: ReactNode }) {
  return (
    <main className={styles.frame}>
      <div className={styles.frameColumn}>
        <div className={styles.logoRow}>
          <Logo className={styles.logo} />
        </div>
        {children}
      </div>
    </main>
  );
}

export function SessionLoading() {
  return (
    <SessionFrame>
      <SkeletonLines lines={3} />
    </SessionFrame>
  );
}

export interface SessionProblemProps {
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
  busy?: boolean;
}

export function SessionProblem(props: SessionProblemProps) {
  return (
    <SessionFrame>
      <ErrorState
        title={props.title}
        description={props.description}
        retryLabel={props.actionLabel}
        onRetry={props.onAction}
        retrying={props.busy}
      />
    </SessionFrame>
  );
}
