import Link from 'next/link';
import { EditorialPageShell } from '@/components/legacy-home/EditorialPageShell';
import { LegacyBtnArrow } from '@/components/legacy-home/LegacyIcons';
import styles from '@/components/legacy-home/LegalPages.module.css';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Terms & Conditions — Sambodhi Retreat',
  description:
    'Terms & Conditions governing room reservations, check-in, tariffs, dining, and events at Sambodhi Retreat (Bodhgaya & Dhanbad).',
  canonicalPath: '/terms',
});

const CURVE_TOP_PATH = 'M0,150 H1440 V28 C1230,22 1040,16 760,40 C480,64 300,150 0,150 Z';

const SECTIONS = [
  { id: 'acceptance', num: '01', title: 'Acceptance of Terms' },
  { id: 'reservations-tariffs', num: '02', title: 'Reservations & Tariffs' },
  { id: 'checkin-checkout', num: '03', title: 'Check-In, Check-Out & ID' },
  { id: 'events-banquets', num: '04', title: 'Events, Conventions & Weddings' },
  { id: 'dining-services', num: '05', title: 'Dining & Property Conduct' },
  { id: 'liability-force-majeure', num: '06', title: 'Liability & Force Majeure' },
  { id: 'governing-law', num: '07', title: 'Governing Law & Jurisdiction' },
];

export default function TermsPage() {
  return (
    <EditorialPageShell
      breadcrumbLabel="terms & conditions"
      heroTitle={
        <>
          Terms &amp; <em>Conditions</em>
        </>
      }
      heroTagline="Guest terms, reservation policies, check-in guidelines, and event conditions for Sambodhi Retreat."
      heroImage="/images/bodhgaya/hero-main.webp"
      heroImageAlt="Sambodhi Retreat architecture"
      bookingHref="/book"
    >
      <section className={styles.lightSection}>
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span>Guest Terms &amp; Guidelines</span>
          </p>
          <h2 className={styles.heading}>
            Stays, Rates &amp; <em>Hospitality Terms</em>
          </h2>
          <p className={styles.leadText}>
            These Terms &amp; Conditions govern all room reservations, dining visits, and event
            bookings made with Sambodhi Retreat across our Bodhgaya (Bihar) and Dhanbad (Jharkhand)
            properties.
          </p>

          <div className={styles.policyMetaBar}>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Effective Date</span>
              <span className={styles.metaValue}>December 2026</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Applies To</span>
              <span className={styles.metaValue}>Stays, Dining &amp; Events</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Standard Check-In / Out</span>
              <span className={styles.metaValue}>12:00 PM / 11:00 AM</span>
            </div>
          </div>

          <div className={styles.policyLayout}>
            <aside className={styles.policySidebar} aria-label="Terms contents">
              <div className={styles.tocCard}>
                <h3 className={styles.tocTitle}>Contents</h3>
                <ol className={styles.tocList}>
                  {SECTIONS.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className={styles.tocLink}>
                        <span className={styles.tocNum}>{item.num}</span>
                        <span>{item.title}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </div>

              <div className={styles.sideSupportCard}>
                <h3 className={styles.sideSupportTitle}>Booking Assistance</h3>
                <p className={styles.sideSupportBody}>
                  Need a custom corporate rate, group block, or wedding quotation? Speak with our
                  reservations team.
                </p>
                <Link href="/book" className={styles.sideSupportLink}>
                  <span>Plan Your Stay</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </aside>

            <div className={styles.policyBodyCol}>
              <article id="acceptance" className={styles.policySection}>
                <div className={styles.policySectionHead}>
                  <span className={styles.clauseNum}>01</span>
                  <h3 className={styles.clauseTitle}>Acceptance of Terms</h3>
                </div>
                <p className={styles.clauseBody}>
                  By accessing <strong>sambodhiretreat.com</strong>, submitting a reservation or
                  event enquiry, or checking into Sambodhi Retreat Bodhgaya or Sambodhi Retreat
                  Dhanbad, you agree to comply with these Terms &amp; Conditions along with our{' '}
                  <Link href="/privacy-policy">Privacy Policy</Link> and{' '}
                  <Link href="/cancellation-and-refunds">Cancellation &amp; Refunds Policy</Link>.
                </p>
              </article>

              <article id="reservations-tariffs" className={styles.policySection}>
                <div className={styles.policySectionHead}>
                  <span className={styles.clauseNum}>02</span>
                  <h3 className={styles.clauseTitle}>Reservations &amp; Tariffs</h3>
                </div>
                <ul className={styles.policyList}>
                  <li>
                    <strong>Published Tariffs:</strong> Room rates displayed across our website
                    (starting from &#8377;3,000 per night) are base starting tariffs and vary by
                    room category, occupancy, season, and applicable GST or local taxes.
                  </li>
                  <li>
                    <strong>Booking Confirmation:</strong> A reservation is confirmed only upon
                    issuance of a written booking confirmation or receipt of the required advance
                    deposit through our authorized reservations desk.
                  </li>
                  <li>
                    <strong>Extra Guests &amp; Bedding:</strong> Additional adult or child occupancy
                    charges apply in accordance with the selected room plan and property occupancy
                    limits.
                  </li>
                </ul>
              </article>

              <article id="checkin-checkout" className={styles.policySection}>
                <div className={styles.policySectionHead}>
                  <span className={styles.clauseNum}>03</span>
                  <h3 className={styles.clauseTitle}>Check-In, Check-Out &amp; ID</h3>
                </div>
                <ul className={styles.policyList}>
                  <li>
                    <strong>Standard Timings:</strong> Check-in is from 12:00 PM and check-out is
                    until 11:00 AM. Early check-in or late check-out is subject to room availability
                    and may incur half-day or full-day charges.
                  </li>
                  <li>
                    <strong>Mandatory Photo Identification:</strong> All adult guests must present a
                    valid original government-issued photo ID (Aadhaar, Passport, Voter ID, or
                    Driving Licence) at check-in. Foreign nationals must present a valid Passport and
                    Indian Visa. PAN cards are not accepted as address/identity proof for check-in.
                  </li>
                </ul>
              </article>

              <article id="events-banquets" className={styles.policySection}>
                <div className={styles.policySectionHead}>
                  <span className={styles.clauseNum}>04</span>
                  <h3 className={styles.clauseTitle}>Events, Conventions &amp; Weddings</h3>
                </div>
                <p className={styles.clauseBody}>
                  Convention center, banquet hall, conference room, and wedding lawn bookings are
                  governed by a formal event quotation specifying dates, guaranteed guest count,
                  catering packages, d&eacute;cor permissions, sound-level curfews, and payment
                  milestones.
                </p>
                <p className={styles.clauseBody}>
                  External vendors (such as d&eacute;cor, sound, or photography teams) require prior
                  written approval from property management and must adhere to venue safety and
                  loading guidelines.
                </p>
              </article>

              <article id="dining-services" className={styles.policySection}>
                <div className={styles.policySectionHead}>
                  <span className={styles.clauseNum}>05</span>
                  <h3 className={styles.clauseTitle}>Dining &amp; Property Conduct</h3>
                </div>
                <ul className={styles.policyList}>
                  <li>
                    <strong>Culinary Offerings:</strong> Restaurant and Bit &amp; Bits Caf&eacute;
                    menus are subject to seasonal ingredient availability and published kitchen
                    hours. Special dietary requests are accommodated with advance notice.
                  </li>
                  <li>
                    <strong>Tranquil Environment:</strong> Guests are requested to maintain a
                    peaceful atmosphere across lawns, cottages, and meditation areas. Smoking is
                    restricted to designated outdoor zones, and pets are permitted only where
                    explicitly approved in advance.
                  </li>
                  <li>
                    <strong>Property Care:</strong> Guests are responsible for any damage to
                    retreat furnishings, equipment, or landscaping caused during their stay or
                    event.
                  </li>
                </ul>
              </article>

              <article id="liability-force-majeure" className={styles.policySection}>
                <div className={styles.policySectionHead}>
                  <span className={styles.clauseNum}>06</span>
                  <h3 className={styles.clauseTitle}>Liability &amp; Force Majeure</h3>
                </div>
                <p className={styles.clauseBody}>
                  While Sambodhi Retreat takes every reasonable precaution to ensure guest safety and
                  comfort, management is not liable for loss of valuables not deposited in
                  designated safety lockers, or for service interruptions caused by events beyond
                  reasonable control (including severe weather, utility outages, or government
                  directives).
                </p>
              </article>

              <article id="governing-law" className={styles.policySection}>
                <div className={styles.policySectionHead}>
                  <span className={styles.clauseNum}>07</span>
                  <h3 className={styles.clauseTitle}>Governing Law &amp; Jurisdiction</h3>
                </div>
                <p className={styles.clauseBody}>
                  These Terms &amp; Conditions are governed by the laws of India. Any disputes
                  arising in connection with a stay or event at Sambodhi Retreat Bodhgaya shall be
                  subject to the jurisdiction of courts in Gaya, Bihar, and disputes relating to
                  Sambodhi Retreat Dhanbad shall be subject to the jurisdiction of courts in
                  Dhanbad, Jharkhand.
                </p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.sageSection}>
        <div className={`${styles.curveTop} ${styles.curveCream}`} aria-hidden="true">
          <svg viewBox="0 0 1440 150" preserveAspectRatio="none">
            <path d={CURVE_TOP_PATH} />
          </svg>
        </div>

        <div className={styles.wrap}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span>Property Desks</span>
          </p>
          <h2 className={styles.heading}>
            Direct <em>Reservations</em>
          </h2>

          <div className={styles.desksGrid}>
            <article className={styles.deskCard}>
              <h3 className={styles.deskName}>Sambodhi Retreat Bodhgaya</h3>
              <p className={styles.deskMeta}>
                Hathiyar, Bodhgaya, Gaya, Bihar &mdash; 824231, India
                <br />
                Phone: <a href="tel:+917488535210">+91 74885 35210</a>
                <br />
                Email: <a href="mailto:info@sambodhiretreat.com">info@sambodhiretreat.com</a>
              </p>
            </article>

            <article className={styles.deskCard}>
              <h3 className={styles.deskName}>Sambodhi Retreat Dhanbad</h3>
              <p className={styles.deskMeta}>
                Uttrayan NH-2, Jealgora, Gobindpur, Dhanbad, Jharkhand &mdash; 828109, India
                <br />
                Phone: <a href="tel:+917280023024">+91 72800 23024</a>
                <br />
                Email:{' '}
                <a href="mailto:infodhanbad@sambodhiretreat.com">
                  infodhanbad@sambodhiretreat.com
                </a>
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.greenSection}>
        <div className={`${styles.curveTop} ${styles.curveSage}`} aria-hidden="true">
          <svg viewBox="0 0 1440 150" preserveAspectRatio="none">
            <path d={CURVE_TOP_PATH} />
          </svg>
        </div>

        <div className={styles.wrap}>
          <div className={styles.centerBand}>
            <p className={styles.eyebrow} style={{ justifyContent: 'center' }}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              <span>Related Policies</span>
            </p>
            <h2 className={styles.heading}>
              Continue <em>Exploring</em>
            </h2>
            <p className={styles.greenBody}>
              Review our cancellation &amp; refund schedule or proceed to plan your stay.
            </p>
            <div className={styles.actionsRow}>
              <Link className={styles.btnGold} href="/cancellation-and-refunds">
                <span>Cancellation &amp; Refunds</span>
                <LegacyBtnArrow />
              </Link>
              <Link className={styles.btnLight} href="/privacy-policy">
                <span>Privacy Policy</span>
              </Link>
              <Link className={styles.btnLight} href="/book">
                <span>Book a Stay</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </EditorialPageShell>
  );
}
