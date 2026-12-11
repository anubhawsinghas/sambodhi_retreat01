import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Compass } from 'lucide-react';
import styles from './not-found.module.css';

export default function NotFound() {
  return (
    <main className={styles.page}>
      <div className={styles.backdropGlow} aria-hidden="true" />

      <section className={styles.shell} aria-labelledby="not-found-title">
        <div className={styles.content}>
          <div className={styles.codeBadge} aria-hidden="true">
            404
          </div>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span>404 — Page Not Found</span>
          </p>
          <h1 id="not-found-title" className={styles.title}>
            This path leads <em>beyond the grounds</em>
          </h1>
          <p className={styles.lead}>
            The page you requested may have moved or no longer exists. Return to the main
            sanctuary or step directly into one of our two estates in Bihar and Jharkhand.
          </p>

          <div className={styles.actions}>
            <Link href="/" className={styles.btnPrimary}>
              <ArrowLeft size={16} />
              <span>Return Home</span>
            </Link>
            <Link href="/book" className={styles.btnSecondary}>
              <Compass size={16} />
              <span>Book a Stay</span>
            </Link>
            <Link href="/contact" className={styles.btnSecondary}>
              <span>Contact Concierge</span>
            </Link>
          </div>

          <div className={styles.divider} aria-hidden="true" />

          <div className={styles.quickLinksLabel}>Explore Our Destinations</div>
          <div className={styles.destinationsGrid}>
            <Link href="/bodhgaya" className={styles.destinationCard}>
              <span className={styles.destinationTitle}>
                <span>Sambodhi Bodhgaya</span>
                <ArrowUpRight size={15} />
              </span>
              <span className={styles.destinationSub}>
                Heritage rooms, gardens &amp; mindful retreats in Bihar
              </span>
            </Link>
            <Link href="/dhanbad" className={styles.destinationCard}>
              <span className={styles.destinationTitle}>
                <span>Sambodhi Dhanbad</span>
                <ArrowUpRight size={15} />
              </span>
              <span className={styles.destinationSub}>
                Luxury stays, lawns &amp; grand celebrations in Jharkhand
              </span>
            </Link>
          </div>
        </div>

        <div className={styles.mediaCard}>
          <Image
            src="/images/shared/story-grounds-1.webp"
            alt="Sambodhi Retreat landscaped grounds"
            fill
            sizes="(max-width: 900px) 100vw, 420px"
            className={styles.mediaImg}
            priority
          />
          <div className={styles.mediaScrim} aria-hidden="true" />
          <div className={styles.mediaCaption}>
            <span className={styles.mediaCaptionEyebrow}>Sambodhi Retreat</span>
            <p className={styles.mediaCaptionText}>
              A stay designed around nature, stillness, and warm hospitality.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
