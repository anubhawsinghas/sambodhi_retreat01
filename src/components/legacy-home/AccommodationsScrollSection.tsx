'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import type { LegacyPropertyHomeConfig } from '@/data/properties/legacy-home';
import { getGsapPlugins, prefersReducedMotion } from '@/lib/gsap';
import { LegacyLongArrow, LegacyShortArrow } from './LegacyIcons';
import styles from './AccommodationsScrollSection.module.css';

const CURVE_BOWL_PATH = 'M0,150 H1440 V44 C1120,146 320,146 0,44 Z';

export interface AccommodationsScrollSectionProps {
  carousel: LegacyPropertyHomeConfig['carousel'];
  id?: string;
}

export function AccommodationsScrollSection({
  carousel,
  id = 'accommodation',
}: AccommodationsScrollSectionProps) {
  const baseId = useId();
  const pinRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLSpanElement>(null);
  const lastIdxRef = useRef(0);

  const items = carousel.items;
  const total = items.length;
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (
      total <= 1 ||
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function' ||
      prefersReducedMotion()
    ) {
      return;
    }

    const { gsap } = getGsapPlugins();
    const pinEl = pinRef.current;
    const viewportEl = viewportRef.current;
    const trackEl = trackRef.current;
    if (!pinEl || !viewportEl || !trackEl) return;

    const mm = gsap.matchMedia();

    mm.add(
      '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
      () => {
        const ctx = gsap.context(() => {
          const getScrollAmount = () =>
            Math.max(0, trackEl.scrollWidth - viewportEl.clientWidth);

          if (getScrollAmount() <= 0) return;

          gsap.to(trackEl, {
            x: () => -getScrollAmount(),
            ease: 'none',
            scrollTrigger: {
              trigger: pinEl,
              start: 'top top',
              end: () => `+=${getScrollAmount()}`,
              pin: true,
              scrub: 0.85,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (progressFillRef.current) {
                  progressFillRef.current.style.transform = `scaleX(${self.progress})`;
                }
                const nextIdx = Math.min(
                  total - 1,
                  Math.max(0, Math.round(self.progress * (total - 1)))
                );
                if (lastIdxRef.current !== nextIdx) {
                  lastIdxRef.current = nextIdx;
                  setActiveIdx(nextIdx);
                }
              },
            },
          });
        }, pinEl);

        return () => ctx.revert();
      }
    );

    return () => {
      mm.revert();
    };
  }, [total]);

  if (total === 0) {
    return null;
  }

  const formattedTotal = String(total).padStart(2, '0');
  const formattedActive = String(activeIdx + 1).padStart(2, '0');

  return (
    <section
      id={id}
      className={styles.section}
      aria-labelledby={`${baseId}-heading`}
    >
      {/* Top Bowl Curve Transition */}
      <div className={styles.curveTop} aria-hidden="true">
        <svg viewBox="0 0 1440 150" preserveAspectRatio="none" className={styles.curveSvg}>
          <path d={CURVE_BOWL_PATH} />
        </svg>
      </div>

      {/* Subtle Botanical Watermarks */}
      <span className={`${styles.wm} ${styles.wmTr}`} aria-hidden="true" />
      <span className={`${styles.wm} ${styles.wmBl}`} aria-hidden="true" />

      <div ref={pinRef} className={styles.pinStage}>
        {/* Editorial Header & Progress Bar */}
        <div className={styles.headerWrap}>
          <header className={styles.header}>
            <div className={styles.headerText}>
              <h2 id={`${baseId}-heading`} className={styles.heading}>
                <span>{carousel.headingLead}</span>{' '}
                <em>{carousel.headingEm}</em>
              </h2>
              <p className={styles.lede}>{carousel.lede}</p>
            </div>

            <div className={styles.headerControls}>
              <Link className={styles.viewAllLink} href={carousel.ctaHref}>
                <span>{carousel.ctaLabel}</span>
                <LegacyLongArrow />
              </Link>

              {total > 1 ? (
                <div className={styles.progressWrap} aria-label="Scroll progress">
                  <div className={styles.progressCount} aria-live="polite">
                    <span className={styles.progressCurrent}>{formattedActive}</span>
                    <span className={styles.progressSep} aria-hidden="true">
                      /
                    </span>
                    <span className={styles.progressTotal}>{formattedTotal}</span>
                  </div>
                  <div className={styles.progressTrack} aria-hidden="true">
                    <span ref={progressFillRef} className={styles.progressFill} />
                  </div>
                </div>
              ) : null}
            </div>
          </header>

          {/* Mobile Horizontal Scroll Eyebrow */}
          <p className={styles.mobileScrollHint} aria-hidden="true">
            <span>Swipe to explore</span>
            <span className={styles.mobileScrollArrow}>&rarr;</span>
          </p>
        </div>

        {/* Horizontal Scroll Track Viewport */}
        <div ref={viewportRef} className={styles.trackViewport}>
          <div ref={trackRef} className={styles.track}>
            {items.map((item, idx) => {
              const num = String(idx + 1).padStart(2, '0');
              return (
                <article
                  key={item.name}
                  className={styles.card}
                  aria-label={`${num} ${item.name}`}
                >
                  <div className={styles.cardMedia} data-cursor-label={item.name}>
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      fill
                      sizes="(max-width: 767px) 92vw, 46vw"
                      loading="eager"
                      priority={idx === 0}
                    />
                    <span className={styles.indexBadge} aria-hidden="true">
                      {num}
                    </span>
                  </div>

                  <div className={styles.cardBody}>
                    <p className={styles.kicker}>
                      <span>{num}</span>
                      <span aria-hidden="true">/</span>
                      <span>{formattedTotal}</span>
                      <span className={styles.kickerDash} aria-hidden="true">
                        —
                      </span>
                      <span>{item.category}</span>
                    </p>

                    <h3 className={styles.cardTitle}>{item.name}</h3>
                    <p className={styles.cardText}>{item.text}</p>

                    <ul className={styles.specList}>
                      <li>
                        <strong>{item.rate}</strong> {item.rateSuffix}
                      </li>
                      <li>{item.occupancy}</li>
                      <li>{item.bed}</li>
                    </ul>

                    <div className={styles.ctaRow}>
                      <Link className={styles.detailsLink} href={item.detailsHref}>
                        <span>Full details</span>
                        <LegacyShortArrow />
                      </Link>
                      <Link className={styles.bookBtn} href={item.bookingHref}>
                        Book Now
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
