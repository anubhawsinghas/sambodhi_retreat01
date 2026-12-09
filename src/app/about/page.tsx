import Image from 'next/image';
import Link from 'next/link';
import { EditorialPageShell } from '@/components/legacy-home/EditorialPageShell';
import { LegacyBtnArrow, LegacyLongArrow } from '@/components/legacy-home/LegacyIcons';
import { buildMetadata } from '@/lib/seo';
import styles from './AboutPage.module.css';

export const metadata = buildMetadata({
  title: 'About Sambodhi Retreat',
  description:
    'Learn about Sambodhi Retreat across Bodhgaya, Bihar and Dhanbad, Jharkhand — peaceful stays, organic dining, and warm hospitality.',
  canonicalPath: '/about',
  ogImage: '/images/shared/story-grounds-1.webp',
});

const CURVE_TOP_PATH = 'M0,150 H1440 V28 C1230,22 1040,16 760,40 C480,64 300,150 0,150 Z';

const PILLARS = [
  {
    num: '01',
    title: 'Climate-Led Architecture',
    copy: 'From grass-clad cave cottages, pine pyramids, and igloos in Bodhgaya to elevated Tree Cottages and the Gol Building in Dhanbad.',
  },
  {
    num: '02',
    title: '10+ Years of Culinary Craft',
    copy: 'Organic produce runs through our restaurant kitchens and Bit & Bits Café — seasonal, unhurried, and freshly prepared.',
  },
  {
    num: '03',
    title: 'Grand Gatherings',
    copy: '50,000 sq. ft. International Convention Centres, soundproof conference halls, and sunlit celebration lawns for milestone events.',
  },
  {
    num: '04',
    title: 'Two Sanctuaries',
    copy: 'Connected hospitality across Hathiyar in Bodhgaya, Bihar and Uttrayan NH-2, Gobindpur in Dhanbad, Jharkhand.',
  },
];

export default function AboutPage() {
  return (
    <EditorialPageShell
      breadcrumbLabel="about"
      heroTitle={
        <>
          A Sanctuary of <em>Peace, Luxury</em> and Inner Awakening
        </>
      }
      heroTagline="Nature-led architecture, organic cuisine, and attentive hospitality across Bodhgaya, Bihar and Dhanbad, Jharkhand."
      heroImage="/images/shared/story-grounds-1.webp"
      heroImageAlt="Lawns and cottages at Sambodhi Retreat"
      bookingHref="/book"
    >
      {/* Section 1: Brand Philosophy & Collage */}
      <section className={styles.introSection}>
        <div className={styles.wrap}>
          <div className={styles.introGrid}>
            <div className={styles.collage}>
              <div className={styles.mainFrame} data-cursor-label="Sambodhi Grounds">
                <Image
                  src="/images/shared/story-grounds-1.webp"
                  alt="Tree-lined garden pathway and cottages at Sambodhi Retreat"
                  fill
                  sizes="(max-width: 960px) 100vw, 44vw"
                  className={styles.coverImg}
                />
              </div>
              <div className={styles.insetFrame} data-cursor-label="Evening Architecture">
                <Image
                  src="/images/bodhgaya/destination.webp"
                  alt="Illuminated courtyard and retreat architecture at dusk"
                  fill
                  sizes="(max-width: 960px) 48vw, 22vw"
                  className={styles.coverImg}
                />
              </div>
            </div>

            <div>
              <p className={styles.eyebrow}>
                <span className={styles.eyebrowDot} aria-hidden="true" />
                <span>Our Story</span>
              </p>
              <h2 className={styles.heading}>
                A Place to Pause, <em>Reconnect &amp; Renew</em>
              </h2>
              <p className={styles.lede}>
                Designed around nature rather than apart from it.
              </p>
              <p className={styles.body}>
                In Bodhgaya, every building on the Hathiyar estate is a distinct response to the
                local climate — from grass-clad cave cottages facing the swimming pool and the
                river Falgu to pine-panelled pyramid cottages, thermally insulated igloo houses,
                and stilt-built timber cottages.
              </p>
              <p className={styles.body}>
                Extending that same stillness into Jharkhand, Sambodhi Retreat Dhanbad pairs
                elevated Tree Cottages, Honeymoon Cottages, and the circular Gol Building with
                Bit &amp; Bits Café and expansive convention halls along Uttrayan NH-2 in Gobindpur.
              </p>

              <div className={styles.ctaRow}>
                <Link href="/book" className={styles.btnPrimary}>
                  <span>Book a Stay</span>
                  <LegacyBtnArrow />
                </Link>
                <Link href="/blog" className={styles.btnGhost}>
                  <span>Read Our Stories</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Sage Pillars Band */}
      <section className={styles.pillarsSection} aria-labelledby="pillars-heading">
        <div className={`${styles.curveTop} ${styles.curveCream}`} aria-hidden="true">
          <svg viewBox="0 0 1440 150" preserveAspectRatio="none">
            <path d={CURVE_TOP_PATH} />
          </svg>
        </div>

        <div className={styles.wrap}>
          <div className={styles.pillarsHeader}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              <span>The Sambodhi Ethos</span>
            </p>
            <h2 id="pillars-heading" className={styles.heading}>
              Four Pillars of <em>Unhurried Hospitality</em>
            </h2>
          </div>

          <div className={styles.pillarsGrid}>
            {PILLARS.map((pillar) => (
              <article key={pillar.num} className={styles.pillarCard}>
                <span className={styles.pillarNum}>{pillar.num}</span>
                <h3 className={styles.pillarTitle}>{pillar.title}</h3>
                <p className={styles.pillarCopy}>{pillar.copy}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Two Retreats, One Hospitality Ethos */}
      <section className={styles.destSection} aria-labelledby="destinations-heading">
        <div className={`${styles.curveTop} ${styles.curveSage}`} aria-hidden="true">
          <svg viewBox="0 0 1440 150" preserveAspectRatio="none">
            <path d={CURVE_TOP_PATH} />
          </svg>
        </div>

        <div className={styles.wrap}>
          <div className={styles.destHeader}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              <span>Our Destinations</span>
            </p>
            <h2 id="destinations-heading" className={styles.destHeading}>
              Two Retreats, <em>One Hospitality Ethos</em>
            </h2>
          </div>

          <div className={styles.destGrid}>
            <article className={styles.destCard}>
              <div className={styles.destMedia} data-cursor-label="Bodhgaya Estate">
                <Image
                  src="/images/bodhgaya/hero-main.webp"
                  alt="Sambodhi Retreat Bodhgaya"
                  fill
                  sizes="(max-width: 900px) 100vw, 46vw"
                  className={styles.coverImg}
                />
              </div>
              <div className={styles.destBody}>
                <p className={styles.destLoc}>Hathiyar · Bodhgaya · Bihar</p>
                <h3 className={styles.destTitle}>Sambodhi Retreat Bodhgaya</h3>
                <p className={styles.destDesc}>
                  Sixty rooms across seven architectural forms beside the river Falgu, with an
                  international convention centre, wellness pool, and organic dining.
                </p>
                <p className={styles.destMeta}>
                  Hathiyar, Bodhgaya, Gaya, Bihar — 824231 &middot; +91 74885 35210 &middot; Rooms
                  from ₹3,000/night
                </p>
                <div className={styles.destActions}>
                  <Link href="/bodhgaya" className={styles.btnLight}>
                    <span>Explore Bodhgaya</span>
                    <LegacyLongArrow />
                  </Link>
                  <Link href="/book?property=bodhgaya" className={styles.btnGold}>
                    <span>Book Bodhgaya</span>
                  </Link>
                </div>
              </div>
            </article>

            <article className={styles.destCard}>
              <div className={styles.destMedia} data-cursor-label="Dhanbad Estate">
                <Image
                  src="/images/dhanbad/hero-home.webp"
                  alt="Sambodhi Retreat Dhanbad"
                  fill
                  sizes="(max-width: 900px) 100vw, 46vw"
                  className={styles.coverImg}
                />
              </div>
              <div className={styles.destBody}>
                <p className={styles.destLoc}>Gobindpur · Dhanbad · Jharkhand</p>
                <h3 className={styles.destTitle}>Sambodhi Retreat Dhanbad</h3>
                <p className={styles.destDesc}>
                  Tree Cottages, Honeymoon Cottages, Gol Building, Sweet Rooms, Buddha Heights,
                  Bit &amp; Bits Café, and grand celebration venues in Jealgora.
                </p>
                <p className={styles.destMeta}>
                  Uttrayan NH-2, Jealgora, Gobindpur, Dhanbad — 828109 &middot; +91 72800 23024
                  &middot; Rooms from ₹3,000/night
                </p>
                <div className={styles.destActions}>
                  <Link href="/dhanbad" className={styles.btnLight}>
                    <span>Explore Dhanbad</span>
                    <LegacyLongArrow />
                  </Link>
                  <Link href="/book?property=dhanbad" className={styles.btnGold}>
                    <span>Book Dhanbad</span>
                  </Link>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </EditorialPageShell>
  );
}
