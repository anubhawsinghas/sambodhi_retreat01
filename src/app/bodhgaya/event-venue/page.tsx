import Image from 'next/image';
import Link from 'next/link';
import { EditorialPageShell } from '@/components/legacy-home/EditorialPageShell';
import { LegacyBtnArrow } from '@/components/legacy-home/LegacyIcons';
import styles from '@/components/legacy-home/VenuesPages.module.css';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Event Venue & Celebrations — Sambodhi Retreat Bodhgaya',
  description:
    'Weddings, catered dinners, receptions, business conferences, birthdays, and curated estate activities at Sambodhi Retreat Bodhgaya.',
  canonicalPath: '/bodhgaya/event-venue',
  ogImage: '/images/legacy/weeding-event1.webp',
});

const CURVE_TOP_PATH = 'M0,150 H1440 V28 C1230,22 1040,16 760,40 C480,64 300,150 0,150 Z';

const EVENT_TYPES = [
  {
    title: 'Weddings',
    text: 'Two people taking vows, with the convention center or the lawns behind them.',
    image: '/images/legacy/event.webp',
    alt: 'Weddings',
  },
  {
    title: 'Catered Dinners',
    text: 'Menus built with the chef, down to the dish you had in mind.',
    image: '/images/legacy/gallary/dinner.webp',
    alt: 'Catered dinners',
  },
  {
    title: 'Receptions',
    text: 'A grand reception area and a ballroom sized for the whole guest list.',
    image: '/images/legacy/gallary/reception.webp',
    alt: 'Receptions',
  },
  {
    title: 'Business Conferences',
    text: 'A fully soundproof, fully air-conditioned hall for 100 to 400.',
    image: '/images/legacy/banquet01.webp',
    alt: 'Business conferences',
  },
  {
    title: 'Birthdays',
    text: 'Family gatherings on the grounds, planned to the smallest detail.',
    image: '/images/legacy/birthday.webp',
    alt: 'Birthdays',
  },
  {
    title: 'City Attraction Tours',
    text: 'Planned excursions out into Bodhgaya and the country around it.',
    image: '/images/legacy/gallary/iconic-places.webp',
    alt: 'City attraction tours',
  },
];

const ESTATE_ACTIVITIES = [
  'Swimming',
  'Racquetball',
  'Tennis',
  'Cricket',
  'Volleyball',
  'Planned excursions',
  'Rain dance with DJ',
  'Painting, horse riding and table tennis at extra cost',
];

export default function BodhgayaEventVenuePage() {
  return (
    <EditorialPageShell
      breadcrumbLabel="event venue"
      heroTitle={
        <>
          Moments Worth <em>Celebrating</em>
        </>
      }
      heroTagline="A dedicated team plans the day down to the smallest detail — and handles the unexpected."
      heroImage="/images/legacy/weeding-event1.webp"
      heroImageAlt="Event venue celebrations at Sambodhi Retreat Bodhgaya"
      bookingHref="/book?property=bodhgaya"
    >
      {/* Section 1: Celebrations Grid */}
      <section className={styles.lightSection}>
        <div className={styles.wrap}>
          <div className={styles.sectionHeader}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              <span>Events &amp; Celebrations</span>
            </p>
            <h2 className={styles.heading}>
              The perfect place to escape <em>&mdash; and to gather</em>
            </h2>
            <p className={styles.body}>
              An event, a business meet, a family get-together, a sales review or a product launch:
              a dedicated team here handles it down to the minutest detail.
            </p>
          </div>

          <div className={styles.eventsGrid}>
            {EVENT_TYPES.map((item) => (
              <article key={item.title} className={styles.eventCard}>
                <div className={styles.eventMedia} data-cursor-label={item.title}>
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 680px) 100vw, (max-width: 1080px) 50vw, 33vw"
                    className={styles.coverImg}
                  />
                </div>
                <div className={styles.eventBody}>
                  <h3 className={styles.eventTitle}>{item.title}</h3>
                  <p className={styles.eventText}>{item.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Curated Private Experiences */}
      <section className={styles.greenSection}>
        <div className={`${styles.curveTop} ${styles.curveCream}`} aria-hidden="true">
          <svg viewBox="0 0 1440 150" preserveAspectRatio="none">
            <path d={CURVE_TOP_PATH} />
          </svg>
        </div>

        <div className={styles.wrap}>
          <div className={styles.split}>
            <div
              className={`${styles.frame} ${styles.framePortrait}`}
              data-cursor-label="Candle-Light Dinner"
            >
              <Image
                src="/images/legacy/gallary/0D4A1008.webp"
                alt="Candle-light dinner setting"
                fill
                sizes="(max-width: 960px) 100vw, 48vw"
                className={styles.coverImg}
              />
            </div>
            <div>
              <p className={styles.eyebrow}>
                <span className={styles.eyebrowDot} aria-hidden="true" />
                <span>An Evening</span>
              </p>
              <h2 className={styles.heading}>
                Candle-light <em>dinner</em>
              </h2>
              <p className={styles.lede}>
                Among the better ways to spend real time with someone. A heart full of love shows
                affection one way or another, and the resort sets the table for it.
              </p>
            </div>
          </div>

          <div className={`${styles.split} ${styles.splitReversed} ${styles.stackGap}`}>
            <div>
              <p className={styles.eyebrow}>
                <span className={styles.eyebrowDot} aria-hidden="true" />
                <span>A Morning</span>
              </p>
              <h2 className={styles.heading}>
                Floating <em>breakfast</em>
              </h2>
              <p className={styles.lede}>
                Fruit, coffee, toast or a non-alcoholic cocktail, arranged on a tray and floated in
                the private pool.
              </p>
            </div>
            <div
              className={`${styles.frame} ${styles.framePortrait}`}
              data-cursor-label="Floating Breakfast"
            >
              <Image
                src="/images/legacy/ZI3A0119.webp"
                alt="Floating breakfast in a private pool"
                fill
                sizes="(max-width: 960px) 100vw, 48vw"
                className={styles.coverImg}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Ambience & Estate Activities */}
      <section className={styles.sageSection}>
        <div className={`${styles.curveTop} ${styles.curveGreen}`} aria-hidden="true">
          <svg viewBox="0 0 1440 150" preserveAspectRatio="none">
            <path d={CURVE_TOP_PATH} />
          </svg>
        </div>

        <div className={styles.wrap}>
          <div className={`${styles.split} ${styles.splitReversed}`}>
            <div>
              <p className={styles.eyebrow}>
                <span className={styles.eyebrowDot} aria-hidden="true" />
                <span>Ambience</span>
              </p>
              <h2 className={styles.heading}>
                The venue sets the mood <em>before anyone speaks</em>
              </h2>
              <p className={styles.body}>
                A simple garden party, a birthday or anniversary get-together, or a lavish wedding
                reception: attention to detail leaves guests with the day they hoped for.
              </p>
              <div className={styles.actionsRow}>
                <Link className={styles.btnPrimary} href="/book?property=bodhgaya">
                  <span>Plan an Event</span>
                  <LegacyBtnArrow />
                </Link>
                <Link className={styles.btnGhost} href="/bodhgaya/banquet-halls">
                  <span>See Banquet Halls</span>
                </Link>
              </div>
            </div>

            <div className={styles.frame} data-cursor-label="Event Grounds">
              <Image
                src="/images/legacy/weeding-event.webp"
                alt="Event setting at Sambodhi Retreat"
                fill
                sizes="(max-width: 960px) 100vw, 48vw"
                className={styles.coverImg}
              />
            </div>
          </div>

          <div className={styles.stackGap}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              <span>Alongside</span>
            </p>
            <h2 className={styles.heading}>
              Activities <em>on the estate</em>
            </h2>
            <ul className={styles.factsList}>
              {ESTATE_ACTIVITIES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </EditorialPageShell>
  );
}
