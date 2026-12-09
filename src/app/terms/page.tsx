import Link from 'next/link';
import { EditorialPageShell } from '@/components/legacy-home/EditorialPageShell';
import { LegacyBtnArrow } from '@/components/legacy-home/LegacyIcons';
import styles from '@/components/legacy-home/LegalPages.module.css';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Terms & Conditions — Sambodhi Retreat',
  description:
    'Terms & Conditions and verified booking/rate disclosures for Sambodhi Retreat (Bodhgaya & Dhanbad).',
  canonicalPath: '/terms',
});

const CURVE_TOP_PATH = 'M0,150 H1440 V28 C1230,22 1040,16 760,40 C480,64 300,150 0,150 Z';

export default function TermsPage() {
  return (
    <EditorialPageShell
      breadcrumbLabel="terms & conditions"
      heroTitle={
        <>
          Terms &amp; <em>Conditions</em>
        </>
      }
      heroTagline="Verified rate, reservation, dining, and event disclosures for Sambodhi Retreat."
      heroImage="/images/bodhgaya/hero-main.webp"
      heroImageAlt="Sambodhi Retreat architecture"
      bookingHref="/book"
    >
      <section className={styles.lightSection}>
        <div className={styles.wrap}>
          <div className={styles.noticeCard}>
            <strong>Full Legacy Terms &amp; Conditions Pending Owner Review:</strong> The legacy
            termsandconditions.aspx page is currently unavailable. Only verified operational
            disclosures from our property documentation are listed below pending owner-approved
            legal text.
          </div>

          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span>Verified Operational Disclosures</span>
          </p>
          <h2 className={styles.heading}>
            Stays, Rates &amp; <em>Bookings</em>
          </h2>

          <div className={styles.clausesGrid}>
            <article className={styles.clauseCard}>
              <span className={styles.clauseNum}>01</span>
              <h3 className={styles.clauseTitle}>Rates &amp; Starting Tariffs</h3>
              <p className={styles.clauseBody}>
                Rates shown across Bodhgaya and Dhanbad accommodation pages (starting from
                &#8377;3,000 per night) are starting tariffs and vary by date, occupancy, and
                season.
              </p>
            </article>

            <article className={styles.clauseCard}>
              <span className={styles.clauseNum}>02</span>
              <h3 className={styles.clauseTitle}>Confirmed Reservations</h3>
              <p className={styles.clauseBody}>
                Confirmed room and banquet reservations are finalized directly with our hospitality
                desks in Bodhgaya (<a href="tel:+917488535210">+91 74885 35210</a>) or Dhanbad (
                <a href="tel:+917280023024">+91 72800 23024</a>).
              </p>
            </article>

            <article className={styles.clauseCard}>
              <span className={styles.clauseNum}>03</span>
              <h3 className={styles.clauseTitle}>Events &amp; Banquet Halls</h3>
              <p className={styles.clauseBody}>
                Convention centre, conference hall, and wedding lawn quotations vary by event date,
                headcount, and custom catering requirements. Please submit an event request or call
                our events desk for a formal quotation.
              </p>
            </article>

            <article className={styles.clauseCard}>
              <span className={styles.clauseNum}>04</span>
              <h3 className={styles.clauseTitle}>Dining &amp; Seasonal Menus</h3>
              <p className={styles.clauseBody}>
                Restaurant and Bit &amp; Bits Café offerings are subject to seasonal ingredient
                availability and kitchen hours. Special dietary requests are coordinated directly
                with our culinary team.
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
              View our cancellation &amp; refund guidelines or proceed to plan your stay.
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
