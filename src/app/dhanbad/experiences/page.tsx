import Image from 'next/image';
import Link from 'next/link';
import { EditorialPageShell } from '@/components/legacy-home/EditorialPageShell';
import { LegacyBtnArrow } from '@/components/legacy-home/LegacyIcons';
import styles from '@/components/legacy-home/VenuesPages.module.css';
import { DHANBAD_PROPERTY } from '@/data/properties/dhanbad';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Experiences & Venues — Sambodhi Retreat Dhanbad',
  description:
    'Explore the International Convention Center, Soundproof Conference Hall, candle-light dinners, floating breakfasts, and estate trails at Sambodhi Retreat Dhanbad.',
  canonicalPath: '/dhanbad/experiences',
  ogImage: '/images/dhanbad/banquet-convention.webp',
});

const CURVE_TOP_PATH = 'M0,150 H1440 V28 C1230,22 1040,16 760,40 C480,64 300,150 0,150 Z';

export default function DhanbadExperiencesPage() {
  return (
    <EditorialPageShell
      breadcrumbLabel="experiences & venues"
      heroTitle={
        <>
          Experiences &amp; <em>Gathering Spaces</em>
        </>
      }
      heroTagline="From candle-light dinners and village trails in Jealgora to our 50,000 sq. ft. International Convention Center and soundproof Conference Hall."
      heroImage="/images/dhanbad/banquet-convention.webp"
      heroImageAlt="International Convention Center at Sambodhi Retreat Dhanbad"
      bookingHref="/book?property=dhanbad"
    >
      <section className={styles.lightSection}>
        <div className={styles.wrap}>
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              <span>Dhanbad Venues &amp; Experiences</span>
            </p>
            <h2 className={styles.heading}>
              Gatherings &amp; Quiet Moments <em>in Gobindpur</em>
            </h2>
          </div>

          <div className={styles.eventsGrid}>
            {DHANBAD_PROPERTY.eventVenues.map((venue) => (
              <article key={venue.id} className={styles.eventCard}>
                {venue.image ? (
                  <div className={styles.eventMedia} data-cursor-label={venue.title}>
                    <Image
                      src={venue.image.src}
                      alt={venue.image.alt}
                      fill
                      sizes="(max-width: 680px) 100vw, (max-width: 1080px) 50vw, 33vw"
                      className={styles.coverImg}
                    />
                  </div>
                ) : null}
                <div className={styles.eventBody}>
                  <p className={styles.eyebrow} style={{ marginBottom: '0.5rem' }}>
                    {venue.capacityLabel || venue.category}
                  </p>
                  <h3 className={styles.eventTitle}>{venue.title}</h3>
                  <p className={styles.eventText}>{venue.description}</p>
                </div>
              </article>
            ))}

            {DHANBAD_PROPERTY.experiences.map((exp) => (
              <article key={exp.id} className={styles.eventCard}>
                {exp.image ? (
                  <div className={styles.eventMedia} data-cursor-label={exp.title}>
                    <Image
                      src={exp.image.src}
                      alt={exp.image.alt}
                      fill
                      sizes="(max-width: 680px) 100vw, (max-width: 1080px) 50vw, 33vw"
                      className={styles.coverImg}
                    />
                  </div>
                ) : null}
                <div className={styles.eventBody}>
                  <p className={styles.eyebrow} style={{ marginBottom: '0.5rem' }}>
                    Experience
                  </p>
                  <h3 className={styles.eventTitle}>{exp.title}</h3>
                  <p className={styles.eventText}>{exp.description}</p>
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
              <span>Events &amp; Stays</span>
            </p>
            <h2 className={styles.heading}>
              Plan Your Event <em>in Dhanbad</em>
            </h2>
            <p className={styles.body}>
              Uttrayan NH-2, Jealgora, Gobindpur, Dhanbad, Jharkhand &mdash; 828109 &middot; +91
              72800 23024
            </p>
            <div className={`${styles.actionsRow} ${styles.actionsCenter}`}>
              <Link className={styles.btnGold} href="/book?property=dhanbad">
                <span>Plan an Event</span>
                <LegacyBtnArrow />
              </Link>
              <Link className={styles.btnLight} href="/dhanbad">
                <span>Back to Dhanbad</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </EditorialPageShell>
  );
}
