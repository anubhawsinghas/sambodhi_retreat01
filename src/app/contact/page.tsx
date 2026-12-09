import Link from 'next/link';
import { EditorialPageShell } from '@/components/legacy-home/EditorialPageShell';
import { LegacyBtnArrow } from '@/components/legacy-home/LegacyIcons';
import { EnquiryForm } from '@/components/shared/EnquiryForm';
import { buildMetadata } from '@/lib/seo';
import styles from './ContactPage.module.css';

export const metadata = buildMetadata({
  title: 'Begin Your Journey — Contact Sambodhi Retreat',
  description:
    'Contact Sambodhi Retreat Bodhgaya (+91 74885 35210) or Sambodhi Retreat Dhanbad (+91 72800 23024) for enquiries, events, and reservations.',
  canonicalPath: '/contact',
  ogImage: '/images/legacy/gallary/33.webp',
});

const CURVE_TOP_PATH = 'M0,150 H1440 V28 C1230,22 1040,16 760,40 C480,64 300,150 0,150 Z';

export default function ContactPage() {
  return (
    <EditorialPageShell
      breadcrumbLabel="contact"
      heroTitle={
        <>
          Begin Your <em>Journey</em>
        </>
      }
      heroTagline="Direct reservations, event planning, and arrival assistance for Bodhgaya and Dhanbad."
      heroImage="/images/legacy/gallary/33.webp"
      heroImageAlt="Sambodhi Retreat grounds"
      bookingHref="/book"
    >
      <section className={styles.contactSection}>
        <div className={styles.wrap}>
          <div className={styles.grid}>
            <div className={styles.formCard}>
              <p className={styles.eyebrow}>
                <span className={styles.eyebrowDot} aria-hidden="true" />
                <span>Direct Enquiries</span>
              </p>
              <h2 className={styles.heading}>
                Tell us <em>what you need</em>
              </h2>
              <p className={styles.lede}>
                Rooms, a venue, a menu, or a celebration date &mdash; whichever destination you
                are planning for, our reservations desk will pick it up.
              </p>
              <EnquiryForm />
            </div>

            <div className={styles.desksStack}>
              <article className={styles.deskCard}>
                <p className={styles.eyebrow}>
                  <span className={styles.eyebrowDot} aria-hidden="true" />
                  <span>Bodhgaya · Bihar</span>
                </p>
                <h3 className={styles.deskTitle}>Sambodhi Retreat Bodhgaya</h3>
                <ul className={styles.infoList}>
                  <li>
                    <span className={styles.infoK}>Phone</span>
                    <span className={styles.infoV}>
                      <a href="tel:+917488535210">+91 74885 35210</a>
                      <br />
                      <a href="tel:+917488535208">+91 74885 35208</a>
                    </span>
                  </li>
                  <li>
                    <span className={styles.infoK}>Email</span>
                    <span className={styles.infoV}>
                      <a href="mailto:info@sambodhiretreat.com">info@sambodhiretreat.com</a>
                    </span>
                  </li>
                  <li>
                    <span className={styles.infoK}>Address</span>
                    <span className={styles.infoV}>
                      Hathiyar, Bodhgaya, Gaya, Bihar &mdash; 824231, India
                    </span>
                  </li>
                  <li>
                    <span className={styles.infoK}>Rates</span>
                    <span className={styles.infoV}>Rooms from &#8377;3,000 per night</span>
                  </li>
                </ul>
                <div className={styles.btnRow}>
                  <Link className={styles.btnPrimary} href="/book?property=bodhgaya">
                    <span>Book Bodhgaya</span>
                    <LegacyBtnArrow />
                  </Link>
                </div>
              </article>

              <article className={styles.deskCard}>
                <p className={styles.eyebrow}>
                  <span className={styles.eyebrowDot} aria-hidden="true" />
                  <span>Dhanbad · Jharkhand</span>
                </p>
                <h3 className={styles.deskTitle}>Sambodhi Retreat Dhanbad</h3>
                <ul className={styles.infoList}>
                  <li>
                    <span className={styles.infoK}>Phone</span>
                    <span className={styles.infoV}>
                      <a href="tel:+917280023024">+91 72800 23024</a>
                      <br />
                      <a href="tel:+917280023023">+91 72800 23023</a>
                    </span>
                  </li>
                  <li>
                    <span className={styles.infoK}>Email</span>
                    <span className={styles.infoV}>
                      <a href="mailto:infodhanbad@sambodhiretreat.com">
                        infodhanbad@sambodhiretreat.com
                      </a>
                    </span>
                  </li>
                  <li>
                    <span className={styles.infoK}>Address</span>
                    <span className={styles.infoV}>
                      Uttrayan NH-2, Jealgora, Gobindpur, Dhanbad, Jharkhand &mdash; 828109, India
                    </span>
                  </li>
                  <li>
                    <span className={styles.infoK}>Rates</span>
                    <span className={styles.infoV}>Rooms from &#8377;3,000 per night</span>
                  </li>
                </ul>
                <div className={styles.btnRow}>
                  <Link className={styles.btnPrimary} href="/book?property=dhanbad">
                    <span>Book Dhanbad</span>
                    <LegacyBtnArrow />
                  </Link>
                </div>
              </article>
            </div>
          </div>

          <div className={styles.mapWrap}>
            <iframe
              className={styles.mapFrame}
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3625.427143317658!2d84.99642021499922!3d24.677839184140325!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f32c5b581fca2b%3A0x7ffce0110e9335bb!2sSambodhi%20Retreat!5e0!3m2!1sen!2sin!4v1605515197115!5m2!1sen!2sin"
              title="Map showing Sambodhi Retreat"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section className={styles.arrivalSection} aria-labelledby="arrival-heading">
        <div className={`${styles.curveTop} ${styles.curveCream}`} aria-hidden="true">
          <svg viewBox="0 0 1440 150" preserveAspectRatio="none">
            <path d={CURVE_TOP_PATH} />
          </svg>
        </div>

        <div className={styles.wrap}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span>Getting Here</span>
          </p>
          <h2 id="arrival-heading" className={styles.arrivalHeading} style={{ marginBottom: '2rem' }}>
            From the Station <em>and the Airport</em>
          </h2>

          <div className={styles.routesGrid}>
            <div className={styles.routeCard}>
              <p className={styles.routePlace}>Bodhgaya · Bihar</p>
              <p className={styles.routeText}>
                About 16.4 km from Gaya Junction (~40 minutes via the Gaya&ndash;Bodhgaya Road)
                and 15.0 km from Gaya Airport.
              </p>
            </div>
            <div className={styles.routeCard}>
              <p className={styles.routePlace}>Dhanbad · Jharkhand</p>
              <p className={styles.routeText}>
                About 13.2&ndash;14.95 km from Dhanbad Junction (~40 minutes via the
                Dhanbad&ndash;Gobindpur Road) and ~89 km from Kazi Nazrul Islam Airport
                (Durgapur - RDP).
              </p>
            </div>
          </div>
        </div>
      </section>
    </EditorialPageShell>
  );
}
