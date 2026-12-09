import styles from './PlaceholderNotice.module.css';

interface PlaceholderNoticeProps {
  title: string;
  description: string;
}

export function PlaceholderNotice({ title, description }: PlaceholderNoticeProps) {
  return (
    <aside aria-label={title} className={styles.notice}>
      <p className={styles.eyebrow}>Pending Verification</p>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.description}>{description}</p>
    </aside>
  );
}
