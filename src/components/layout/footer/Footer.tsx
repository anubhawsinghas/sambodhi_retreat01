'use client';

import Link from 'next/link';
import { NewsletterForm } from '@/components/shared/NewsletterForm';
import { BRAND } from '@/data/brand';
import { DHANBAD_PROPERTY } from '@/data/properties/dhanbad';
import { useLiveContent } from '@/lib/use-live-content';
import styles from './Footer.module.css';

export function Footer() {
  const year = new Date().getFullYear();
  const liveContent = useLiveContent();
  const bgProp = liveContent?.properties.find((p) => p.slug === 'bodhgaya');
  const dhProp = liveContent?.properties.find((p) => p.slug === 'dhanbad');
  const bgPhone = bgProp?.contact.phones[0] || '+91 74885 35210';
  const bgEmail = bgProp?.contact.emails[0] || 'info@sambodhiretreat.com';
  const dhPhone = dhProp?.contact.phones[0] || '+91 72800 23024';
  const dhEmail = dhProp?.contact.emails[0] || 'infodhanbad@sambodhiretreat.com';

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div>
            <p className={styles.brandTitle}>{BRAND.name}</p>
            <p className={styles.blurb}>
              {BRAND.tagline}. Peaceful hospitality in Bodhgaya, Bihar and Dhanbad,
              Jharkhand.
            </p>
            <p className={styles.blurb}>
              Bodhgaya: <a href={`tel:${bgPhone.replace(/\s+/g, '')}`}>{bgPhone}</a> &middot;{' '}
              <a href={`mailto:${bgEmail}`}>{bgEmail}</a>
            </p>
            <p className={styles.blurb}>
              Dhanbad: <a href={`tel:${dhPhone.replace(/\s+/g, '')}`}>{dhPhone}</a> &middot;{' '}
              <a href={`mailto:${dhEmail}`}>{dhEmail}</a>
            </p>
          </div>

          <div>
            <h2 className={styles.heading}>Bodhgaya</h2>
            <ul className={styles.list}>
              <li>
                <Link href="/bodhgaya" className={styles.link}>
                  Overview
                </Link>
              </li>
              <li>
                <Link href="/bodhgaya/accommodations" className={styles.link}>
                  Accommodations
                </Link>
              </li>
              <li>
                <Link href="/bodhgaya/dining" className={styles.link}>
                  Dining
                </Link>
              </li>
              <li>
                <Link href="/bodhgaya/banquet-halls" className={styles.link}>
                  Banquet Halls
                </Link>
              </li>
              <li>
                <Link href="/bodhgaya/event-venue" className={styles.link}>
                  Event Venue
                </Link>
              </li>
              <li>
                <Link href="/bodhgaya/gallery" className={styles.link}>
                  Gallery
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={styles.heading}>Dhanbad &amp; Brand</h2>
            <ul className={styles.list}>
              <li>
                <Link href="/dhanbad" className={styles.link}>
                  {DHANBAD_PROPERTY.locationLabel}
                </Link>
              </li>
              <li>
                <Link href="/about" className={styles.link}>
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/blog" className={styles.link}>
                  Stories &amp; Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className={styles.link}>
                  Contact &amp; Enquiries
                </Link>
              </li>
              <li>
                <Link href="/book?property=bodhgaya" className={styles.link}>
                  Bodhgaya Booking
                </Link>
              </li>
              <li>
                <Link href="/book?property=dhanbad" className={styles.link}>
                  Dhanbad Booking
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={styles.heading}>Updates</h2>
            <NewsletterForm />
          </div>
        </div>

        <div className={styles.bottom}>
          <p>
            &copy; {year} {BRAND.name}. All rights reserved.
          </p>
          <div className={styles.legalLinks}>
            <Link href={BRAND.legalRoutes.privacyPolicy} className={styles.link}>
              Privacy Policy
            </Link>
            <Link href={BRAND.legalRoutes.terms} className={styles.link}>
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
