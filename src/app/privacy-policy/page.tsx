import Link from 'next/link';
import { EditorialPageShell } from '@/components/legacy-home/EditorialPageShell';
import { LegacyBtnArrow } from '@/components/legacy-home/LegacyIcons';
import styles from '@/components/legacy-home/LegalPages.module.css';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Privacy Policy — Sambodhi Retreat',
  description:
    'Privacy Policy explaining how Sambodhi Retreat (Bodhgaya & Dhanbad) collects, uses, protects, and manages guest information.',
  canonicalPath: '/privacy-policy',
});

const CURVE_TOP_PATH = 'M0,150 H1440 V28 C1230,22 1040,16 760,40 C480,64 300,150 0,150 Z';

const SECTIONS = [
  { id: 'overview', num: '01', title: 'Scope & Commitment' },
  { id: 'information-collected', num: '02', title: 'Information We Collect' },
  { id: 'how-we-use', num: '03', title: 'How We Use Your Data' },
  { id: 'sharing-disclosure', num: '04', title: 'Sharing & Legal Compliance' },
  { id: 'security-retention', num: '05', title: 'Data Security & Retention' },
  { id: 'cookies-analytics', num: '06', title: 'Cookies & Browser Preferences' },
  { id: 'guest-rights', num: '07', title: 'Your Privacy Rights' },
  { id: 'grievance-contact', num: '08', title: 'Grievance & Privacy Contact' },
];

export default function PrivacyPolicyPage() {
  return (
    <EditorialPageShell
      breadcrumbLabel="privacy policy"
      heroTitle={
        <>
          Privacy <em>Policy</em>
        </>
      }
      heroTagline="How Sambodhi Retreat collects, safeguards, and respects your personal information across our Bodhgaya and Dhanbad properties."
      heroImage="/images/shared/story-grounds-1.webp"
      heroImageAlt="Sambodhi Retreat grounds"
      bookingHref="/book"
    >
      <section className={styles.lightSection}>
        <div className={styles.wrap}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span>Guest Data Protection</span>
          </p>
          <h2 className={styles.heading}>
            Your Privacy at <em>Sambodhi Retreat</em>
          </h2>
          <p className={styles.leadText}>
            Sambodhi Retreat is committed to protecting the privacy and personal data of every
            guest, visitor, and event host across our properties in Bodhgaya (Bihar) and Dhanbad
            (Jharkhand). This policy outlines the information we collect, why we collect it, and how
            you can manage your preferences.
          </p>

          <div className={styles.policyMetaBar}>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Effective Date</span>
              <span className={styles.metaValue}>December 2026</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Covered Properties</span>
              <span className={styles.metaValue}>Bodhgaya &amp; Dhanbad</span>
            </div>
            <div className={styles.metaItem}>
              <span className={styles.metaLabel}>Governing Framework</span>
              <span className={styles.metaValue}>Laws of India (DPDP Act)</span>
            </div>
          </div>

          <div className={styles.policyLayout}>
            <aside className={styles.policySidebar} aria-label="Policy contents">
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
                <h3 className={styles.sideSupportTitle}>Need Clarification?</h3>
                <p className={styles.sideSupportBody}>
                  For data access, correction, or privacy requests, reach our hospitality desk
                  directly.
                </p>
                <Link href="/contact" className={styles.sideSupportLink}>
                  <span>Contact Hospitality Desk</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </aside>

            <div className={styles.policyBodyCol}>
              <article id="overview" className={styles.policySection}>
                <div className={styles.policySectionHead}>
                  <span className={styles.clauseNum}>01</span>
                  <h3 className={styles.clauseTitle}>Scope &amp; Commitment</h3>
                </div>
                <p className={styles.clauseBody}>
                  This Privacy Policy applies to all personal information collected through our
                  website (<strong>sambodhiretreat.com</strong>), direct telephone and email
                  reservations, event and banquet enquiries, and on-property check-in desks at
                  Sambodhi Retreat Bodhgaya and Sambodhi Retreat Dhanbad.
                </p>
                <p className={styles.clauseBody}>
                  By browsing our website, submitting an enquiry, or confirming a stay or event
                  booking with us, you consent to the collection and handling of your information in
                  accordance with this policy and applicable Indian data protection laws.
                </p>
              </article>

              <article id="information-collected" className={styles.policySection}>
                <div className={styles.policySectionHead}>
                  <span className={styles.clauseNum}>02</span>
                  <h3 className={styles.clauseTitle}>Information We Collect</h3>
                </div>
                <p className={styles.clauseBody}>
                  We collect only the information required to provide seamless hospitality,
                  reservations, and statutory compliance:
                </p>
                <ul className={styles.policyList}>
                  <li>
                    <strong>Contact &amp; Reservation Details:</strong> Full name, email address,
                    phone number, residential address, preferred property, check-in and check-out
                    dates, room category, and guest count.
                  </li>
                  <li>
                    <strong>Check-In &amp; Statutory Identification:</strong> Government-issued
                    photo identification (such as Aadhaar, Passport, Voter ID, or Driving Licence)
                    and visa/C-Form details for international guests, as mandated by Indian
                    hospitality regulations.
                  </li>
                  <li>
                    <strong>Stay &amp; Event Preferences:</strong> Dietary requirements, accessibility
                    requests, airport/station transfer details, and event or banquet specifications.
                  </li>
                  <li>
                    <strong>Billing &amp; Payment Records:</strong> Transaction references, GST
                    invoicing details, and advance deposit confirmations processed via authorized
                    banking or payment channels.
                  </li>
                </ul>
              </article>

              <article id="how-we-use" className={styles.policySection}>
                <div className={styles.policySectionHead}>
                  <span className={styles.clauseNum}>03</span>
                  <h3 className={styles.clauseTitle}>How We Use Your Data</h3>
                </div>
                <p className={styles.clauseBody}>
                  Your personal information is used strictly for legitimate hospitality and
                  operational purposes, including:
                </p>
                <ul className={styles.policyList}>
                  <li>Confirming, modifying, or cancelling room, dining, and banquet bookings.</li>
                  <li>
                    Coordinating personalized guest services, wellness requests, and airport or
                    railway transfers.
                  </li>
                  <li>Issuing tax invoices, payment receipts, and booking confirmations.</li>
                  <li>
                    Communicating important pre-arrival details, schedule updates, or responses to
                    direct enquiries.
                  </li>
                  <li>
                    Fulfilling statutory guest registration and local law enforcement reporting
                    obligations in Bihar and Jharkhand.
                  </li>
                </ul>
              </article>

              <article id="sharing-disclosure" className={styles.policySection}>
                <div className={styles.policySectionHead}>
                  <span className={styles.clauseNum}>04</span>
                  <h3 className={styles.clauseTitle}>Sharing &amp; Legal Compliance</h3>
                </div>
                <p className={styles.clauseBody}>
                  Sambodhi Retreat does not sell, rent, or trade guest personal information to third
                  parties for marketing purposes. Information may be shared only in the following
                  limited circumstances:
                </p>
                <ul className={styles.policyList}>
                  <li>
                    <strong>Hospitality &amp; Payment Partners:</strong> Trusted booking engine,
                    payment gateway, or local transport partners strictly to fulfill your requested
                    reservation or service.
                  </li>
                  <li>
                    <strong>Regulatory Authorities:</strong> Police, immigration (FRRO), or tax
                    authorities when required under applicable Indian law.
                  </li>
                </ul>
              </article>

              <article id="security-retention" className={styles.policySection}>
                <div className={styles.policySectionHead}>
                  <span className={styles.clauseNum}>05</span>
                  <h3 className={styles.clauseTitle}>Data Security &amp; Retention</h3>
                </div>
                <p className={styles.clauseBody}>
                  We maintain administrative, technical, and physical safeguards—including encrypted
                  HTTPS connections, restricted access to guest registers, and secure billing
                  records—to protect your data from unauthorized access, alteration, or loss.
                </p>
                <p className={styles.clauseBody}>
                  Guest records and invoices are retained only for as long as necessary to deliver
                  your stay, resolve billing or support enquiries, and comply with statutory tax and
                  hospitality record-keeping requirements in India.
                </p>
              </article>

              <article id="cookies-analytics" className={styles.policySection}>
                <div className={styles.policySectionHead}>
                  <span className={styles.clauseNum}>06</span>
                  <h3 className={styles.clauseTitle}>Cookies &amp; Browser Preferences</h3>
                </div>
                <p className={styles.clauseBody}>
                  Our website uses essential browser storage and cookies to support smooth page
                  navigation, preserve your selected property or booking preferences, and maintain
                  site security. You may manage or disable cookies through your browser settings at
                  any time.
                </p>
              </article>

              <article id="guest-rights" className={styles.policySection}>
                <div className={styles.policySectionHead}>
                  <span className={styles.clauseNum}>07</span>
                  <h3 className={styles.clauseTitle}>Your Privacy Rights</h3>
                </div>
                <p className={styles.clauseBody}>
                  Subject to applicable law, you have the right to request access to the personal
                  information we hold about you, request corrections to inaccurate details, withdraw
                  optional communication consent, or request deletion of non-statutory records once
                  your stay and billing obligations are settled.
                </p>
              </article>

              <article id="grievance-contact" className={styles.policySection}>
                <div className={styles.policySectionHead}>
                  <span className={styles.clauseNum}>08</span>
                  <h3 className={styles.clauseTitle}>Grievance &amp; Privacy Contact</h3>
                </div>
                <p className={styles.clauseBody}>
                  If you have questions regarding this Privacy Policy or wish to exercise your data
                  rights, please write to{' '}
                  <a href="mailto:info@sambodhiretreat.com">info@sambodhiretreat.com</a> (Bodhgaya)
                  or{' '}
                  <a href="mailto:infodhanbad@sambodhiretreat.com">
                    infodhanbad@sambodhiretreat.com
                  </a>{' '}
                  (Dhanbad). Our guest relations team responds to privacy enquiries within 7
                  business days.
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
              Review our guest terms of stay or our cancellation and refund guidelines before
              confirming your reservation.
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
