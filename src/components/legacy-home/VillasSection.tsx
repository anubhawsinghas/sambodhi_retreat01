'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { LegacyPropertyHomeConfig } from '@/data/properties/legacy-home';
import { getGsapPlugins, prefersReducedMotion } from '@/lib/gsap';
import {
  LegacyHeroLeafOrnament,
  LegacyLongArrow,
  LegacyShortArrow,
} from './LegacyIcons';
import styles from './VillasSection.module.css';

const CURVE_TOP_PATH =
  'M0,150 H1440 V28 C1230,22 1040,16 760,40 C480,64 300,150 0,150 Z';

export interface VillasSectionProps {
  villas: LegacyPropertyHomeConfig['villas'];
  id?: string;
}

export function VillasSection({
  villas,
  id = 'suites-villas',
}: VillasSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const progressFillRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const items = villas.items;
  const total = items.length;
  const safeIndex = Math.min(activeIndex, Math.max(total - 1, 0));
  const activeVilla = items[safeIndex] ?? items[0];

  const updateActiveIndex = (nextIdx: number) => {
    if (activeIndexRef.current !== nextIdx) {
      activeIndexRef.current = nextIdx;
      setActiveIndex(nextIdx);
    }
  };

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function' ||
      prefersReducedMotion() ||
      items.length === 0
    ) {
      return;
    }

    const { gsap, ScrollTrigger } = getGsapPlugins();
    const mm = gsap.matchMedia();

    mm.add('(min-width: 900px)', () => {
      const ctx = gsap.context(() => {
        cardRefs.current.forEach((card, idx) => {
          if (!card) return;

          gsap.fromTo(
            card,
            { scale: 0.86, opacity: 0.6 },
            {
              scale: 1,
              opacity: 1,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 86%',
                end: 'center 52%',
                scrub: true,
              },
            },
          );

          ScrollTrigger.create({
            trigger: card,
            start: 'top 55%',
            end: 'bottom 45%',
            onEnter: () => updateActiveIndex(idx),
            onEnterBack: () => updateActiveIndex(idx),
          });
        });

        if (trackRef.current && progressFillRef.current) {
          gsap.fromTo(
            progressFillRef.current,
            { scaleY: 0 },
            {
              scaleY: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: trackRef.current,
                start: 'top 60%',
                end: 'bottom 65%',
                scrub: true,
              },
            },
          );
        }
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => {
      mm.revert();
    };
  }, [items.length]);

  const handleIndexSelect = (idx: number) => {
    updateActiveIndex(idx);
    const targetCard = cardRefs.current[idx];
    if (targetCard && typeof targetCard.scrollIntoView === 'function') {
      targetCard.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'center',
      });
    }
  };

  if (!activeVilla) {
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
      {/* Top organic curve transitioning from preceding section */}
      <div className={styles.curveTop} aria-hidden="true">
        <svg viewBox="0 0 1440 150" preserveAspectRatio="none" className={styles.curveSvg}>
          <path d={CURVE_TOP_PATH} />
        </svg>
      </div>

      {/* Contained watermark layer so .section can use overflow-x: clip for sticky */}
      <div className={styles.watermarkLayer} aria-hidden="true">
        <span className={styles.wmLeafbig} />
      </div>

      <div className={styles.container}>
        {/* Top Eyebrow Row */}
        <div className={styles.eyebrowRow}>
          <span className={styles.eyebrowIcon} aria-hidden="true">
            <LegacyHeroLeafOrnament />
          </span>
          <p className={styles.eyebrowText}>Suites &amp; Villas</p>
          <span className={styles.eyebrowRule} aria-hidden="true" />
        </div>

        {/* Desktop 3-Column Sticky Editorial Lookbook (>= 900px) */}
        <div className={styles.desktopStage}>
          {/* Left Column (Sticky): Heading, Lede, Primary CTA + Active Thumbnail */}
          <div className={styles.leftCol}>
            <div className={styles.leftTop}>
              <h2 id={headingId} className={styles.heading}>
                <em>{villas.headingEm}</em>
              </h2>
              <p className={styles.lede}>{villas.lede}</p>
              <Link href={villas.ctaHref} className={styles.primaryCta}>
                <span>{villas.ctaLabel}</span>
                <LegacyLongArrow />
              </Link>
            </div>

            <div className={styles.thumbBlock}>
              <div className={styles.thumbFrame}>
                <Image
                  src={activeVilla.image}
                  alt={activeVilla.imageAlt}
                  fill
                  sizes="220px"
                  className={styles.thumbImage}
                />
              </div>
              <p className={styles.thumbCaption}>
                {String(safeIndex + 1).padStart(2, '0')} &middot; Sanctuary
              </p>
            </div>
          </div>

          {/* Center Column (Sticky): Progress Rail, Counter, Index List, Active Detail */}
          <div className={styles.centerCol}>
            <div className={styles.progressRail} aria-hidden="true">
              <div ref={progressFillRef} className={styles.progressFill} />
            </div>

            <div className={styles.centerTop}>
              <p className={styles.counter} aria-live="polite">
                <span className={styles.counterCurrent}>{safeIndex + 1}</span>
                <span className={styles.counterSep}>/</span>
                <span className={styles.counterTotal}>{total}</span>
              </p>

              <ul className={styles.indexList}>
                {items.map((villa, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <li key={villa.name} className={styles.indexItem}>
                      <button
                        type="button"
                        onClick={() => handleIndexSelect(idx)}
                        aria-current={isActive ? 'true' : undefined}
                        className={[
                          styles.indexButton,
                          isActive ? styles.indexButtonActive : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                      >
                        <span className={styles.indexNum}>
                          ({String(idx + 1).padStart(2, '0')})
                        </span>
                        <span className={styles.indexName}>{villa.name}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className={styles.activeDetail}>
              <p className={styles.activeText}>{activeVilla.text}</p>
              <Link href={activeVilla.href} className={styles.detailLink}>
                <span>Full details</span>
                <LegacyShortArrow />
              </Link>
            </div>
          </div>

          {/* Right Column (Scroll Track): Portrait Cards with Inset Hairline Frame */}
          <div ref={trackRef} className={styles.rightTrack}>
            {items.map((villa, idx) => {
              const num = String(idx + 1).padStart(2, '0');
              return (
                <div
                  key={villa.name}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  className={styles.cardWrap}
                >
                  <Link
                    href={villa.href}
                    className={styles.cardLink}
                    aria-label={`${villa.name} — Full details`}
                  >
                    <figure className={styles.cardMedia}>
                      <Image
                        src={villa.image}
                        alt={villa.imageAlt}
                        fill
                        sizes="(max-width: 899px) 100vw, 34vw"
                        style={{ objectFit: 'cover' }}
                        className={styles.cardImage}
                      />
                      <span className={styles.cardScrim} aria-hidden="true" />
                      <span className={styles.cardInsetFrame} aria-hidden="true" />
                      <span className={styles.cardMetaTop} aria-hidden="true">
                        <span className={styles.cardNum}>{num}</span>
                        <span className={styles.cardTag}>sanctuary</span>
                      </span>
                      <figcaption className={styles.cardCaption}>
                        <em>{villa.name}</em>
                      </figcaption>
                    </figure>
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        {/* Mobile Vertical Ledger (< 900px) */}
        <div className={styles.mobileLedger}>
          <div className={styles.mobileHeader}>
            <h2 className={styles.heading}>
              <em>{villas.headingEm}</em>
            </h2>
            <p className={styles.lede}>{villas.lede}</p>
          </div>

          <div className={styles.mobileItems}>
            {items.map((villa, idx) => {
              const num = String(idx + 1).padStart(2, '0');
              return (
                <article key={villa.name} className={styles.mobileCard}>
                  <div className={styles.mobileCardTop}>
                    <span className={styles.mobileNum}>({num})</span>
                    <h3 className={styles.mobileName}>{villa.name}</h3>
                  </div>

                  <Link
                    href={villa.href}
                    className={styles.mobileMediaLink}
                    aria-label={`${villa.name} — Full details`}
                  >
                    <figure className={styles.mobileMedia}>
                      <Image
                        src={villa.image}
                        alt={villa.imageAlt}
                        fill
                        sizes="(max-width: 899px) 100vw, 34vw"
                        style={{ objectFit: 'cover' }}
                      />
                      <span className={styles.mobileInsetFrame} aria-hidden="true" />
                    </figure>
                  </Link>

                  <p className={styles.mobileText}>{villa.text}</p>

                  <Link href={villa.href} className={styles.detailLink}>
                    <span>Full details</span>
                    <LegacyShortArrow />
                  </Link>
                </article>
              );
            })}
          </div>

          <div className={styles.mobileFooterCta}>
            <Link href={villas.ctaHref} className={styles.primaryCta}>
              <span>{villas.ctaLabel}</span>
              <LegacyLongArrow />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
