import Link from 'next/link';
import styles from '@/components/legacy-home/DiningPages.module.css';
import { EditorialPageShell } from '@/components/legacy-home/EditorialPageShell';
import { LegacyBtnArrow } from '@/components/legacy-home/LegacyIcons';
import { LiveMenuClient } from '@/components/legacy-home/LiveMenuClient';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Live Dining Menu — Sambodhi Retreat Bodhgaya',
  description:
    'Explore the Sambodhi Retreat Bodhgaya live menu — Sushi Special, Tandoor, Indian Delights, Café Items, Beverages, and Desserts.',
  canonicalPath: '/bodhgaya/dining/menu',
  ogImage: '/images/bodhgaya/dining/dining-banner.webp',
});

const CURVE_TOP_PATH = 'M0,150 H1440 V28 C1230,22 1040,16 760,40 C480,64 300,150 0,150 Z';

export default function BodhgayaDiningMenuPage() {
  return (
    <EditorialPageShell
      breadcrumbLabel="live menu"
      heroTitle={
        <>
          The Restaurant <em>Menu</em> — Bodhgaya
        </>
      }
      heroTagline="Sushi Special, Tandoor, Veg & Non-Veg Indian Delights, Café selections, and Desserts."
      heroImage="/images/bodhgaya/dining/dining-banner.webp"
      heroImageAlt="The restaurant at Sambodhi Retreat Bodhgaya"
      bookingHref="/book?property=bodhgaya"
    >
      <LiveMenuClient />

      <section className={styles.greenSection}>
        <div className={`${styles.curveTop} ${styles.curveCream}`} aria-hidden="true">
          <svg viewBox="0 0 1440 150" preserveAspectRatio="none">
            <path d={CURVE_TOP_PATH} />
          </svg>
        </div>

        <div className={styles.wrap}>
          <div className={styles.centerBand}>
            <p className={styles.eyebrow} style={{ justifyContent: 'center' }}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              <span>Culinary Desk</span>
            </p>
            <h2 className={styles.heading}>
              Table &amp; Group <em>Enquiries</em>
            </h2>
            <p className={styles.body}>
              Prices are subject to applicable taxes and seasonal availability. Contact our
              Bodhgaya dining desk at +91 74885 35210 or info@sambodhiretreat.com.
            </p>
            <div className={`${styles.actionsRow} ${styles.actionsCenter}`}>
              <Link className={styles.btnGold} href="/bodhgaya/dining">
                <span>Back to Bodhgaya Dining</span>
                <LegacyBtnArrow />
              </Link>
              <Link className={styles.btnLight} href="/book?property=bodhgaya">
                <span>Book a Stay</span>
              </Link>
              <a className={styles.btnLight} href="tel:+917488535210">
                <span>Call +91 74885 35210</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </EditorialPageShell>
  );
}
