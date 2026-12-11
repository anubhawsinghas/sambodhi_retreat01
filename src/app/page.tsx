import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Flower2,
  Landmark,
  Leaf,
  Mail,
  MapPin,
  Mountain,
  Phone,
} from 'lucide-react';
import { HomeEnquiryForm } from '@/components/home/HomeEnquiryForm';
import { HomeHeroSlideshow } from '@/components/home/HomeHeroSlideshow';
import { HomePetalOverlay } from '@/components/home/HomePetalOverlay';
import { HomeReveal } from '@/components/home/HomeReveal';
import { CustomCursor } from '@/components/legacy-home/CustomCursor';
import { buildMetadata } from '@/lib/seo';
import styles from './page.module.css';

const CURVE_BOWL_PATH = 'M0,150 H1440 V44 C1120,146 320,146 0,44 Z';

export const metadata = buildMetadata({
  title: 'Sambodhi Retreat: A Stay Designed Around Nature',
  description:
    'Explore Sambodhi Retreat destinations in Bodhgaya, Bihar and Dhanbad, Jharkhand. Peaceful stays, organic dining, and warm hospitality.',
  canonicalPath: '/',
  ogImage: '/images/bodhgaya/hero-main.webp',
});

export default function HomePage() {
  return (
    <main className={styles.main}>
      <CustomCursor />
      <HomePetalOverlay />

      {/* SECTION 1 — Hero Slideshow (preserved) */}
      <HomeHeroSlideshow />

      {/* SECTION 2 — Editorial Story */}
      <section className={styles.storySection} aria-labelledby="story-heading">
        <div className={styles.curveTopCream} aria-hidden="true">
          <svg viewBox="0 0 1440 150" preserveAspectRatio="none" className={styles.curveSvg}>
            <path d={CURVE_BOWL_PATH} />
          </svg>
        </div>

        <div className={styles.wmSprigCream} aria-hidden="true" />

        <div className={styles.container}>
          <div className={styles.storyGrid}>
            <HomeReveal
              delay={0.08}
              variant="clip-reveal"
              className={styles.storyMediaCol}
            >
              <div className={styles.archStage}>
                <div className={styles.archBackdrop} aria-hidden="true" />
                <div className={styles.archFrame} data-cursor-label="Sambodhi Grounds">
                  <Image
                    src="/images/shared/story-grounds-1.webp"
                    alt="Tree-lined garden pathway and cottages at Sambodhi Retreat"
                    fill
                    sizes="(max-width: 959px) 100vw, 44vw"
                    className={styles.coverImage}
                  />
                </div>

                <div className={styles.insetPortrait} data-cursor-label="Buddha Heritage">
                  <Image
                    src="/images/bodhgaya/gallery/buddha.webp"
                    alt="Sacred Buddha sculpture in peaceful surroundings near Sambodhi Retreat"
                    fill
                    sizes="(max-width: 959px) 42vw, 18vw"
                    className={styles.coverImage}
                  />
                </div>
              </div>
            </HomeReveal>

            <HomeReveal className={styles.storyCopy}>
              <p className={styles.eyebrowRow}>
                <span className={styles.eyebrowDot} aria-hidden="true" />
                <span className={styles.eyebrow}>01 &mdash; About Us</span>
              </p>

              <HomeReveal variant="text-reveal">
                <h2 id="story-heading" className={styles.sectionTitle}>
                  About <em>Sambodhi Retreat</em>
                </h2>
              </HomeReveal>

              <p className={styles.storyBody}>
                Nestled near Bodhgaya and extending to Dhanbad, Sambodhi Retreat
                is a serene haven where nature, comfort and mindfulness come
                together. Inspired by calm hospitality, we offer thoughtfully
                designed stays, peaceful surroundings and warm, attentive
                service.
              </p>

              <HomeReveal variant="stagger-children" delay={0.08}>
                <ul className={styles.pillarGrid} aria-label="Retreat highlights">
                  <li data-reveal-item className={styles.pillarCard}>
                    <span className={styles.pillarIcon} aria-hidden="true">
                      <Leaf size={18} strokeWidth={1.5} />
                    </span>
                    <span>Nature Stay</span>
                  </li>
                  <li data-reveal-item className={styles.pillarCard}>
                    <span className={styles.pillarIcon} aria-hidden="true">
                      <Flower2 size={18} strokeWidth={1.5} />
                    </span>
                    <span>Wellness &amp; Mindfulness</span>
                  </li>
                  <li data-reveal-item className={styles.pillarCard}>
                    <span className={styles.pillarIcon} aria-hidden="true">
                      <Landmark size={18} strokeWidth={1.5} />
                    </span>
                    <span>Close to Bodhgaya</span>
                  </li>
                  <li data-reveal-item className={styles.pillarCard}>
                    <span className={styles.pillarIcon} aria-hidden="true">
                      <Mountain size={18} strokeWidth={1.5} />
                    </span>
                    <span>Tranquil Environment</span>
                  </li>
                </ul>
              </HomeReveal>

              <div className={styles.storyActions}>
                <Link href="/about" className={styles.splitCta}>
                  <span className={styles.splitCtaLabel}>Discover Our Story</span>
                  <span className={styles.splitCtaIcon} aria-hidden="true">
                    <ArrowRight size={15} strokeWidth={1.7} />
                  </span>
                </Link>
              </div>
            </HomeReveal>
          </div>
        </div>
      </section>

      {/* SECTION 3 — Destinations Showcase (Dark Forest Green) */}
      <section
        id="discover"
        className={styles.discoverSection}
        aria-labelledby="discover-heading"
      >
        <div className={styles.curveTopGreen} aria-hidden="true">
          <svg viewBox="0 0 1440 150" preserveAspectRatio="none" className={styles.curveSvg}>
            <path d={CURVE_BOWL_PATH} />
          </svg>
        </div>

        <div className={styles.wmSprigGreen} aria-hidden="true" />

        <div className={styles.container}>
          <HomeReveal className={styles.discoverHeader}>
            <div className={styles.discoverHeadingCol}>
              <p className={styles.eyebrowRow}>
                <span className={styles.eyebrowDotGold} aria-hidden="true" />
                <span className={styles.eyebrowInverse}>02 &mdash; Our Locations</span>
              </p>
              <HomeReveal variant="text-reveal">
                <h2 id="discover-heading" className={styles.discoverTitle}>
                  Discover Our Retreat <em>Destinations</em>
                </h2>
              </HomeReveal>
            </div>
            <p className={styles.discoverLead}>
              Sambodhi Retreat welcomes you at two thoughtfully chosen
              locations, each offering a unique blend of spiritual heritage,
              natural beauty and modern comfort.
            </p>
          </HomeReveal>

          <div id="discover-cards" className={styles.destGrid}>
            {/* Card 01: Bodhgaya */}
            <HomeReveal variant="clip-reveal">
              <Link
                href="/bodhgaya"
                aria-label="Explore Bodhgaya"
                className={styles.destCardLink}
              >
                <article className={styles.destCard} data-cursor-label="Explore Bodhgaya">
                  <Image
                    src="/images/bodhgaya/destination.webp"
                    alt="Sambodhi Bodhgaya retreat grounds and architecture"
                    fill
                    sizes="(max-width: 767px) 100vw, 48vw"
                    className={styles.coverImage}
                  />
                  <div className={styles.destScrim} aria-hidden="true" />

                  <div className={styles.destCardInner}>
                    <div className={styles.destCardTop}>
                      <span className={styles.destBadge}>01 / Bodhgaya</span>
                      <span className={styles.destStatePill}>Bihar</span>
                    </div>

                    <div className={styles.destCardBottom}>
                      <div className={styles.destIconRing} aria-hidden="true">
                        <Flower2 size={20} strokeWidth={1.4} />
                      </div>
                      <h3 className={styles.destTitle}>Bodhgaya</h3>
                      <p className={styles.destSub}>The Land of Enlightenment</p>
                      <p className={styles.destNote}>
                        Sixty rooms &amp; cottages set between the Falgu river and
                        the Mahabodhi heritage corridor.
                      </p>
                      <span className={styles.destExploreLink}>
                        <span>Explore Bodhgaya</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            </HomeReveal>

            {/* Card 02: Dhanbad */}
            <HomeReveal delay={0.12} variant="clip-reveal">
              <Link
                href="/dhanbad"
                aria-label="Explore Dhanbad"
                className={styles.destCardLink}
              >
                <article className={styles.destCard} data-cursor-label="Explore Dhanbad">
                  <Image
                    src="/images/dhanbad/destination.webp"
                    alt="Sambodhi Dhanbad property exterior illuminated at dusk"
                    fill
                    sizes="(max-width: 767px) 100vw, 48vw"
                    className={styles.coverImage}
                  />
                  <div className={styles.destScrim} aria-hidden="true" />

                  <div className={styles.destCardInner}>
                    <div className={styles.destCardTop}>
                      <span className={styles.destBadge}>02 / Dhanbad</span>
                      <span className={styles.destStatePill}>Jharkhand</span>
                    </div>

                    <div className={styles.destCardBottom}>
                      <div className={styles.destIconRing} aria-hidden="true">
                        <Mountain size={20} strokeWidth={1.4} />
                      </div>
                      <h3 className={styles.destTitle}>Dhanbad</h3>
                      <p className={styles.destSub}>A Peaceful Urban Escape</p>
                      <p className={styles.destNote}>
                        Rooms, tree &amp; honeymoon cottages, Bit &amp; Bits
                        Café, and convention lawns in Jealgora, Dhanbad.
                      </p>
                      <span className={styles.destExploreLink}>
                        <span>Explore Dhanbad</span>
                        <ArrowRight size={15} aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </article>
              </Link>
            </HomeReveal>
          </div>
        </div>
      </section>

      {/* SECTION 4 — Contact & Direct Enquiry */}
      <section
        id="contact"
        className={styles.contactSection}
        aria-labelledby="contact-heading"
      >
        <div className={styles.curveTopCream} aria-hidden="true">
          <svg viewBox="0 0 1440 150" preserveAspectRatio="none" className={styles.curveSvg}>
            <path d={CURVE_BOWL_PATH} />
          </svg>
        </div>

        <div className={styles.container}>
          <div className={styles.contactGrid}>
            <HomeReveal className={styles.contactIntro}>
              <p className={styles.eyebrowRow}>
                <span className={styles.eyebrowDot} aria-hidden="true" />
                <span className={styles.eyebrow}>03 &mdash; Get in Touch</span>
              </p>

              <HomeReveal variant="text-reveal">
                <h2 id="contact-heading" className={styles.sectionTitle}>
                  Contact <em>Us</em>
                </h2>
              </HomeReveal>

              <p className={styles.contactCopy}>
                Have a question, a booking request, or a special inquiry?
                We&apos;d love to hear from you. Reach out to our hospitality
                team and we&apos;ll be happy to assist you.
              </p>

              <ul className={styles.contactLedger} aria-label="Direct contact details">
                <li className={styles.contactLedgerRow}>
                  <span className={styles.contactBadge} aria-hidden="true">
                    <Phone size={17} strokeWidth={1.6} />
                  </span>
                  <div className={styles.contactLedgerMeta}>
                    <span className={styles.contactDetailLabel}>Call Us</span>
                    <span className={styles.contactDetailValue}>
                      +91 74885 35210 &middot; +91 72800 23024
                    </span>
                  </div>
                </li>
                <li className={styles.contactLedgerRow}>
                  <span className={styles.contactBadge} aria-hidden="true">
                    <Mail size={17} strokeWidth={1.6} />
                  </span>
                  <div className={styles.contactLedgerMeta}>
                    <span className={styles.contactDetailLabel}>Email Us</span>
                    <span className={styles.contactDetailValue}>
                      info@sambodhiretreat.com
                    </span>
                  </div>
                </li>
                <li className={styles.contactLedgerRow}>
                  <span className={styles.contactBadge} aria-hidden="true">
                    <MapPin size={17} strokeWidth={1.6} />
                  </span>
                  <div className={styles.contactLedgerMeta}>
                    <span className={styles.contactDetailLabel}>Our Locations</span>
                    <span className={styles.contactDetailValue}>
                      Bodhgaya, Bihar | Dhanbad, Jharkhand
                    </span>
                  </div>
                </li>
              </ul>
            </HomeReveal>

            <HomeReveal
              delay={0.1}
              variant="clip-reveal"
              className={styles.contactFormWrap}
            >
              <div className={styles.contactCard}>
                <div className={styles.contactFormSide}>
                  <HomeEnquiryForm />
                </div>
                <div className={styles.contactCardMedia} aria-hidden="true">
                  <Image
                    src="/images/bodhgaya/gallery/nature.webp"
                    alt=""
                    fill
                    sizes="(max-width: 959px) 0px, 26vw"
                    className={styles.coverImage}
                  />
                  <div className={styles.contactMediaFade} />
                </div>
              </div>
            </HomeReveal>
          </div>
        </div>
      </section>
    </main>
  );
}
