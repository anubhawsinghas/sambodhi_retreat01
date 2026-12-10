import Link from 'next/link';
import { EditorialPageShell } from '@/components/legacy-home/EditorialPageShell';
import { LegacyBtnArrow } from '@/components/legacy-home/LegacyIcons';
import styles from '@/components/legacy-home/LegalPages.module.css';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Cancellation & Refunds — Sambodhi Retreat',
  description:
    'Reservation modifications, cancellation requests, and refund coordination for Sambodhi Retreat Bodhgaya and Dhanbad.',
  canonicalPath: '/cancellation-and-refunds',
});

const CURVE_TOP_PATH = 'M0,150 H1440 V28 C1230,22 1040,16 760,40 C480,64 300,150 0,150 Z';

export default function CancellationRefundsPage() {
  return (
    <EditorialPageShell
      breadcrumbLabel="cancellation & refunds"
      heroTitle={
        <>
          Cancellation &amp; <em>Refunds</em>
        </>
      }
      heroTagline="Direct reservation modifications, cancellation assistance, and refund enquiries for Bodhgaya and Dhanbad."
      heroImage="/images/dhanbad/hero-home.webp"
      heroImageAlt="Sambodhi Retreat grounds"
      bookingHref="/book"
    >
      <section className={styles.lightSection}>
        <div className={styles.wrap}>
          <div className={styles.noticeCard}>
            <strong>Direct Desk Coordination:</strong> Because room tariffs, group blocks, and
            banquet quotations vary by season and event scale, all cancellations, date changes, and
            refund requests are processed directly by the property reservations desk that issued
            your booking confirmation.
          </div>

          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span>Reservation &amp; Event Policy</span>
          </p>
          <h2 className={styles.heading}>
            Modifications &amp; <em>Refund Support</em>
          </h2>

          <div className={styles.clausesGrid}>
            <article className={styles.clauseCard}>
              <span className={styles.clauseNum}>01</span>
              <h3 className={styles.clauseTitle}>Individual Room Stays</h3>
              <p className={styles.clauseBody}>
                To modify dates or cancel an individual room reservation, please share your booking
                reference, guest name, and check-in date with our reservations team by phone or
                email as early as possible.
              </p>
            </article>

            <article className={styles.clauseCard}>
              <span className={styles.clauseNum}>02</span>
              <h3 className={styles.clauseTitle}>Events &amp; Convention Halls</h3>
              <p className={styles.clauseBody}>
                Convention center, conference hall, and wedding lawn reservations follow the
                cancellation and rescheduling schedule specified in your signed event quotation.
              </p>
            </article>

            <article className={styles.clauseCard}>
              <span className={styles.clauseNum}>03</span>
              <h3 className={styles.clauseTitle}>Date Rescheduling</h3>
              <p className={styles.clauseBody}>
                Where availability permits, our hospitality desk will assist in moving your stay
                dates or applying advance payments toward a revised booking window.
              </p>
            </article>

            <article className={styles.clauseCard}>
              <span className={styles.clauseNum}>04</span>
              <h3 className={styles.clauseTitle}>Refund Processing</h3>
              <p className={styles.clauseBody}>
                Approved refunds are coordinated directly through the billing desk of the property
                where your reservation was confirmed, using the original payment method.
              </p>
            </article>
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
