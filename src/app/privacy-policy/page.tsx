import Link from 'next/link';
import { EditorialPageShell } from '@/components/legacy-home/EditorialPageShell';
import { LegacyBtnArrow } from '@/components/legacy-home/LegacyIcons';
import styles from '@/components/legacy-home/LegalPages.module.css';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Privacy Policy — Sambodhi Retreat',
  description:
    'Privacy Policy and website data handling summary for Sambodhi Retreat (Bodhgaya & Dhanbad).',
  canonicalPath: '/privacy-policy',
});

const CURVE_TOP_PATH = 'M0,150 H1440 V28 C1230,22 1040,16 760,40 C480,64 300,150 0,150 Z';

export default function PrivacyPolicyPage() {
  return (
    <EditorialPageShell
      breadcrumbLabel="privacy policy"
      heroTitle={
        <>
          Privacy <em>Policy</em>
        </>
      }
      heroTagline="Verified website data-handling scope and direct privacy contact information for Sambodhi Retreat."
      heroImage="/images/shared/story-grounds-1.webp"
      heroImageAlt="Sambodhi Retreat grounds"
      bookingHref="/book"
    >
      <section className={styles.lightSection}>
        <div className={styles.wrap}>
          <div className={styles.noticeCard}>
            <strong>Full Legacy Privacy Policy Pending Owner Review:</strong> The legacy
            privacypolicy.aspx page is currently unavailable. Only verified website behaviors are
            documented below pending owner-approved legal text.
          </div>

          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span>Verified Website Data Practices</span>
          </p>
          <h2 className={styles.heading}>
            How Information Is <em>Handled</em>
          </h2>

          <div className={styles.clausesGrid}>
            <article className={styles.clauseCard}>
              <span className={styles.clauseNum}>01</span>
              <h3 className={styles.clauseTitle}>Direct Enquiry Form</h3>
              <p className={styles.clauseBody}>
                Submitting the enquiry form on our Contact page opens your local email client
                addressed to <a href="mailto:info@sambodhiretreat.com">info@sambodhiretreat.com</a>{' '}
                (Bodhgaya) or{' '}
                <a href="mailto:infodhanbad@sambodhiretreat.com">
                  infodhanbad@sambodhiretreat.com
                </a>{' '}
                (Dhanbad). No enquiry data is stored on this website.
              </p>
            </article>

            <article className={styles.clauseCard}>
              <span className={styles.clauseNum}>02</span>
              <h3 className={styles.clauseTitle}>Newsletter Subscriptions</h3>
              <p className={styles.clauseBody}>
                The footer newsletter form validates your email format and privacy consent
                checkbox in the browser only and does not store or transmit subscriptions to an
                external server.
              </p>
            </article>

            <article className={styles.clauseCard}>
              <span className={styles.clauseNum}>03</span>
              <h3 className={styles.clauseTitle}>Reservation Requests</h3>
              <p className={styles.clauseBody}>
                Booking pages on this website are reservation request prototypes. Confirmed
                bookings and guest records are coordinated directly by phone or email with our
                Bodhgaya and Dhanbad hospitality desks.
              </p>
            </article>

            <article className={styles.clauseCard}>
              <span className={styles.clauseNum}>04</span>
              <h3 className={styles.clauseTitle}>Data &amp; Privacy Queries</h3>
              <p className={styles.clauseBody}>
                If you have questions about how your stay enquiry or reservation correspondence is
                handled, please contact the respective property desk listed below.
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
            <span>Privacy Contacts</span>
          </p>
          <h2 className={styles.heading}>
            Hospitality <em>Desks</em>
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
              <span>Related Policies</span>
            </p>
            <h2 className={styles.heading}>
              Terms &amp; <em>Reservations</em>
            </h2>
            <p className={styles.greenBody}>
              Review our operational terms or cancellation and refund coordination guidelines.
            </p>
            <div className={styles.actionsRow}>
              <Link className={styles.btnGold} href="/terms">
                <span>Terms &amp; Conditions</span>
                <LegacyBtnArrow />
              </Link>
              <Link className={styles.btnLight} href="/cancellation-and-refunds">
                <span>Cancellation &amp; Refunds</span>
              </Link>
              <Link className={styles.btnLight} href="/contact">
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </EditorialPageShell>
  );
}
