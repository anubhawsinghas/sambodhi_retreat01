'use client';

import styles from '@/styles/foundation.module.css';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className={styles.narrowContainer}>
      <p className={styles.eyebrow}>Something went wrong</p>
      <h1 className={styles.pageTitle}>We could not load this page</h1>
      <p className={styles.lead}>
        {error.message || 'An unexpected error occurred.'}
      </p>
      <div className={styles.actions}>
        <button type="button" onClick={reset} className={styles.btnPrimary}>
          Try again
        </button>
      </div>
    </main>
  );
}
