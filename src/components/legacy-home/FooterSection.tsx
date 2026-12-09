'use client';

import Image from 'next/image';
import Link from 'next/link';
import { NewsletterForm } from '@/components/shared/NewsletterForm';
import type { LegacyPropertyHomeConfig } from '@/data/properties/legacy-home';
import { LegacyBtnArrow } from './LegacyIcons';
import styles from './FooterSection.module.css';

export interface FooterSectionProps {
  config: LegacyPropertyHomeConfig;
}

export function FooterSection({ config }: FooterSectionProps) {
  return (
    <footer className={styles.footer} aria-label={`${config.propertyTitle} footer`}>
      <span className={styles.wmLeaf} aria-hidden="true" />
      <span className={styles.wmBranch} aria-hidden="true" />

      <div className={styles.inner}>
        {/* Pre-Footer Reservation Invitation Band */}
        <div className={styles.inviteBand}>
          <div className={styles.inviteCopy}>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              <span>Begin Your Stay</span>
            </p>
            <h2 className={styles.inviteHeading}>
              Return to <em>Stillness</em>
            </h2>
          </div>

          <div className={styles.inviteActions}>
            <Link href={`/book?property=${config.slug}`} className={styles.splitBtn}>
              <span className={styles.splitLabel}>Book Your Stay</span>
              <span className={styles.splitArrow} aria-hidden="true">
                <LegacyBtnArrow />
              </span>
            </Link>
            <a href={config.phonePrimaryHref} className={styles.phoneLink}>
              {config.phonePrimary}
            </a>
          </div>
        </div>

        {/* 4-Column Hairline-Framed Editorial Grid */}
        <div className={styles.grid}>
          {/* 01 Sanctuary */}
          <div className={styles.col}>
            <p className={styles.colHeader}>
              <span className={styles.colNum}>01</span>
              <span>Sanctuary</span>
            </p>
            <Link
              href={`/${config.slug}`}
              className={styles.brandLink}
              aria-label={`${config.propertyTitle}, home`}
            >
              <Image
                src="/images/logo.webp"
                alt="Sambodhi Retreat"
                width={84}
                height={84}
                className={styles.brandImg}
              />
            </Link>
            <p className={styles.metaText}>{config.addressLines.join(' ')}</p>
            <p className={styles.metaText}>
              <a href={config.phonePrimaryHref} className={styles.inlineLink}>
                {config.phonePrimary}
              </a>
              {config.phoneSecondary && config.phoneSecondaryHref ? (
                <>
                  {' '}
                  <span aria-hidden="true">&middot;</span>{' '}
                  <a href={config.phoneSecondaryHref} className={styles.inlineLink}>
                    {config.phoneSecondary}
                  </a>
                </>
              ) : null}
              <br />
              <a href={`mailto:${config.email}`} className={styles.inlineLink}>
                {config.email}
              </a>
            </p>
          </div>

          {/* 02 Explore */}
          <nav className={styles.col} aria-label="Footer Explore">
            <p className={styles.colHeader}>
              <span className={styles.colNum}>02</span>
              <span>Explore</span>
            </p>
            <ul className={styles.linkList}>
              {config.footer.exploreLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={item.current ? 'page' : undefined}
                    className={[
                      styles.navLink,
                      item.current ? styles.navLinkCurrent : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* 03 Policies */}
          <nav className={styles.col} aria-label="Footer Policies">
            <p className={styles.colHeader}>
              <span className={styles.colNum}>03</span>
              <span>Policies</span>
            </p>
            <ul className={styles.linkList}>
              {config.footer.policyLinks.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className={styles.navLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* 04 Newsletter */}
          <div className={styles.col}>
            <p className={styles.colHeader}>
              <span className={styles.colNum}>04</span>
              <span>Newsletter</span>
            </p>
            <h3 className={styles.newsTitle}>Stay with Sambodhi</h3>
            <p className={styles.newsSub}>
              Seasonal gatherings, retreats, and updates from {config.propertyTitle}.
            </p>
            <NewsletterForm variant="dark" />
          </div>
        </div>

        {/* Monumental Wordmark */}
        <p className={styles.wordmark} aria-hidden="true">
          Sambodhi Retreat
        </p>

        {/* Bottom Legal & Sister Property Bar */}
        <div className={styles.bottomBar}>
          <p>
            Copyright &copy; {new Date().getFullYear()}, Sambodhi Retreat | All Rights
            Reserved
          </p>
          <p className={styles.altNote}>{config.altLocationNote}</p>
        </div>
      </div>
    </footer>
  );
}
