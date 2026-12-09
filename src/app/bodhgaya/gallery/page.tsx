import Link from 'next/link';
import { LegacyGalleryClient } from '@/components/legacy-home/LegacyGalleryClient';
import { LegacyBtnArrow } from '@/components/legacy-home/LegacyIcons';
import { LegacyPageShell } from '@/components/legacy-home/LegacyPageShell';
import styles from '@/components/legacy-home/LegacyPropertyHome.module.css';
import inner from '@/components/legacy-home/LegacyInnerPages.module.css';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Photo Gallery — Sambodhi Retreat Bodhgaya',
  description:
    'Twenty-seven frames of Sambodhi Retreat Bodhgaya: cottages, restaurant, reception, and the grounds around Hathiyar.',
  canonicalPath: '/bodhgaya/gallery',
  ogImage: '/images/bodhgaya/gallery/gallery-banner.webp',
});

const CURVE_TOP_PATH = 'M0,150 H1440 V28 C1230,22 1040,16 760,40 C480,64 300,150 0,150 Z';

export default function BodhgayaGalleryPage() {
  return (
    <LegacyPageShell
      breadcrumbLabel="gallery"
      titleLine1="Take a"
      titleLine2="Look Around"
      heroTagline="cottages, restaurant, reception and the grounds"
      heroImage="/images/bodhgaya/gallery/gallery-banner.webp"
      heroImageAlt="Photo gallery of Sambodhi Retreat Bodhgaya"
      ctaBandTitle1="Your"
      ctaBandTitle2="Escape"
      ctaBandBgImage="/images/legacy/gallary/0G6A0740.webp"
      showLocalePlace
    >
      <section className={`${styles.section} ${styles.onWhite} ${styles.sectionHasCurveNext}`}>
        <span className={`${styles.wm} ${styles.wmSprig} ${styles.wmTr}`} aria-hidden="true" />
        <span className={`${styles.wm} ${styles.wmBl}`} aria-hidden="true" />
        <div className={styles.wrap}>
          <div className={`${styles.shead} ${inner.sheadCenter}`}>
            <p className={`${styles.label} ${styles.labelCenter}`}>gallery</p>
            <h2 className={`${styles.dhead} ${styles.dheadCenter}`}>
              <b>Twenty-seven</b>
              <b>
                <em>frames</em>
              </b>
            </h2>
            <p className={`${styles.lede} ${styles.sheadLede}`}>
              Cottages, restaurant, reception and the natural attractions next door. Select any
              image to open it full size.
            </p>
          </div>

          <LegacyGalleryClient />
        </div>
      </section>

      <section className={`${styles.section} ${styles.onGreen} ${inner.sectionTight}`}>
        <span className={`${styles.wm} ${styles.wmLeafbig} ${styles.wmR}`} aria-hidden="true" />
        <div className={`${styles.curve} ${styles.curveTop}`} aria-hidden="true">
          <svg
            viewBox="0 0 1440 150"
            preserveAspectRatio="none"
            className={`${styles.curveSvg} ${styles.curveGreen}`}
          >
            <path d={CURVE_TOP_PATH} />
          </svg>
        </div>
        <div className={`${styles.wrap} ${inner.center}`}>
          <h2 className={`${styles.dhead} ${styles.dheadCenter}`}>
            <b>Seen enough to</b>
            <b>
              <em>want a room?</em>
            </b>
          </h2>
          <div className={`${inner.btnRow} ${inner.btnRowCenter}`}>
            <Link
              className={`${styles.btn} ${inner.btnOnDark}`}
              href="/bodhgaya/accommodations"
            >
              <span>browse accommodation</span>
              <LegacyBtnArrow className={styles.btnArrow} />
            </Link>
            <Link className={`${styles.btn} ${styles.btnGold}`} href="/bodhgaya/booking">
              book now
            </Link>
          </div>
        </div>
      </section>
    </LegacyPageShell>
  );
}
