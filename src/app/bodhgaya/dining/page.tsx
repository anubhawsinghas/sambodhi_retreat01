import Image from 'next/image';
import Link from 'next/link';
import styles from '@/components/legacy-home/DiningPages.module.css';
import { EditorialPageShell } from '@/components/legacy-home/EditorialPageShell';
import { LegacyBtnArrow } from '@/components/legacy-home/LegacyIcons';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Dining — Sambodhi Retreat Bodhgaya',
  description:
    'Fresh organic ingredients and ten+ years of culinary experience at Sambodhi Retreat Bodhgaya.',
  canonicalPath: '/bodhgaya/dining',
  ogImage: '/images/bodhgaya/dining/dining-banner.webp',
});

const CURVE_TOP_PATH = 'M0,150 H1440 V28 C1230,22 1040,16 760,40 C480,64 300,150 0,150 Z';

export default function BodhgayaDiningPage() {
  return (
    <EditorialPageShell
      breadcrumbLabel="dining"
      heroTitle={
        <>
          A Taste of <em>Sambodhi</em>
        </>
      }
      heroTagline="A menu unlike any other on the property, served in a room that never tips into formality."
      heroImage="/images/bodhgaya/dining/dining-banner.webp"
      heroImageAlt="The restaurant at Sambodhi Retreat Bodhgaya"
      bookingHref="/book?property=bodhgaya"
    >
      {/* Section 1: The Restaurant + Culinary Duo */}
      <section className={styles.lightSection}>
        <div className={styles.wrap}>
          <div className={styles.split}>
            <div
              className={`${styles.frame} ${styles.framePortrait}`}
              data-cursor-label="The Restaurant"
            >
              <Image
                src="/images/bodhgaya/dining/dining-banner.webp"
                alt="The restaurant at Sambodhi Retreat"
                fill
                sizes="(max-width: 960px) 100vw, 48vw"
                className={styles.coverImg}
              />
            </div>

            <div>
              <p className={styles.eyebrow}>
                <span className={styles.eyebrowDot} aria-hidden="true" />
                <span>The Restaurant</span>
              </p>
              <h2 className={styles.heading}>
                The freshest ingredients, <em>expertly prepared</em>
              </h2>
              <p className={styles.lede}>An experience for the senses.</p>
              <p className={styles.body}>
                More than ten years of food and beverage experience sit behind this kitchen, in a
                room that stays professional without ever tipping into formality.
              </p>
              <p className={styles.body}>
                The chef and his team built a menu unlike any other on the property. Eating here
                runs as a sequence of carefully executed dishes rather than a list of options
                &mdash; curiosity, discovery and a little adventure, in that order.
              </p>
            </div>
          </div>

          <div className={styles.duoGrid}>
            <div className={styles.frame} data-cursor-label="Organic Kitchen">
              <Image
                src="/images/bodhgaya/dining/food.webp"
                alt="Dining room dishes at the resort"
                fill
                sizes="(max-width: 720px) 100vw, 48vw"
                className={styles.coverImg}
              />
            </div>
            <div className={styles.frame} data-cursor-label="Table Refreshments">
              <Image
                src="/images/bodhgaya/dining/coffee.webp"
                alt="Table setting and refreshments at the restaurant"
                fill
                sizes="(max-width: 720px) 100vw, 48vw"
                className={styles.coverImg}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Fine Dining Choices */}
      <section className={styles.greenSection}>
        <div className={`${styles.curveTop} ${styles.curveCream}`} aria-hidden="true">
          <svg viewBox="0 0 1440 150" preserveAspectRatio="none">
            <path d={CURVE_TOP_PATH} />
          </svg>
        </div>

        <div className={styles.wrap}>
          <div className={styles.split}>
            <div>
              <p className={styles.eyebrow}>
                <span className={styles.eyebrowDot} aria-hidden="true" />
                <span>Fine Dining Choices</span>
              </p>
              <h2 className={styles.heading}>
                Nothing warmer than <em>a long family dinner</em>
              </h2>
              <p className={styles.body}>
                A wide range of dishes, cooked well and served in a room worth sitting in. Organic
                produce runs through the menu, as it does through the rest of the estate.
              </p>
              <div className={styles.notice} style={{ marginTop: '1.5rem' }}>
                Sample menus are marked as coming soon by the resort. View our on-site dining
                menu status page or contact our dining desk for current offerings.
              </div>
              <div className={styles.actionsRow}>
                <Link className={styles.btnGold} href="/bodhgaya/dining/menu">
                  <span>View the Live Menu</span>
                  <LegacyBtnArrow />
                </Link>
                <Link className={styles.btnLight} href="/book?property=bodhgaya">
                  <span>Book a Stay</span>
                </Link>
              </div>
            </div>

            <div
              className={`${styles.frame} ${styles.framePortrait}`}
              data-cursor-label="Evening Dining"
            >
              <Image
                src="/images/legacy/IMG_2176.webp"
                alt="Dining at Sambodhi Retreat"
                fill
                sizes="(max-width: 960px) 100vw, 48vw"
                className={styles.coverImg}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Dining Terrace Panorama */}
      <section className={styles.sageSection}>
        <div className={`${styles.curveTop} ${styles.curveGreen}`} aria-hidden="true">
          <svg viewBox="0 0 1440 150" preserveAspectRatio="none">
            <path d={CURVE_TOP_PATH} />
          </svg>
        </div>

        <div className={styles.wrap}>
          <div
            className={`${styles.frame} ${styles.framePano}`}
            data-cursor-label="Dining Terrace"
          >
            <Image
              src="/images/bodhgaya/dining/dinner.webp"
              alt="The dining terrace"
              fill
              sizes="100vw"
              className={styles.coverImg}
            />
          </div>
        </div>
      </section>
    </EditorialPageShell>
  );
}
