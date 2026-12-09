import Link from 'next/link';
import styles from '@/styles/foundation.module.css';

export default function NotFound() {
  return (
    <main className={styles.narrowContainer}>
      <p className={styles.eyebrow}>404 — Page Not Found</p>
      <h1 className={styles.pageTitle}>This path leads beyond the grounds</h1>
      <p className={styles.lead}>
        The page you requested could not be found. Choose a destination below to continue.
      </p>
      <div className={styles.actions}>
        <Link href="/" className={styles.btnPrimary}>
          Destination Home
        </Link>
        <Link href="/bodhgaya" className={styles.btnSecondary}>
          Bodhgaya
        </Link>
        <Link href="/dhanbad" className={styles.btnSecondary}>
          Dhanbad
        </Link>
      </div>
    </main>
  );
}
