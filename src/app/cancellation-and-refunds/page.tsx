import Link from 'next/link';
import { EditorialPageShell } from '@/components/legacy-home/EditorialPageShell';
import { LegacyBtnArrow } from '@/components/legacy-home/LegacyIcons';
import styles from '@/components/legacy-home/LegalPages.module.css';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Cancellation & Refunds — Sambodhi Retreat',
  description:
    'Cancellation windows, date modifications, no-show terms, and refund timelines for Sambodhi Retreat Bodhgaya and Dhanbad.',
  canonicalPath: '/cancellation-and-refunds',
});

const CURVE_TOP_PATH = 'M0,150 H1440 V28 C1230,22 1040,16 760,40 C480,64 300,150 0,150 Z';

const SECTIONS = [
  { id: 'room-cancellations', num: '01', title: 'Standard Room Cancellations' },
  { id: 'peak-group-bookings', num: '02', title: 'Peak Season & Group Blocks' },
  { id: 'events-banquets', num: '03', title: 'Events & Banquet Reservations' },
  { id: 'date-rescheduling', num: '04', title: 'Date Rescheduling & Early Departure' },
  { id: 'refund-timelines', num: '05', title: 'Refund Processing & Timelines' },
  { id: 'how-to-request', num: '06', title: 'How to Request a Modification' },
];

export default function CancellationRefundsPage() {
  return (
    <EditorialPageShell
      breadcrumbLabel="cancellation & refunds"
      heroTitle={
        <>
          Cancellation &amp; <em>Refunds</em>
        </>
      }
      heroTagline="Clear cancellation windows, rescheduling flexibility, and transparent refund timelines for Bodhgaya and Dhanbad."
      heroImage="/images/dhanbad/hero-home.webp"
      heroImageAlt="Sambodhi Retreat grounds"
      bookingHref="/book"
    >
      <section className={styles.lightSection}>
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span>Reservation &amp; Event Policy</span>
          </p>
          <h2 className={styles.heading}>
            Modifications, Cancellations &amp; <em>Refunds</em>
          </h2>
          <p className={styles.leadText}>
            We understand that travel plans can evolve. Below are the standard cancellation,
            rescheduling, and refund terms applicable to room bookings, group stays, and banquet
            events at Sambodhi Retreat.
          </p>

          <div className={styles.policyMetaBar}>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Effective Date</span>
              <span className={styles.metaValue}>December 2026</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Standard Free Window</span>
              <span className={styles.metaValue}>7+ Days Before Check-In</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Refund Settlement</span>
              <span className={styles.metaValue}>7&ndash;10 Business Days</span>
            </div>
          </div>

          <div className={styles.policyLayout}>
            <aside className={styles.policySidebar} aria-label="Cancellation policy contents">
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
                <h3 className={styles.sideSupportTitle}>Need to Modify a Stay?</h3>
                <p className={styles.sideSupportBody}>
                  Share your booking reference and check-in date with the property desk for prompt
                  assistance.
                </p>
                <Link href="/contact" className={styles.sideSupportLink}>
                  <span>Contact Reservations</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </aside>

            <div className={styles.policyBodyCol}>
              <article id="room-cancellations" className={styles.policySection}>
                <div className={styles.policySectionHead}>
                  <span className={styles.clauseNum}>01</span>
                  <h3 className={styles.clauseTitle}>Standard Room Cancellations</h3>
                </div>
                <p className={styles.clauseBody}>
                  For individual room and cottage reservations during regular season dates, the
                  following cancellation schedule applies prior to the scheduled 12:00 PM check-in
                  time:
                </p>
                <div className={styles.tierGrid}>
                  <div className={styles.tierCard}>
                    <span className={styles.tierWindow}>7 Days or More Prior</span>
                    <p className={styles.tierRule}>
                      Full refund of advance deposit (less any applicable payment gateway charges).
                    </p>
                  </div>
                  <div className={styles.tierCard}>
                    <span className={styles.tierWindow}>3 to 6 Days Prior</span>
                    <p className={styles.tierRule}>
                      50% of the first night&apos;s tariff or 25% of the total booking value,
                      whichever is higher, is retained.
                    </p>
                  </div>
                  <div className={styles.tierCard}>
                    <span className={styles.tierWindow}>Within 48 Hours</span>
                    <p className={styles.tierRule}>
                      100% of the first night&apos;s room tariff is charged as a late cancellation
                      fee.
                    </p>
                  </div>
                  <div className={styles.tierCard}>
                    <span className={styles.tierWindow}>No-Show</span>
                    <p className={styles.tierRule}>
                      Full booking amount for the reserved nights is forfeited without refund.
                    </p>
                  </div>
                </div>
              </article>

              <article id="peak-group-bookings" className={styles.policySection}>
                <div className={styles.policySectionHead}>
                  <span className={styles.clauseNum}>02</span>
                  <h3 className={styles.clauseTitle}>Peak Season &amp; Group Blocks</h3>
                </div>
                <p className={styles.clauseBody}>
                  Reservations during peak pilgrimage dates in Bodhgaya, festive holidays, long
                  weekends, and group blocks of 5 or more rooms require at least{' '}
                  <strong>15 days&apos; prior written notice</strong> for cancellation or room-count
                  reduction. Cancellations made within 15 days of arrival during peak periods are
                  non-refundable, though date transfers may be considered subject to availability.
                </p>
              </article>

              <article id="events-banquets" className={styles.policySection}>
                <div className={styles.policySectionHead}>
                  <span className={styles.clauseNum}>03</span>
                  <h3 className={styles.clauseTitle}>Events &amp; Banquet Reservations</h3>
                </div>
                <p className={styles.clauseBody}>
                  Convention center, conference hall, and wedding lawn reservations are governed by
                  the bespoke cancellation and rescheduling schedule set out in your signed event
                  agreement:
                </p>
                <ul className={styles.policyList}>
                  <li>
                    Advance booking retainers for exclusive lawn or banquet dates are generally
                    non-refundable, as venue inventory is blocked exclusively for your event.
                  </li>
                  <li>
                    Where written notice is provided at least 30 days ahead, retainers may be
                    adjusted once toward an alternate available date within 6 months, subject to
                    prevailing seasonal tariffs.
                  </li>
                </ul>
              </article>

              <article id="date-rescheduling" className={styles.policySection}>
                <div className={styles.policySectionHead}>
                  <span className={styles.clauseNum}>04</span>
                  <h3 className={styles.clauseTitle}>Date Rescheduling &amp; Early Departure</h3>
                </div>
                <p className={styles.clauseBody}>
                  Guests wishing to reschedule an individual stay at least 72 hours before check-in
                  may modify dates once without penalty, subject to room availability and any tariff
                  difference on the revised dates.
                </p>
                <p className={styles.clauseBody}>
                  In the event of early check-out after arrival, unused nights are charged in full
                  unless waived by property management due to an extraordinary verified emergency.
                </p>
              </article>

              <article id="refund-timelines" className={styles.policySection}>
                <div className={styles.policySectionHead}>
                  <span className={styles.clauseNum}>05</span>
                  <h3 className={styles.clauseTitle}>Refund Processing &amp; Timelines</h3>
                </div>
                <ul className={styles.policyList}>
                  <li>
                    <strong>Original Payment Method:</strong> All approved refunds are credited back
                    to the original payment instrument (card, UPI, net banking, or bank transfer)
                    used at the time of booking.
                  </li>
                  <li>
                    <strong>Settlement Window:</strong> Refunds are initiated within 48 hours of
                    cancellation confirmation and typically reflect in your account within{' '}
                    <strong>7 to 10 business days</strong>, depending on your bank or card issuer.
                  </li>
                </ul>
              </article>

              <article id="how-to-request" className={styles.policySection}>
                <div className={styles.policySectionHead}>
                  <span className={styles.clauseNum}>06</span>
                  <h3 className={styles.clauseTitle}>How to Request a Modification</h3>
                </div>
                <p className={styles.clauseBody}>
                  To cancel or modify a booking, please email or call the property desk that issued
                  your confirmation with your <strong>booking reference number</strong>,{' '}
                  <strong>guest name</strong>, and <strong>check-in date</strong>. The timestamp of
                  your written email or confirmed call log determines the applicable cancellation
                  window.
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
            <span>Reservations Support</span>
          </p>
          <h2 className={styles.heading}>
            Contact Your <em>Property Desk</em>
          </h2>

          <div className={styles.desksGrid}>
            <article className={styles.deskCard}>
              <h3 className={styles.deskName}>Sambodhi Retreat Bodhgaya</h3>
              <p className={styles.deskMeta}>
                Hathiyar, Bodhgaya, Gaya, Bihar &mdash; 824231, India
                <br />
                Phone: <a href="tel:+917488535210">+91 74885 35210</a> &middot;{' '}
                <a href="tel:+917488535208">+91 74885 35208</a>
                <br />
                Email: <a href="mailto:info@sambodhiretreat.com">info@sambodhiretreat.com</a>
              </p>
            </article>

            <article className={styles.deskCard}>
              <h3 className={styles.deskName}>Sambodhi Retreat Dhanbad</h3>
              <p className={styles.deskMeta}>
                Uttrayan NH-2, Jealgora, Gobindpur, Dhanbad, Jharkhand &mdash; 828109, India
                <br />
                Phone: <a href="tel:+917280023024">+91 72800 23024</a> &middot;{' '}
                <a href="tel:+917280023023">+91 72800 23023</a>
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
              <span>Need Assistance?</span>
            </p>
            <h2 className={styles.heading}>
              Reach Our <em>Reservations Team</em>
            </h2>
            <p className={styles.greenBody}>
              Submit an enquiry or review our Privacy Policy and Terms &amp; Conditions.
            </p>
            <div className={styles.actionsRow}>
              <Link className={styles.btnGold} href="/contact">
                <span>Contact Reservations</span>
                <LegacyBtnArrow />
              </Link>
              <Link className={styles.btnLight} href="/terms">
                <span>Terms &amp; Conditions</span>
              </Link>
              <Link className={styles.btnLight} href="/privacy-policy">
                <span>Privacy Policy</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </EditorialPageShell>
  );
}
