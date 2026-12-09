import Image from 'next/image';
import Link from 'next/link';
import styles from '@/components/legacy-home/DiningPages.module.css';
import { EditorialPageShell } from '@/components/legacy-home/EditorialPageShell';
import { LegacyBtnArrow } from '@/components/legacy-home/LegacyIcons';
import { DHANBAD_PROPERTY } from '@/data/properties/dhanbad';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Dining — Sambodhi Retreat Dhanbad',
  description:
    'Dine at the Resort Restaurant and Bit & Bits Café at Sambodhi Retreat Dhanbad, Uttrayan NH-2, Jealgora, Gobindpur.',
  canonicalPath: '/dhanbad/dining',
  ogImage: '/images/dhanbad/dining-restaurant.webp',
});

const CURVE_TOP_PATH = 'M0,150 H1440 V28 C1230,22 1040,16 760,40 C480,64 300,150 0,150 Z';

export default function DhanbadDiningPage() {
  return (
    <EditorialPageShell
      breadcrumbLabel="dining"
      heroTitle={
        <>
          The Restaurant &amp; <em>Bit &amp; Bits Café</em>
        </>
      }
      heroTagline="More than ten years of food and beverage experience behind our kitchen, paired with the warm modern ambiance of Bit & Bits Café."
      heroImage="/images/dhanbad/dining-restaurant.webp"
      heroImageAlt="The Restaurant at Sambodhi Retreat Dhanbad"
      bookingHref="/book?property=dhanbad"
    >
      <section className={styles.lightSection}>
        <div className={styles.wrap}>
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              <span>Dhanbad Dining</span>
            </p>
            <h2 className={styles.heading}>
              Seasonal Kitchen <em>&amp; Artisanal Café</em>
            </h2>
          </div>

          <div className={styles.duoGrid} style={{ marginTop: 0 }}>
            {DHANBAD_PROPERTY.dining.map((venue) => (
              <article key={venue.id} className={styles.venueCard}>
                {venue.images[0] ? (
                  <div className={styles.venueMedia} data-cursor-label={venue.name}>
                    <Image
                      src={venue.images[0].src}
                      alt={venue.images[0].alt}
                      fill
                      sizes="(max-width: 720px) 100vw, 48vw"
                      className={styles.coverImg}
                    />
                  </div>
                ) : null}
                <div className={styles.venueBody}>
                  <h3 className={styles.venueTitle}>{venue.name}</h3>
                  <p className={styles.body} style={{ marginBottom: 0 }}>
                    {venue.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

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
              <span>Live Menu &amp; Reservations</span>
            </p>
            <h2 className={styles.heading}>
              Dine With Us <em>in Gobindpur</em>
            </h2>
            <p className={styles.body}>
              Uttrayan NH-2, Jealgora, Gobindpur, Dhanbad, Jharkhand &mdash; 828109 &middot; +91
              72800 23024
            </p>
            <div className={`${styles.actionsRow} ${styles.actionsCenter}`}>
              <Link className={styles.btnGold} href="/dhanbad/dining/menu">
                <span>View Dhanbad Menu Page</span>
                <LegacyBtnArrow />
              </Link>
              <Link className={styles.btnLight} href="/book?property=dhanbad">
                <span>Book / Enquire Dining</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </EditorialPageShell>
  );
}
