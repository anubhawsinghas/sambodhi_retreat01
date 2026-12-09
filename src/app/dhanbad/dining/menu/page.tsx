import Link from 'next/link';
import styles from '@/components/legacy-home/DiningPages.module.css';
import { EditorialPageShell } from '@/components/legacy-home/EditorialPageShell';
import { LegacyBtnArrow } from '@/components/legacy-home/LegacyIcons';
import { LiveMenuClient } from '@/components/legacy-home/LiveMenuClient';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Live Dining Menu — Sambodhi Retreat Dhanbad',
  description:
    'Explore the Sambodhi Retreat Dhanbad live menu — Sushi Special, Tandoor, Indian Delights, Bit & Bits Café, Beverages, and Desserts.',
  canonicalPath: '/dhanbad/dining/menu',
  ogImage: '/images/dhanbad/dining-restaurant.webp',
});

const CURVE_TOP_PATH = 'M0,150 H1440 V28 C1230,22 1040,16 760,40 C480,64 300,150 0,150 Z';

export default function DhanbadDiningMenuPage() {
  return (
    <EditorialPageShell
      breadcrumbLabel="live menu"
      heroTitle={
        <>
          Dining <em>Menu</em> — Dhanbad
        </>
      }
      heroTagline="The Restaurant and Bit & Bits Café — Sushi Special, Tandoor, Indian Delights, Café selections, and Desserts."
      heroImage="/images/dhanbad/dining-restaurant.webp"
      heroImageAlt="The Restaurant at Sambodhi Retreat Dhanbad"
      bookingHref="/book?property=dhanbad"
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
              <span>Culinary &amp; Café Desk</span>
            </p>
            <h2 className={styles.heading}>
              Table &amp; Café <em>Enquiries</em>
            </h2>
            <p className={styles.body}>
              Prices are subject to applicable taxes and seasonal availability. Contact our
              Dhanbad dining desk at +91 72800 23024 or infodhanbad@sambodhiretreat.com.
            </p>
            <div className={`${styles.actionsRow} ${styles.actionsCenter}`}>
              <Link className={styles.btnGold} href="/dhanbad/dining">
                <span>Back to Dhanbad Dining</span>
                <LegacyBtnArrow />
              </Link>
              <Link className={styles.btnLight} href="/book?property=dhanbad">
                <span>Book a Stay</span>
              </Link>
              <a className={styles.btnLight} href="tel:+917280023024">
                <span>Call +91 72800 23024</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </EditorialPageShell>
  );
}
