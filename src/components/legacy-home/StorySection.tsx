import Image from 'next/image';
import Link from 'next/link';
import type { LegacyPropertyHomeConfig } from '@/data/properties/legacy-home';
import { LegacyBtnArrow } from './LegacyIcons';
import styles from './StorySection.module.css';

export interface StorySectionProps {
  storyRow1: LegacyPropertyHomeConfig['storyRow1'];
  storyRow2: LegacyPropertyHomeConfig['storyRow2'];
  propertyTitle: string;
}

export function StorySection({
  storyRow1,
  storyRow2,
  propertyTitle,
}: StorySectionProps) {
  return (
    <section
      id="our-story"
      className={styles.section}
      aria-labelledby="our-story-heading"
    >
      <div className={styles.container}>
        <div className={styles.eyebrowBar}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span>Our Story</span>
          </p>
          <span className={styles.eyebrowRule} aria-hidden="true" />
          <p className={styles.propertyStamp}>{propertyTitle}</p>
        </div>

        {/* Row 1: Host & Retreat Story (Copy Left, Arch Media Right) */}
        <div className={styles.row}>
          <div className={styles.copyCol}>
            <span className={styles.watermark} aria-hidden="true">
              {storyRow1.outlineWord}
            </span>

            <h2 id="our-story-heading" className={styles.heading}>
              <span className={styles.headingLead}>{storyRow1.headingLead}</span>
              <em className={styles.headingEm}>{storyRow1.headingEm}</em>
            </h2>

            <p className={styles.lede}>{storyRow1.lede}</p>

            <div className={styles.bodyGroup}>
              {storyRow1.paragraphs.map((paragraph, idx) => (
                <p key={idx} className={styles.body}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className={styles.mediaCol}>
            <div className={styles.archFrame}>
              <div className={styles.archBackdrop} aria-hidden="true" />
              <figure className={styles.archMedia}>
                <Image
                  src={storyRow1.image}
                  alt={storyRow1.imageAlt}
                  fill
                  sizes="(max-width: 900px) 100vw, 44vw"
                  className={styles.archImage}
                />
              </figure>
            </div>
          </div>
        </div>

        <div className={styles.rowDivider} aria-hidden="true" />

        {/* Row 2: Dual-Location / Sanctuary Pace (Arch Media Left, Copy + Split CTA Right) */}
        <div className={`${styles.row} ${styles.rowReversed}`}>
          <div className={styles.mediaCol}>
            <div className={`${styles.archFrame} ${styles.archFrameAlt}`}>
              <div className={styles.archBackdropAlt} aria-hidden="true" />
              <figure className={styles.archMedia}>
                <Image
                  src={storyRow2.image}
                  alt={storyRow2.imageAlt}
                  fill
                  sizes="(max-width: 900px) 100vw, 44vw"
                  className={styles.archImage}
                />
              </figure>
            </div>
          </div>

          <div className={styles.copyCol}>
            <span className={styles.watermark} aria-hidden="true">
              {storyRow2.outlineWord}
            </span>

            <p className={`${styles.eyebrow} ${styles.rowEyebrow}`}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              <span>{storyRow2.outlineWord}</span>
            </p>

            <h2 className={styles.heading}>
              <span className={styles.headingLead}>{storyRow2.headingLead}</span>
              <em className={styles.headingEm}>{storyRow2.headingEm}</em>
            </h2>

            <p className={styles.lede}>{storyRow2.lede}</p>
            <p className={styles.body}>{storyRow2.body}</p>

            <div className={styles.ctaWrap}>
              <Link href={storyRow2.ctaHref} className={styles.splitCta}>
                <span className={styles.splitCtaLabel}>{storyRow2.ctaLabel}</span>
                <span className={styles.splitCtaIcon} aria-hidden="true">
                  <LegacyBtnArrow className={styles.splitCtaArrow} />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
