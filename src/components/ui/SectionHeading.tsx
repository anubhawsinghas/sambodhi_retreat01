import styles from './SectionHeading.module.css';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  lead?: string;
  as?: 'h1' | 'h2' | 'h3';
  align?: 'left' | 'center';
  inverse?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  as: Tag = 'h2',
  align = 'left',
  inverse = false,
}: SectionHeadingProps) {
  const wrapCls = [styles.wrapper, align === 'center' ? styles.centered : '']
    .filter(Boolean)
    .join(' ');
  const eyebrowCls = [styles.eyebrow, inverse ? styles.eyebrowInverse : '']
    .filter(Boolean)
    .join(' ');
  const leadCls = [styles.lead, inverse ? styles.leadInverse : '']
    .filter(Boolean)
    .join(' ');

  return (
    <div className={wrapCls}>
      {eyebrow && <p className={eyebrowCls}>{eyebrow}</p>}
      <Tag className={styles.heading}>{title}</Tag>
      {lead && <p className={leadCls}>{lead}</p>}
    </div>
  );
}
