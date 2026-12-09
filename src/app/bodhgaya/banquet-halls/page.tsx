import Image from 'next/image';
import Link from 'next/link';
import { EditorialPageShell } from '@/components/legacy-home/EditorialPageShell';
import { LegacyBtnArrow } from '@/components/legacy-home/LegacyIcons';
import styles from '@/components/legacy-home/VenuesPages.module.css';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Banquet Halls & Venues — Sambodhi Retreat Bodhgaya',
  description:
    'An international convention centre (50,000 sq. ft., up to 5,000 guests) and soundproof conference hall (3,500 sq. ft., 100–400 guests) in Bodhgaya.',
  canonicalPath: '/bodhgaya/banquet-halls',
  ogImage: '/images/legacy/banqute-hal.webp',
});

const CURVE_TOP_PATH = 'M0,150 H1440 V28 C1230,22 1040,16 760,40 C480,64 300,150 0,150 Z';

export default function BodhgayaBanquetHallsPage() {
  return (
    <EditorialPageShell
      breadcrumbLabel="banquet halls"
      heroTitle={
        <>
          Gather <em>Beautifully</em>
        </>
      }
      heroTagline="An international convention centre and a soundproof conference hall on one estate."
      heroImage="/images/legacy/banqute-hal.webp"
      heroImageAlt="International Convention Centre at Sambodhi Retreat Bodhgaya"
      bookingHref="/book?property=bodhgaya"
    >
      {/* Section 1: International Convention Centre */}
      <section className={styles.lightSection}>
        <div className={styles.wrap}>
          <div className={styles.split}>
            <div className={styles.frame} data-cursor-label="International Convention Centre">
              <Image
                src="/images/legacy/banqute-hal.webp"
                alt="International Convention Centre, Sambodhi Retreat"
                fill
                sizes="(max-width: 960px) 100vw, 55vw"
                className={styles.coverImg}
              />
            </div>
            <div>
              <p className={styles.eyebrow}>
                <span className={styles.eyebrowDot} aria-hidden="true" />
                <span>Banquet Halls &amp; Venues</span>
              </p>
              <h2 className={styles.heading}>
                International <em>Convention Centre</em>
              </h2>
              <p className={styles.lede}>
                A hall sized for a wedding, a family milestone or a corporate year-end &mdash; and
                for all three on the same weekend.
              </p>
              <p className={styles.body}>
                Fifty thousand square feet under a ceiling that rises past fifty feet, with a
                grand ballroom and a grand reception area &mdash; the first and only international
                convention centre in Bodhgaya.
              </p>
            </div>
          </div>

          <dl className={styles.specGrid}>
            <div className={styles.specCell}>
              <dt className={styles.specLabel}>Area</dt>
              <dd className={styles.specValue}>50,000 sq. ft.</dd>
            </div>
            <div className={styles.specCell}>
              <dt className={styles.specLabel}>Capacity</dt>
              <dd className={styles.specValue}>Up to 5,000</dd>
            </div>
            <div className={styles.specCell}>
              <dt className={styles.specLabel}>Ceiling Height</dt>
              <dd className={styles.specValue}>Over 50 ft.</dd>
            </div>
            <div className={styles.specCell}>
              <dt className={styles.specLabel}>Parking</dt>
              <dd className={styles.specValue}>Approx. 800 vehicles</dd>
            </div>
          </dl>

          <ul className={styles.factsList}>
            <li>Seating for 2,000, dining for 2,000, standing for 1,000</li>
            <li>Fully air conditioned</li>
            <li>A grand ballroom</li>
            <li>A grand reception area</li>
            <li>Professional and friendly service staff</li>
            <li>Rates vary &mdash; enquire for a quotation</li>
          </ul>
        </div>
      </section>

      {/* Section 2: Conference Hall */}
      <section className={styles.sageSection}>
        <div className={`${styles.curveTop} ${styles.curveCream}`} aria-hidden="true">
          <svg viewBox="0 0 1440 150" preserveAspectRatio="none">
            <path d={CURVE_TOP_PATH} />
          </svg>
        </div>

        <div className={styles.wrap}>
          <div className={`${styles.split} ${styles.splitReversed}`}>
            <div>
              <p className={styles.eyebrow}>
                <span className={styles.eyebrowDot} aria-hidden="true" />
                <span>The Smaller Room</span>
              </p>
              <h2 className={styles.heading}>
                Conference <em>Hall</em>
              </h2>
              <p className={styles.lede}>
                Fully soundproof and fully air conditioned &mdash; a versatile space for a hundred
                people or four hundred.
              </p>
              <p className={styles.body}>
                Three and a half thousand square feet of built-up space under a roof more than
                twenty feet high, positioned in a quiet, convenient wing of the estate.
              </p>
            </div>

            <div className={styles.frame} data-cursor-label="Conference Hall">
              <Image
                src="/images/legacy/banquet01.webp"
                alt="Conference hall at Sambodhi Retreat"
                fill
                sizes="(max-width: 960px) 100vw, 55vw"
                className={styles.coverImg}
              />
            </div>
          </div>

          <dl className={styles.specGrid}>
            <div className={styles.specCell}>
              <dt className={styles.specLabel}>Area</dt>
              <dd className={styles.specValue}>3,500 sq. ft.</dd>
            </div>
            <div className={styles.specCell}>
              <dt className={styles.specLabel}>Capacity</dt>
              <dd className={styles.specValue}>100&ndash;400 guests</dd>
            </div>
            <div className={styles.specCell}>
              <dt className={styles.specLabel}>Roof Height</dt>
              <dd className={styles.specValue}>Over 20 ft.</dd>
            </div>
            <div className={styles.specCell}>
              <dt className={styles.specLabel}>Acoustics</dt>
              <dd className={styles.specValue}>Fully soundproof</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Section 3: Interiors & Quotation */}
      <section className={styles.greenSection}>
        <div className={`${styles.curveTop} ${styles.curveSage}`} aria-hidden="true">
          <svg viewBox="0 0 1440 150" preserveAspectRatio="none">
            <path d={CURVE_TOP_PATH} />
          </svg>
        </div>

        <div className={styles.wrap}>
          <div className={styles.duoGrid}>
            <div className={styles.frame} data-cursor-label="Convention Interior">
              <Image
                src="/images/legacy/banquet02.webp"
                alt="Convention centre interior"
                fill
                sizes="(max-width: 720px) 100vw, 48vw"
                className={styles.coverImg}
              />
            </div>
            <div className={styles.frame} data-cursor-label="Conference Interior">
              <Image
                src="/images/legacy/banquet01.webp"
                alt="Conference hall interior"
                fill
                sizes="(max-width: 720px) 100vw, 48vw"
                className={styles.coverImg}
              />
            </div>
          </div>

          <div className={styles.centerBand}>
            <p className={styles.eyebrow} style={{ justifyContent: 'center' }}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              <span>Tailored Quotations</span>
            </p>
            <h2 className={styles.heading}>
              Rates vary by date <em>and by scale</em>
            </h2>
            <p className={styles.body}>
              Tell us the date, the headcount and the shape of the day, and our events team will
              come back with a tailored quotation.
            </p>
            <div className={`${styles.actionsRow} ${styles.actionsCenter}`}>
              <Link className={styles.btnGold} href="/book?property=bodhgaya">
                <span>Book an Event</span>
                <LegacyBtnArrow />
              </Link>
              <Link className={styles.btnLight} href="/bodhgaya/event-venue">
                <span>See the Event Venue</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </EditorialPageShell>
  );
}
