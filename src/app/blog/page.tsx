import Image from 'next/image';
import Link from 'next/link';
import { EditorialPageShell } from '@/components/legacy-home/EditorialPageShell';
import { LegacyLongArrow } from '@/components/legacy-home/LegacyIcons';
import { BLOG_POSTS } from '@/data/blog/posts';
import { buildMetadata } from '@/lib/seo';
import styles from './BlogPage.module.css';

export const metadata = buildMetadata({
  title: 'Stories from Sambodhi — Blog',
  description:
    'Weddings, organic food, places to visit in Bodh Gaya, and stories from Sambodhi Retreat.',
  canonicalPath: '/blog',
  ogImage: '/images/legacy/stay_ground2.webp',
});

const CURVE_TOP_PATH = 'M0,150 H1440 V28 C1230,22 1040,16 760,40 C480,64 300,150 0,150 Z';

export default function BlogPage() {
  const featured = BLOG_POSTS[0];

  return (
    <EditorialPageShell
      breadcrumbLabel="blog"
      heroTitle={
        <>
          Stories from <em>Sambodhi</em>
        </>
      }
      heroTagline="Weddings, organic cuisine, the heritage around us, and notes for guests before they arrive."
      heroImage="/images/legacy/stay_ground2.webp"
      heroImageAlt="Lush garden pathways and retreat grounds at Sambodhi Retreat"
      bookingHref="/book"
    >
      {/* Featured Story */}
      <section className={styles.featuredSection}>
        <div className={styles.wrap}>
          {featured && (
            <article className={styles.featuredGrid}>
              <div className={styles.featuredFrame} data-cursor-label="Featured Story">
                <Image
                  src="/images/legacy/weeding-event1.webp"
                  alt="Weddings at Sambodhi Retreat"
                  fill
                  sizes="(max-width: 960px) 100vw, 52vw"
                  className={styles.coverImg}
                />
              </div>

              <div>
                <p className={styles.eyebrow}>
                  <span className={styles.eyebrowDot} aria-hidden="true" />
                  <span>Featured Story</span>
                </p>
                <h2 className={styles.heading}>
                  {featured.title}
                </h2>
                <p className={styles.body}>{featured.excerpt}</p>
                <Link className={styles.btnPrimary} href={`/blog/${featured.slug}`}>
                  <span>Read Article</span>
                  <LegacyLongArrow />
                </Link>
              </div>
            </article>
          )}
        </div>
      </section>

      {/* All Stories Grid */}
      <section className={styles.gridSection} aria-labelledby="all-stories-heading">
        <div className={`${styles.curveTop} ${styles.curveCream}`} aria-hidden="true">
          <svg viewBox="0 0 1440 150" preserveAspectRatio="none">
            <path d={CURVE_TOP_PATH} />
          </svg>
        </div>

        <div className={styles.wrap}>
          <div className={styles.gridHeader}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              <span>The Journal</span>
            </p>
            <h2 id="all-stories-heading" className={styles.heading}>
              Notes on <em>Stillness, Food &amp; Gatherings</em>
            </h2>
          </div>

          <div className={styles.storiesGrid}>
            {BLOG_POSTS.map((post) => (
              <Link key={post.slug} className={styles.storyCard} href={`/blog/${post.slug}`}>
                <div className={styles.cardMedia} data-cursor-label="Read Story">
                  <Image
                    src={post.coverImage.src}
                    alt={post.coverImage.alt}
                    fill
                    sizes="(max-width: 680px) 100vw, (max-width: 1080px) 50vw, 33vw"
                    className={styles.coverImg}
                  />
                </div>
                <div className={styles.cardBody}>
                  <div className={styles.tagsRow}>
                    {post.tags.map((tag) => (
                      <span key={tag} className={styles.tagChip}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className={styles.cardTitle}>{post.title}</h3>
                  <p className={styles.cardExcerpt}>{post.excerpt}</p>
                  <span className={styles.readMore}>
                    <span>Read Story</span>
                    <LegacyLongArrow />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </EditorialPageShell>
  );
}
