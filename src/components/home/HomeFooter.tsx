'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { NewsletterForm } from '@/components/shared/NewsletterForm';
import { BRAND } from '@/data/brand';
import { useLiveContent } from '@/lib/use-live-content';
import styles from './HomeFooter.module.css';

export function HomeFooter() {
  const year = new Date().getFullYear();
  const liveContent = useLiveContent();
  const bgProp = liveContent?.properties.find((p) => p.slug === 'bodhgaya');
  const dhProp = liveContent?.properties.find((p) => p.slug === 'dhanbad');
  const bgPhone = bgProp?.contact.phones[0] || '+91 74885 35210';
  const bgEmail = bgProp?.contact.emails[0] || 'info@sambodhiretreat.com';
  const dhPhone = dhProp?.contact.phones[0] || '+91 72800 23024';
  const dhEmail = dhProp?.contact.emails[0] || 'infodhanbad@sambodhiretreat.com';
  const bgAddress = bgProp?.contact.address || 'Hathiyar, Bodhgaya, Bihar 824231';
  const dhAddress =
    dhProp?.contact.address || 'Uttrayan NH-2, Jealgora, Gobindpur, Dhanbad 828109';

  return (
    <footer className={styles.footer}>
      {/* Top landscape illustration horizon */}
      <div className={styles.horizon} aria-hidden="true">
        <Image
          src="/images/footer.webp"
          alt=""
          width={1024}
          height={300}
          sizes="100vw"
          className={styles.horizonImg}
        />
        <div className={styles.horizonFade} />
      </div>

      <div className={styles.body}>
        <div className={styles.inner}>
          <div className={styles.grid}>
            {/* Left Column: Navigation Links & Emblem */}
            <div className={styles.leftCol}>
              <nav aria-label="Footer Navigation" className={styles.navList}>
                <Link href="/about" className={styles.navLink}>
                  About Us
                </Link>
                <Link href="/bodhgaya" className={styles.navLink}>
                  Sambodhi Bodhgaya
                </Link>
                <Link href="/dhanbad" className={styles.navLink}>
                  Sambodhi Dhanbad
                </Link>
                <Link href="/bodhgaya/gallery" className={styles.navLink}>
                  Gallery
                </Link>
                <Link href="/blog" className={styles.navLink}>
                  Blog
                </Link>
                <Link href="/contact" className={styles.navLink}>
                  Contact
                </Link>
                <Link href="/book" className={styles.navLink}>
                  Book a Stay
                </Link>
              </nav>

              <div className={styles.brandMark}>
                <Image
                  src="/images/logo.webp"
                  alt="Sambodhi Retreat"
                  width={42}
                  height={42}
                  className={styles.brandLogo}
                />
                <span className={styles.brandTagline}>
                  Where stillness meets hospitality.
                </span>
              </div>
            </div>

            {/* Center Column: Newsletter Signup */}
            <div className={styles.centerCol}>
              <h2 className={styles.updatesTitle}>Get Updates</h2>
              <p className={styles.updatesSub}>
                Subscribe to our newsletter to receive updates and seasonal notes.
              </p>
              <div className={styles.newsletterWrap}>
                <NewsletterForm />
              </div>
            </div>

            {/* Right Column: Contact & Verified Locations */}
            <div className={styles.rightCol}>
              <Link href="/contact" className={styles.messageCta}>
                <span>Send Us A Message</span>
                <ArrowRight size={15} aria-hidden="true" />
              </Link>

              <div className={styles.contactBlock}>
                <p>
                  <a
                    href={`tel:${bgPhone.replace(/\s+/g, '')}`}
                    className={styles.contactLink}
                  >
                    {bgPhone}
                  </a>{' '}
                  <span className={styles.contactTag}>(Bodhgaya)</span>
                </p>
                <p>
                  <a
                    href={`tel:${dhPhone.replace(/\s+/g, '')}`}
                    className={styles.contactLink}
                  >
                    {dhPhone}
                  </a>{' '}
                  <span className={styles.contactTag}>(Dhanbad)</span>
                </p>
              </div>

              <div className={styles.contactBlock}>
                <p>
                  <a href={`mailto:${bgEmail}`} className={styles.contactLink}>
                    {bgEmail}
                  </a>
                </p>
                <p>
                  <a href={`mailto:${dhEmail}`} className={styles.contactLink}>
                    {dhEmail}
                  </a>
                </p>
              </div>

              <div className={styles.addressBlock}>
                <p>{bgAddress}</p>
                <p>{dhAddress}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className={styles.bottomBar}>
        <div className={styles.bottomInner}>
          <p>
            &copy; {year} {BRAND.name}. All Rights Reserved.
          </p>
          <div className={styles.legalLinks}>
            <Link href={BRAND.legalRoutes.privacyPolicy} className={styles.legalLink}>
              Privacy Policy
            </Link>
            <Link href={BRAND.legalRoutes.terms} className={styles.legalLink}>
              Terms &amp; Conditions
            </Link>
            <Link
              href={BRAND.legalRoutes.cancellationRefunds}
              className={styles.legalLink}
            >
              Cancellation &amp; Refunds
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
