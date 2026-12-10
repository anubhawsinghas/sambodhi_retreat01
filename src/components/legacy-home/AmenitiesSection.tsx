'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useId, useRef, useState } from 'react';
import type { LegacyPropertyHomeConfig } from '@/data/properties/legacy-home';
import { getGsapPlugins, prefersReducedMotion } from '@/lib/gsap';
import { LegacyBtnArrow } from './LegacyIcons';
import styles from './AmenitiesSection.module.css';

export interface AmenitiesSectionProps {
  amenities: LegacyPropertyHomeConfig['amenities'];
  id?: string;
}

export function AmenitiesSection({
  amenities,
  id = 'amenities',
}: AmenitiesSectionProps) {
  const baseId = useId();
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLElement | null)[]>([]);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const textRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [mobileActiveIdx, setMobileActiveIdx] = useState(0);

  const slides = amenities.slides;
  const total = slides.length;

  useEffect(() => {
    if (
      total === 0 ||
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function' ||
      prefersReducedMotion()
    ) {
      return;
    }

    const { gsap } = getGsapPlugins();
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const mm = gsap.matchMedia();

    mm.add(
      '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
      () => {
        const ctx = gsap.context(() => {
          const imageEls = imageRefs.current.filter(Boolean) as HTMLDivElement[];
          const textEls = textRefs.current.filter(Boolean) as HTMLDivElement[];
          if (imageEls.length === 0 || textEls.length === 0) return;

          imageEls.forEach((el, idx) => {
            gsap.set(el, {
              xPercent: idx === 0 ? 0 : 100,
              autoAlpha: idx === 0 ? 1 : 0,
              willChange: 'transform, opacity',
            });
          });

          textEls.forEach((el, idx) => {
            gsap.set(el, {
              y: idx === 0 ? 0 : 26,
              autoAlpha: idx === 0 ? 1 : 0,
              pointerEvents: idx === 0 ? 'auto' : 'none',
              willChange: 'transform, opacity',
            });
          });

          if (imageEls.length <= 1) return;

          const stepCount = imageEls.length - 1;
          const tl = gsap.timeline({
            defaults: { ease: 'power2.inOut', duration: 1 },
            scrollTrigger: {
              trigger: sectionEl,
              start: 'top top',
              end: () => `+=${stepCount * 55}%`,
              pin: true,
              scrub: 0.45,
              snap: {
                snapTo: 1 / stepCount,
                duration: { min: 0.22, max: 0.45 },
                delay: 0.04,
                ease: 'power2.inOut',
                inertia: false,
              },
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          for (let i = 0; i < stepCount; i++) {
            const outImg = imageEls[i]!;
            const inImg = imageEls[i + 1]!;
            const outText = textEls[i]!;
            const inText = textEls[i + 1]!;

            tl.addLabel(`amenity-step-${i}`, i)
              .to(
                outImg,
                { xPercent: -100, autoAlpha: 0, duration: 0.85 },
                i
              )
              .to(
                inImg,
                { xPercent: 0, autoAlpha: 1, duration: 0.88 },
                i + 0.12
              )
              .to(
                outText,
                { y: -22, autoAlpha: 0, pointerEvents: 'none', duration: 0.55 },
                i
              )
              .to(
                inText,
                { y: 0, autoAlpha: 1, pointerEvents: 'auto', duration: 0.72 },
                i + 0.28
              );
          }
        }, sectionEl);

        return () => ctx.revert();
      }
    );

    mm.add(
      '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
      () => {
        const ctx = gsap.context(() => {
          const itemEls = itemRefs.current.filter(Boolean) as HTMLElement[];
          itemEls.forEach((el) => {
            gsap.from(el, {
              y: 28,
              autoAlpha: 0,
              duration: 0.7,
              ease: 'power2.out',
              clearProps: 'transform,opacity,visibility',
              scrollTrigger: {
                trigger: el,
                start: 'top 85%',
                once: true,
              },
            });
          });
        }, sectionEl);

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
  const activeMobileSlide = slides[mobileActiveIdx] ?? slides[0]!;

  const handleStageScroll = () => {
    const stageEl = stageRef.current;
    const firstCard = itemRefs.current[0];
    if (!stageEl || !firstCard) return;
    const stride = firstCard.offsetWidth + 20;
    if (stride <= 0) return;
    const nextIdx = Math.min(
      total - 1,
      Math.max(0, Math.round(stageEl.scrollLeft / stride))
    );
    if (nextIdx !== mobileActiveIdx) {
      setMobileActiveIdx(nextIdx);
    }
  };

  return (
    <section
      ref={sectionRef}
      id={id}
      className={styles.section}
      aria-labelledby={`${baseId}-heading`}
    >
      <span className={styles.watermark} aria-hidden="true" />

      <div className={styles.inner}>
        {/* Centered Editorial Header */}
        <header className={styles.header}>
          <p className={styles.eyebrow}>{amenities.eyebrow}</p>
          <h2 id={`${baseId}-heading`} className={styles.heading}>
            <span>{amenities.headingLead}</span>{' '}
            <em>{amenities.headingEm}</em>
          </h2>
          <p className={styles.lede}>{amenities.lede}</p>
        </header>

        {/* Mobile Horizontal Scroll Eyebrow */}
        <p className={styles.mobileScrollHint} aria-hidden="true">
          <span>Swipe to explore</span>
          <span className={styles.mobileScrollArrow}>&rarr;</span>
        </p>

        {/* Centered Storytelling Stage */}
        <div ref={stageRef} className={styles.stage} onScroll={handleStageScroll}>
          <div className={styles.archBackdrop} aria-hidden="true" />

          {slides.map((slide, idx) => (
            <article
              key={slide.id}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className={styles.amenityItem}
              aria-label={`${slide.num} ${slide.title}`}
            >
              <div className={styles.mediaCell}>
                <div className={styles.archMask} data-cursor-label={slide.title}>
                  <div
                    ref={(el) => {
                      imageRefs.current[idx] = el;
                    }}
                    className={styles.imageLayer}
                  >
                    <Image
                      src={slide.image}
                      alt={slide.imageAlt}
                      fill
                      sizes="(max-width: 767px) 92vw, 380px"
                      loading="eager"
                      priority={idx === 0}
                    />
                    <span className={styles.imageScrim} aria-hidden="true" />
                  </div>

                  {/* Mobile In-Card Eyebrow Number & Category */}
                  <p className={styles.cardKickerOverlay} aria-hidden="true">
                    <span className={styles.kickerNum}>{slide.num}</span>
                    <span className={styles.kickerSep}>/</span>
                    <span className={styles.kickerTotal}>{formattedTotal}</span>
                    <span className={styles.kickerDash}>—</span>
                    <span className={styles.kickerCategory}>{slide.tabName}</span>
                  </p>
                </div>
              </div>

              <div
                ref={(el) => {
                  textRefs.current[idx] = el;
                }}
                className={styles.textCell}
              >
                <p className={styles.kicker}>
                  <span className={styles.kickerNum}>{slide.num}</span>
                  <span className={styles.kickerSep} aria-hidden="true">
                    /
                  </span>
                  <span className={styles.kickerTotal}>{formattedTotal}</span>
                  <span className={styles.kickerDash} aria-hidden="true">
                    —
                  </span>
                  <span className={styles.kickerCategory}>{slide.tabName}</span>
                </p>

                <h3 className={styles.title}>{slide.title}</h3>
                <p className={styles.description}>{slide.text}</p>

                <Link
                  href={slide.href}
                  className={styles.discoverCta}
                  aria-label={`Discover ${slide.title}`}
                >
                  <span className={styles.discoverLabel}>Discover</span>
                  <span className={styles.discoverIcon} aria-hidden="true">
                    <LegacyBtnArrow className={styles.discoverArrow} />
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Single Centered Discover CTA for Mobile Carousel */}
        <div className={styles.mobileDiscoverWrap}>
          <Link
            href={activeMobileSlide.href}
            className={styles.discoverCta}
            aria-label={`Discover ${activeMobileSlide.title}`}
          >
            <span className={styles.discoverLabel}>Discover</span>
            <span className={styles.discoverIcon} aria-hidden="true">
              <LegacyBtnArrow className={styles.discoverArrow} />
            </span>
          </Link>
        </div>

        {/* Subtle Section Note */}
        {amenities.note ? (
          <p className={styles.note}>{amenities.note}</p>
        ) : null}
      </div>
    </section>
  );
}
