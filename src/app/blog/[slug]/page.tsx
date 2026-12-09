import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { EditorialPageShell } from '@/components/legacy-home/EditorialPageShell';
import { LegacyBtnArrow, LegacyLongArrow } from '@/components/legacy-home/LegacyIcons';
import { BLOG_POSTS } from '@/data/blog/posts';
import { SITE_URL } from '@/lib/constants';
import { buildMetadata } from '@/lib/seo';
import styles from '../BlogPage.module.css';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

const CURVE_TOP_PATH = 'M0,150 H1440 V28 C1230,22 1040,16 760,40 C480,64 300,150 0,150 Z';

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) {
    return buildMetadata({
      title: 'Article Not Found — Sambodhi Retreat',
      description: 'The requested article could not be found.',
      canonicalPath: `/blog/${slug}`,
      noIndex: true,
    });
  }
  return buildMetadata(post.seo);
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = BLOG_POSTS.find((p) => p.slug === slug);
  if (!post) {
    notFound();
  }

  const related = BLOG_POSTS.filter(
    (p) => p.slug !== post.slug && p.tags.some((t) => post.tags.includes(t))
  ).slice(0, 3);

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    url: `${SITE_URL}/blog/${post.slug}`,
  };

  return (
    <EditorialPageShell
      breadcrumbLabel="story"
      heroTitle={post.title}
      heroTagline={post.excerpt}
      heroImage={post.coverImage.src}
      heroImageAlt={post.coverImage.alt}
      bookingHref="/book?property=bodhgaya"
    >
      <section className={styles.articleSection}>
        <div className={styles.articleInner}>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
          />

          <div className={styles.tagsRow}>
            {post.tags.map((tag) => (
              <span key={tag} className={styles.tagChip}>
                {tag}
              </span>
            ))}
          </div>

          <p className={styles.articleLead}>{post.excerpt}</p>

          <p className={styles.body}>
            Sambodhi Retreat welcomes guests across Bodhgaya, Bihar and Dhanbad, Jharkhand for
            restorative stays, seasonal organic dining, and milestone celebrations surrounded by
            quiet greenery.
          </p>

          <div className={styles.articleActions}>
            <Link className={styles.btnPrimary} href="/book?property=bodhgaya">
              <span>Book Your Stay</span>
              <LegacyBtnArrow />
            </Link>
            <Link className={styles.btnGhost} href="/blog">
              <span>All Stories</span>
            </Link>
            <Link className={styles.btnGhost} href="/contact">
              <span>Contact Desk</span>
            </Link>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className={styles.gridSection} aria-labelledby="related-heading">
          <div className={`${styles.curveTop} ${styles.curveCream}`} aria-hidden="true">
            <svg viewBox="0 0 1440 150" preserveAspectRatio="none">
              <path d={CURVE_TOP_PATH} />
            </svg>
          </div>

          <div className={styles.wrap}>
            <div className={styles.gridHeader}>
              <p className={styles.eyebrow}>
                <span className={styles.eyebrowDot} aria-hidden="true" />
                <span>Continue Reading</span>
              </p>
              <h2 id="related-heading" className={styles.heading}>
                Related <em>Stories</em>
              </h2>
            </div>

            <div className={styles.storiesGrid}>
              {related.map((item) => (
                <Link key={item.slug} className={styles.storyCard} href={`/blog/${item.slug}`}>
                  <div className={styles.cardMedia} data-cursor-label="Read Story">
                    <Image
                      src={item.coverImage.src}
                      alt={item.coverImage.alt}
                      fill
                      sizes="(max-width: 680px) 100vw, 33vw"
                      className={styles.coverImg}
                    />
                  </div>
                  <div className={styles.cardBody}>
                    <h3 className={styles.cardTitle}>{item.title}</h3>
                    <p className={styles.cardExcerpt}>{item.excerpt}</p>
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
      )}
    </EditorialPageShell>
  );
}
