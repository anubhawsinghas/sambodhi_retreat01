'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { LegacyPropertyHomeConfig } from '@/data/properties/legacy-home';
import { getGsapPlugins, prefersReducedMotion } from '@/lib/gsap';
import { LegacyShortArrow } from './LegacyIcons';
import styles from './VenuesSection.module.css';

const CURVE_TOP_PATH =
  'M0,150 H1440 V28 C1230,22 1040,16 760,40 C480,64 300,150 0,150 Z';

export interface VenuesSectionProps {
  venues: LegacyPropertyHomeConfig['venues'];
  id?: string;
}

export function VenuesSection({
  venues,
  id = 'banquet-venues',
}: VenuesSectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeIdxRef = useRef(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const backdropRefs = useRef<(HTMLDivElement | null)[]>([]);
  const infoRefs = useRef<(HTMLDivElement | null)[]>([]);

  const items = venues.items;

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function' ||
      prefersReducedMotion() ||
      items.length <= 1
    ) {
      return;
    }

    const { gsap } = getGsapPlugins();
    const mm = gsap.matchMedia();

    mm.add('(min-width: 900px)', () => {
      const stageEl = stageRef.current;
      const backdrops = backdropRefs.current.filter(
        (el): el is HTMLDivElement => el !== null,
      );
      const infos = infoRefs.current.filter(
        (el): el is HTMLDivElement => el !== null,
      );

      const firstBackdrop = backdrops[0];
      const firstInfo = infos[0];
      if (!stageEl || !firstBackdrop || !firstInfo || backdrops.length <= 1 || infos.length <= 1) {
        return;
      }

      const ctx = gsap.context(() => {
        gsap.set(firstBackdrop, {
          clipPath: 'inset(0% 0% 0% 0%)',
          scale: 1,
        });
        gsap.set(backdrops.slice(1), {
          clipPath: 'inset(100% 0% 0% 0%)',
          scale: 1.06,
        });

        gsap.set(firstInfo, { y: 0, autoAlpha: 1, pointerEvents: 'auto' });
        gsap.set(infos.slice(1), {
          y: 28,
          autoAlpha: 0,
          pointerEvents: 'none',
        });

        const totalSteps = Math.min(backdrops.length, infos.length) - 1;

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: stageEl,
            start: 'top top',
            end: () => `+=${Math.max(1, totalSteps) * 950}`,
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const nextIdx = Math.min(
                totalSteps,
                Math.max(0, Math.round(self.progress * totalSteps)),
              );
              if (activeIdxRef.current !== nextIdx) {
                activeIdxRef.current = nextIdx;
                setActiveIdx(nextIdx);
              }
            },
          },
        });

        for (let i = 0; i < totalSteps; i += 1) {
          const stepLabel = `venue-step-${i}`;
          const currentInfo = infos[i];
          const nextInfo = infos[i + 1];
          const nextBackdrop = backdrops[i + 1];

          if (!currentInfo || !nextInfo || !nextBackdrop) {
            continue;
          }

          tl.addLabel(stepLabel, i);

          tl.to(
            currentInfo,
            {
              y: -24,
              autoAlpha: 0,
              pointerEvents: 'none',
              duration: 0.42,
              ease: 'power2.in',
            },
            stepLabel,
          );

          tl.to(
            nextBackdrop,
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
              duration: 0.75,
              ease: 'power2.inOut',
            },
            `${stepLabel}+=0.12`,
          );

          tl.fromTo(
            nextInfo,
            { y: 28, autoAlpha: 0, pointerEvents: 'none' },
            {
              y: 0,
              autoAlpha: 1,
              pointerEvents: 'auto',
              duration: 0.5,
              ease: 'power2.out',
            },
            `${stepLabel}+=0.35`,
          );
        }
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => {
      mm.revert();
    };
  }, [items.length]);

  if (items.length === 0) {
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
      {/* Top organic curve transitioning from cream AccommodationsScrollSection */}
      <div className={styles.curveTop} aria-hidden="true">
        <svg viewBox="0 0 1440 150" preserveAspectRatio="none" className={styles.curveSvg}>
          <path d={CURVE_TOP_PATH} />
        </svg>
      </div>

      {/* Desktop (>= 900px, motion allowed): Monumental Framed Full-Bleed Stage */}
      <div ref={stageRef} className={styles.stage}>
        {/* Full-Bleed Backdrop Layers */}
        {items.map((item, idx) => (
          <div
            key={item.id}
            ref={(el) => {
              backdropRefs.current[idx] = el;
            }}
            className={styles.backdropLayer}
            style={{ zIndex: idx + 1 }}
          >
            <Image
              src={item.image}
              alt={item.imageAlt}
              fill
              sizes="100vw"
              style={{ objectFit: 'cover' }}
              className={styles.backdropImage}
            />
            <div className={styles.backdropScrim} aria-hidden="true" />
          </div>
        ))}

        {/* Architectural Inset Hairline Frame */}
        <div className={styles.innerFrame}>
          {/* Top Bar */}
          <div className={styles.topBar}>
            <div className={styles.topLeft}>
              <p className={styles.eyebrow}>
                <span className={styles.eyebrowDot} aria-hidden="true" />
                <span>{venues.eyebrow}</span>
              </p>
              <h2 id={headingId} className={styles.heading}>
                <span>{venues.headingLead}</span>
                <em>{venues.headingEm}</em>
              </h2>
            </div>

            <div className={styles.chapterIndicator} aria-label="Venue chapters">
              {items.map((item, idx) => (
                <span key={item.id} className={styles.chapterItem}>
                  {idx > 0 && (
                    <span className={styles.chapterSep} aria-hidden="true">
                      /
                    </span>
                  )}
                  <span
                    className={[
                      styles.chapterNum,
                      idx === activeIdx ? styles.chapterNumActive : '',
                    ]
                      .filter(Boolean)
                      .join(' ')}
                  >
                    {item.num}
                  </span>
                </span>
              ))}
            </div>
          </div>

          {/* Bottom Editorial Content Stage */}
          <div className={styles.infoStage}>
            {items.map((item, idx) => {
              const enquireHref = item.secondaryHref ?? venues.secondaryHref;
              return (
                <div
                  key={item.id}
                  ref={(el) => {
                    infoRefs.current[idx] = el;
                  }}
                  className={styles.infoLayer}
                >
                  <div className={styles.infoLeft}>
                    <p className={styles.categoryTag}>
                      {item.num} &middot; {item.category}
                    </p>
                    <h3 className={styles.venueTitle}>{item.title}</h3>
                    <p className={styles.venueDesc}>{item.description}</p>
                  </div>

                  <div className={styles.infoRight}>
                    {item.specs.length > 0 && (
                      <ul className={styles.specsList} aria-label={`${item.title} specifications`}>
                        {item.specs.map((spec) => (
                          <li key={spec} className={styles.specPill}>
                            {spec}
                          </li>
                        ))}
                      </ul>
                    )}

                    <div className={styles.ctaRow}>
                      <Link href={item.href} className={styles.ctaExplore}>
                        <span>Explore</span>
                        <LegacyShortArrow />
                      </Link>
                      <Link href={enquireHref} className={styles.ctaEnquire}>
                        <span>Enquire</span>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Mobile (< 900px) & Reduced Motion: Unpinned Architectural Venue Cards */}
      <div className={styles.fallbackFlow}>
        <header className={styles.fallbackHeader}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span>{venues.eyebrow}</span>
          </p>
          <h2 className={styles.heading}>
            <span>{venues.headingLead}</span>
            <em>{venues.headingEm}</em>
          </h2>
          <p className={styles.fallbackLede}>{venues.lede}</p>
        </header>

        <div className={styles.fallbackGrid}>
          {items.map((item) => {
            const enquireHref = item.secondaryHref ?? venues.secondaryHref;
            return (
              <article key={item.id} className={styles.fallbackCard}>
                <figure className={styles.fallbackMedia} data-cursor-label={item.title}>
                  <Image
                    src={item.image}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 899px) 100vw, 45vw"
                    style={{ objectFit: 'cover' }}
                  />
                  <span className={styles.fallbackBadge}>{item.num}</span>
                </figure>

                <div className={styles.fallbackBody}>
                  <p className={styles.categoryTag}>
                    {item.num} &middot; {item.category}
                  </p>
                  <h3 className={styles.fallbackTitle}>{item.title}</h3>

                  {item.specs.length > 0 && (
                    <ul className={styles.specsList} aria-label={`${item.title} specifications`}>
                      {item.specs.map((spec) => (
                        <li key={spec} className={styles.specPill}>
                          {spec}
                        </li>
                      ))}
                    </ul>
                  )}

                  <p className={styles.venueDesc}>{item.description}</p>

                  <div className={styles.ctaRow}>
                    <Link href={item.href} className={styles.ctaExplore}>
                      <span>Explore</span>
                      <LegacyShortArrow />
                    </Link>
                    <Link href={enquireHref} className={styles.ctaEnquire}>
                      <span>Enquire</span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
