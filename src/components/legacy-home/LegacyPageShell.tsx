'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { NewsletterForm } from '@/components/shared/NewsletterForm';
import { BODHGAYA_LEGACY_HOME } from '@/data/properties/legacy-home';
import {
  LegacyBtnArrow,
  LegacyCloseIcon,
  LegacyFabCalendarIcon,
  LegacyMapPinSmall,
  LegacyOverlayArrow,
  LegacyPhoneIcon,
} from './LegacyIcons';
import styles from './LegacyPropertyHome.module.css';
import inner from './LegacyInnerPages.module.css';

const CURVE_TOP_PATH = 'M0,150 H1440 V28 C1230,22 1040,16 760,40 C480,64 300,150 0,150 Z';

interface LegacyPageShellProps {
  breadcrumbLabel: string;
  titleLine1: string;
  titleLine2: string;
  heroTagline: string;
  heroImage: string;
  heroImageAlt: string;
  ctaBandTitle1?: string;
  ctaBandTitle2?: string;
  ctaBandBgImage?: string;
  showLocalePlace?: boolean;
  children: ReactNode;
}

export function LegacyPageShell({
  breadcrumbLabel,
  titleLine1,
  titleLine2,
  heroTagline,
  heroImage,
  heroImageAlt,
  ctaBandTitle1 = 'Your',
  ctaBandTitle2 = 'Escape',
  ctaBandBgImage,
  showLocalePlace = false,
  children,
}: LegacyPageShellProps) {
  const config = BODHGAYA_LEGACY_HOME;
  const closeMenuBtnRef = useRef<HTMLButtonElement>(null);
  const openMenuBtnRef = useRef<HTMLButtonElement>(null);

  const [stuck, setStuck] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [hotOverlayIdx, setHotOverlayIdx] = useState(0);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 60);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    closeMenuBtnRef.current?.focus();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        openMenuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  return (
    <div className={styles.legacyRoot}>
      <header
        className={[styles.hdr, stuck || menuOpen ? styles.hdrStuck : '']
          .filter(Boolean)
          .join(' ')}
      >
        <div className={styles.hdrTop}>
          <button
            ref={openMenuBtnRef}
            type="button"
            className={styles.menuBtn}
            aria-expanded={menuOpen}
            aria-controls="legacy-page-ovl"
            aria-label="Open menu"
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className={styles.burgerI} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>

          <Link
            className={styles.brand}
            href="/bodhgaya"
            aria-label="Sambodhi Retreat Bodhgaya, home"
          >
            <Image
              src="/images/logo.webp"
              alt=""
              width={74}
              height={74}
              className={styles.brandImg}
              priority
            />
          </Link>

          <div className={styles.hdrRight}>
            <Link className={styles.btnPill} href="/book?property=bodhgaya">
              Book a stay
            </Link>
            <a
              className={styles.iconBtn}
              href={config.phonePrimaryHref}
              aria-label="Call Sambodhi Retreat"
            >
              <LegacyPhoneIcon />
            </a>
          </div>
        </div>
      </header>

      <div
        className={[styles.ovl, menuOpen ? styles.ovlOpen : '']
          .filter(Boolean)
          .join(' ')}
        id="legacy-page-ovl"
        role="dialog"
        aria-modal="true"
        aria-label="Sambodhi Retreat navigation"
        aria-hidden={!menuOpen}
      >
        <button
          ref={closeMenuBtnRef}
          type="button"
          className={styles.ovlClose}
          aria-label="Close menu"
          onClick={() => {
            setMenuOpen(false);
            openMenuBtnRef.current?.focus();
          }}
        >
          <LegacyCloseIcon />
        </button>

        <div className={styles.ovlLeft}>
          <span className={`${styles.wm} ${styles.wmBranch} ${styles.wmL}`} aria-hidden="true" />
          <p className={styles.ovlMark}>
            <Image
              src="/images/logo.webp"
              alt="Sambodhi Retreat"
              width={56}
              height={56}
              className={styles.ovlMarkImg}
            />
          </p>
          <a className={styles.ovlTel} href={config.phonePrimaryHref}>
            {config.phonePrimary}
          </a>

          <nav className={styles.ovlNav} aria-label="Property Primary">
            {config.overlayLinks.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  styles.ovlNavLink,
                  hotOverlayIdx === idx ? styles.ovlNavLinkHot : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onMouseEnter={() => setHotOverlayIdx(idx)}
                onFocus={() => setHotOverlayIdx(idx)}
                onClick={() => setMenuOpen(false)}
              >
                <span className={styles.ovlNum}>{item.num}</span>
                <span className={styles.ovlWord}>{item.label}</span>
                <span className={styles.ovlArrow} aria-hidden="true">
                  <LegacyOverlayArrow />
                </span>
              </Link>
            ))}
          </nav>

          <div className={styles.ovlFoot}>
            <Link
              className={`${styles.btn} ${styles.btnGold}`}
              href="/book?property=bodhgaya"
              onClick={() => setMenuOpen(false)}
            >
              book a stay
            </Link>
          </div>
        </div>

        <div className={styles.ovlRight} aria-hidden="true">
          {config.overlayLinks.map((item, idx) => (
            <div
              key={item.num}
              className={[
                styles.ovlShot,
                hotOverlayIdx === idx ? styles.ovlShotActive : '',
              ]
                .filter(Boolean)
                .join(' ')}
            >
              <Image
                src={item.image}
                alt=""
                fill
                sizes="50vw"
                className={styles.ovlShotImg}
              />
            </div>
          ))}
          <span className={styles.ovlShotScrim} />
        </div>
      </div>

      <Link
        className={styles.fab}
        href="/book?property=bodhgaya"
        aria-label="Book your stay"
      >
        <LegacyFabCalendarIcon />
        <span>Book</span>
      </Link>

      <main id="main">
        <section className={inner.heroPage} aria-label={`${titleLine1} ${titleLine2}`}>
          <div className={inner.heroPageMedia}>
            <div className={inner.heroPageSlide}>
              <Image
                src={heroImage}
                alt={heroImageAlt}
                fill
                priority
                sizes="100vw"
              />
            </div>
            <div className={inner.heroPageScrim} aria-hidden="true" />
            <div className={inner.heroPageCenter}>
              <nav className={inner.crumbs} aria-label="Breadcrumb">
                <Link href="/bodhgaya">Home</Link>
                <span>/</span>
                <span>{breadcrumbLabel}</span>
              </nav>
              <h1 className={`${styles.outline} ${inner.heroPageTitle}`}>
                <b>{titleLine1}</b>
                <b>
                  <em>{titleLine2}</em>
                </b>
              </h1>
              <p className={styles.heroTag}>{heroTagline}</p>
              {config.heroMapHref && (
                <a
                  className={styles.heroMap}
                  href={config.heroMapHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <LegacyMapPinSmall />
                  <span>map</span>
                </a>
              )}
            </div>
            <div className={styles.heroWave} aria-hidden="true">
              <svg viewBox="0 0 1440 150" preserveAspectRatio="none">
                <path d={CURVE_TOP_PATH} />
              </svg>
            </div>
          </div>
        </section>

        {children}

        {/* Shared Locale Strip (on-green) */}
        <section className={`${styles.section} ${styles.onGreen} ${inner.sectionTight}`}>
          <span className={`${styles.wm} ${styles.wmLeafbig} ${styles.wmBl}`} aria-hidden="true" />
          <div className={`${styles.curve} ${styles.curveTop} ${styles.curveMirror}`} aria-hidden="true">
            <svg viewBox="0 0 1440 150" preserveAspectRatio="none" className={`${styles.curveSvg} ${styles.curveGreen}`}>
              <path d={CURVE_TOP_PATH} />
            </svg>
          </div>

          <div className={`${styles.wrap} ${inner.locale}`}>
            {showLocalePlace && (
              <div>
                <p className={inner.localePlace}>
                  Resort
                  <br />
                  Bodhgaya
                  <br />
                  Gaya
                  <br />
                  Bihar
                </p>
              </div>
            )}
            <div>
              <h2>get in touch</h2>
              <p>Sambodhi Retreat</p>
              <p>Hathiyar, Bodhgaya, Gaya, Bihar &mdash; 824231, India</p>
            </div>
            <div>
              <h2>contact us</h2>
              <ul>
                <li>
                  <a href="tel:+917488535210">+91 74885 35210</a>
                </li>
                <li>
                  <a href="tel:+917488535208">+91 74885 35208</a>
                </li>
                <li>
                  <a href="mailto:info@sambodhiretreat.com">info@sambodhiretreat.com</a>
                </li>
              </ul>
            </div>
            <div>
              <h2>discover</h2>
              <ul>
                <li>
                  <Link href="/bodhgaya/gallery">photo gallery</Link>
                </li>
                <li>
                  <Link href="/blog">stories from sambodhi</Link>
                </li>
                <li>
                  <Link href="/bodhgaya/dining">dining</Link>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Shared CTA Band */}
        {ctaBandBgImage && (
          <section className={inner.ctaBand}>
            <div className={inner.ctaBandBg} aria-hidden="true">
              <Image src={ctaBandBgImage} alt="" fill sizes="100vw" />
            </div>
            <div className={inner.ctaBandIn}>
              <p className={styles.outline}>
                <b>{ctaBandTitle1}</b>
                <b>
                  <em>{ctaBandTitle2}</em>
                </b>
              </p>
              <p className={`${styles.lede} ${inner.ctaBandLead}`}>
                Rooms from &#8377;3,000 per night. Discover Sambodhi Retreat.
              </p>
              <div className={`${inner.btnRow} ${inner.btnRowCenter}`}>
                <Link className={`${styles.btn} ${styles.btnGold}`} href="/book?property=bodhgaya">
                  <span>book your stay</span>
                  <LegacyBtnArrow className={styles.btnArrow} />
                </Link>
                <Link className={`${styles.btn} ${inner.btnOnDark}`} href="/contact">
                  make an enquiry
                </Link>
              </div>
            </div>
          </section>
        )}
      </main>

      <footer className={styles.ftr}>
        <span className={`${styles.wm} ${styles.wmLeafbig} ${styles.wmBl}`} aria-hidden="true" />
        <span className={`${styles.wm} ${styles.wmBranch} ${styles.wmTr}`} aria-hidden="true" />

        <div className={styles.wrap}>
          <div className={styles.ftrPanel}>
            <div className={styles.ftrGrid}>
              <div className={styles.ftrBrandcol}>
                <p className={styles.ftrMark}>
                  <Image
                    src="/images/logo.webp"
                    alt="Sambodhi Retreat"
                    width={92}
                    height={92}
                    className={styles.ftrMarkImg}
                  />
                </p>
                <p className={styles.ftrBlurb}>
                  Hathiyar, Bodhgaya, Gaya, Bihar &mdash; 824231, India
                </p>
                <p className={styles.ftrBlurb}>
                  <a href="tel:+917488535210">+91 74885 35210</a> &middot;{' '}
                  <a href="tel:+917488535208">+91 74885 35208</a>
                  <br />
                  <a href="mailto:info@sambodhiretreat.com">info@sambodhiretreat.com</a>
                </p>
              </div>

              <nav className={styles.ftrCol} aria-label="Footer Explore">
                <h2 className={styles.ftrCh}>Explore</h2>
                {config.footer.exploreLinks.map((item) => (
                  <Link key={item.href} href={item.href}>
                    {item.label}
                  </Link>
                ))}
              </nav>

              <nav className={styles.ftrCol} aria-label="Footer Policies">
                <h2 className={styles.ftrCh}>Policies</h2>
                {config.footer.policyLinks.map((item) => (
                  <Link key={item.label} href={item.href}>
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className={styles.ftrNewscol}>
                <h2 className={styles.newsTitle}>Subscribe to the Newsletter</h2>
                <p className={styles.newsSub}>Stay updated with Sambodhi Retreat news</p>
                <NewsletterForm variant="light" />
              </div>
            </div>

            <div className={styles.ftrBottom}>
              <p>
                Copyright &copy; {new Date().getFullYear()}, Sambodhi Retreat | All Rights Reserved
              </p>
              <p className={styles.ftrAlt}>{config.altLocationNote}</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
