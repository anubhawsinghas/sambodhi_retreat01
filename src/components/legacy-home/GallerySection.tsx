'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import type { LegacyPropertyHomeConfig } from '@/data/properties/legacy-home';
import { getGsapPlugins, prefersReducedMotion } from '@/lib/gsap';
import { LegacyBtnArrow, LegacyZoomIcon } from './LegacyIcons';
import styles from './GallerySection.module.css';

const CURVE_BOWL_PATH = 'M0,150 H1440 V44 C1120,146 320,146 0,44 Z';

export interface GallerySectionProps {
  gallery: LegacyPropertyHomeConfig['gallery'];
  onOpenLightbox: (index: number) => void;
  id?: string;
}

export function GallerySection({
  gallery,
  onOpenLightbox,
  id = 'gallery',
}: GallerySectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function' ||
      prefersReducedMotion() ||
      gallery.tiles.length === 0
    ) {
      return;
    }

    const { gsap, ScrollTrigger } = getGsapPlugins();
    const ctx = gsap.context(() => {
      const gridEl = gridRef.current;
      const tiles = gsap.utils.toArray<HTMLElement>('[data-gallery-tile]');
      if (!gridEl || tiles.length === 0) return;

      ScrollTrigger.create({
        trigger: gridEl,
        start: 'top 92%',
        once: true,
        onEnter: () => {
          gsap.fromTo(
            tiles,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.65,
              stagger: 0.06,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
            },
          );
        },
      });
    }, sectionRef);

    return () => {
      ctx.revert();
    };
  }, [gallery.tiles.length]);

  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      ref={sectionRef}
      className={styles.section}
      aria-labelledby={headingId}
    >
      {/* Top organic bowl curve */}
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
        <header className={styles.header}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span>{gallery.eyebrow}</span>
          </p>

          <h2 id={headingId} className={styles.heading}>
            <span>{gallery.headingLead} </span>
            <em>{gallery.headingEm}</em>
          </h2>

          <p className={styles.lede}>{gallery.lede}</p>
        </header>

        <div ref={gridRef} className={styles.grid}>
          {gallery.tiles.map((tile, idx) => {
            const spanClass =
              tile.span === 'w2-h3'
                ? styles.spanW2H3
                : tile.span === 'h3'
                  ? styles.spanH3
                  : tile.span === 'w2-h2'
                    ? styles.spanW2H2
                    : styles.spanH2;

            return (
              <button
                key={`${tile.src}-${idx}`}
                type="button"
                className={`${styles.tile} ${spanClass}`}
                aria-label={`Open gallery image ${idx + 1}: ${tile.alt}`}
                data-cursor="view"
                data-gallery-tile
                onClick={() => onOpenLightbox(idx)}
              >
                <Image
                  src={tile.src}
                  alt={tile.alt}
                  fill
                  sizes="(max-width: 599px) 100vw, (max-width: 959px) 50vw, 33vw"
                  className={styles.tileImage}
                />

                <span className={styles.tileVeil} aria-hidden="true" />

                <span className={styles.tileIndex} aria-hidden="true">
                  {String(idx + 1).padStart(2, '0')}
                </span>

                <span className={styles.tileZoom} aria-hidden="true">
                  <LegacyZoomIcon />
                </span>

                <span className={styles.tileCaption} aria-hidden="true">
                  {tile.alt}
                </span>
              </button>
            );
          })}
        </div>

        <div className={styles.ctaWrap}>
          <Link href={gallery.ctaHref} className={styles.splitCta}>
            <span className={styles.splitCtaLabel}>{gallery.ctaLabel}</span>
            <span className={styles.splitCtaIcon} aria-hidden="true">
              <LegacyBtnArrow className={styles.splitCtaArrow} />
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
