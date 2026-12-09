'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { LegacyPropertyHomeConfig } from '@/data/properties/legacy-home';
import { getGsapPlugins, prefersReducedMotion } from '@/lib/gsap';
import { LegacyLongArrow, LegacyShortArrow } from './LegacyIcons';
import styles from './DiningSection.module.css';

const CURVE_BOWL_PATH = 'M0,150 H1440 V44 C1120,146 320,146 0,44 Z';

export interface DiningSectionProps {
  dining: LegacyPropertyHomeConfig['dining'];
  id?: string;
}

export function DiningSection({
  dining,
  id = 'dining',
}: DiningSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);

  const items = dining.items;
  const safeIdx = Math.min(activeIdx, Math.max(items.length - 1, 0));
  const activeItem = items[safeIdx] ?? items[0];

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function' ||
      prefersReducedMotion() ||
      items.length === 0
    ) {
      return;
    }

    const { gsap } = getGsapPlugins();
    const ctx = gsap.context(() => {
      const blocks = gsap.utils.toArray<HTMLElement>('[data-dining-reveal]');
      if (blocks.length === 0) return;

      gsap.fromTo(
        blocks,
        { y: 26, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 0.75,
          stagger: 0.14,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        },
      );
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [items.length]);

  if (!activeItem) {
    return null;
  }

  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      ref={sectionRef}
      className={styles.section}
      aria-labelledby={headingId}
    >
      {/* Top organic bowl curve transitioning from dark VenuesSection */}
      <div className={styles.curveTop} aria-hidden="true">
        <svg viewBox="0 0 1440 150" preserveAspectRatio="none" className={styles.curveSvg}>
          <path d={CURVE_BOWL_PATH} />
        </svg>
      </div>

      {/* Subtle botanical watermark */}
      <div className={styles.watermarkLayer} aria-hidden="true">
        <span className={styles.wmSprig} />
      </div>

      <div className={styles.container}>
        <div className={styles.grid}>
          {/* Editorial Header (top-right on desktop, first on mobile) */}
          <header className={styles.header} data-dining-reveal>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              <span>{dining.eyebrow}</span>
            </p>

            <h2 id={headingId} className={styles.heading}>
              <span>{dining.headingLead}</span>
              <em>{dining.headingEm}</em>
            </h2>

            <p className={styles.lede}>{dining.lede}</p>

            <div className={styles.headerCtas}>
              <Link href={dining.diningHref} className={styles.primaryCta}>
                <span>{dining.diningLabel}</span>
                <LegacyLongArrow />
              </Link>
              <Link href={dining.menuHref} className={styles.secondaryCta}>
                <span>{dining.menuLabel}</span>
                <LegacyShortArrow />
              </Link>
            </div>
          </header>

          {/* Left Column (Desktop/Tablet): Arch-Topped Culinary Photo Stage + Note */}
          <div className={styles.mediaCol} data-dining-reveal>
            <div className={styles.archStage}>
              <div className={styles.archBackdrop} aria-hidden="true" />
              <figure className={styles.archFrame} data-cursor-label={activeItem.title}>
                {items.map((item, idx) => (
                  <Image
                    key={item.num}
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 899px) 100vw, 44vw"
                    className={[
                      styles.archImage,
                      idx === safeIdx ? styles.archImageActive : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  />
                ))}
                <div className={styles.archScrim} aria-hidden="true" />
                <div className={styles.archOverlay}>
                  <span className={styles.counterPill}>
                    {String(safeIdx + 1).padStart(2, '0')} /{' '}
                    {String(items.length).padStart(2, '0')}
                  </span>
                  <span className={styles.categoryPill}>{activeItem.category}</span>
                </div>
              </figure>
            </div>
            <p className={styles.note}>{dining.note}</p>
          </div>

          {/* Right Column (Desktop/Tablet): Interactive Hairline-Ruled Menu Ledger */}
          <div
            className={styles.ledger}
            role="region"
            aria-label={dining.eyebrow}
            data-dining-reveal
          >
            {items.map((item, idx) => {
              const isActive = idx === safeIdx;
              const panelId = `${id}-panel-${item.num}`;
              return (
                <div
                  key={item.num}
                  className={[
                    styles.ledgerRow,
                    isActive ? styles.ledgerRowActive : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  onMouseEnter={() => setActiveIdx(idx)}
                >
                  <button
                    type="button"
                    className={styles.ledgerTrigger}
                    aria-expanded={isActive}
                    aria-controls={panelId}
                    onClick={() => setActiveIdx(idx)}
                    onFocus={() => setActiveIdx(idx)}
                  >
                    <span className={styles.ledgerNum}>{item.num}</span>
                    <span className={styles.ledgerTitleGroup}>
                      <span className={styles.ledgerTitle}>{item.title}</span>
                      <span className={styles.ledgerSubtitle}>{item.subtitle}</span>
                    </span>
                    <span className={styles.ledgerIndicator} aria-hidden="true" />
                  </button>

                  <div
                    id={panelId}
                    className={styles.ledgerPanel}
                    hidden={!isActive}
                  >
                    <p className={styles.ledgerDesc}>{item.description}</p>
                    <div className={styles.ledgerFooter}>
                      <span className={styles.detailsChip}>{item.details}</span>
                      <Link href={item.href} className={styles.ledgerLink}>
                        <span>View menu</span>
                        <LegacyShortArrow />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile (< 768px): Horizontal Arch-Card Carousel */}
        <div className={styles.mobileCarouselSection} data-dining-reveal>
          <p className={styles.mobileScrollHint} aria-hidden="true">
            <span>Swipe to explore</span>
            <span className={styles.mobileScrollArrow}>&rarr;</span>
          </p>

          <div className={styles.mobileViewport}>
            <div className={styles.mobileTrack}>
              {items.map((item, idx) => (
                <article
                  key={item.num}
                  className={styles.mobileCard}
                  aria-label={`${item.num} ${item.title}`}
                >
                  <div className={styles.mobileCardMedia} data-cursor-label={item.title}>
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="84vw"
                      className={styles.mobileCardImg}
                    />
                    <div className={styles.archScrim} aria-hidden="true" />
                    <div className={styles.archOverlay}>
                      <span className={styles.counterPill}>
                        {String(idx + 1).padStart(2, '0')} /{' '}
                        {String(items.length).padStart(2, '0')}
                      </span>
                      <span className={styles.categoryPill}>{item.category}</span>
                    </div>
                  </div>

                  <div className={styles.mobileCardBody}>
                    <p className={styles.mobileKicker}>
                      {item.num} &mdash; {item.subtitle}
                    </p>
                    <h3 className={styles.mobileCardTitle}>{item.title}</h3>
                    <p className={styles.mobileCardText}>{item.description}</p>

                    <div className={styles.mobileCardFooter}>
                      <span className={styles.detailsChip}>{item.details}</span>
                      <Link href={item.href} className={styles.ledgerLink}>
                        <span>View menu</span>
                        <LegacyShortArrow />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>

          <p className={styles.mobileNote}>{dining.note}</p>
        </div>
      </div>
    </section>
  );
}
