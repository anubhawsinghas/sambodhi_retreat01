'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { LegacyCloseIcon } from './LegacyIcons';
import styles from './LegacyPropertyHome.module.css';
import inner from './LegacyInnerPages.module.css';

interface MasonryFrame {
  src: string;
  alt: string;
}

const MASONRY_FRAMES: MasonryFrame[] = [
  { src: '/images/legacy/gallary/IMG_7051.webp', alt: 'Resort grounds at Sambodhi Retreat' },
  { src: '/images/legacy/gallary/IMG_6693.webp', alt: 'Green Cave Cottages' },
  { src: '/images/legacy/gallary/coco.webp', alt: 'Swimming pool at Sambodhi Retreat' },
  { src: '/images/legacy/gallary/vertex.webp', alt: 'Timber Cottages on stilts' },
  { src: '/images/legacy/gallary/7.webp', alt: 'The restaurant at Sambodhi Retreat' },
  { src: '/images/legacy/gallary/IMG_6989.webp', alt: 'Igloo Houses' },
  { src: '/images/legacy/gallary/img9.webp', alt: 'Garden pathways and cottages' },
  { src: '/images/legacy/event.webp', alt: 'Celebration setup in reception area' },
  { src: '/images/legacy/gallary/33.webp', alt: 'Quiet grounds and village trails' },
  { src: '/images/legacy/gallary/11.webp', alt: 'Wedding celebration at Sambodhi Retreat' },
  { src: '/images/legacy/gallary/dinner.webp', alt: 'Evening dining setup' },
  { src: '/images/legacy/gallary/22.webp', alt: 'Heritage landscape around Bodhgaya' },
  { src: '/images/legacy/gallary/green_cave.webp', alt: 'Green Cave Cottages exterior' },
  { src: '/images/legacy/gallary/Pyramid.webp', alt: 'Pyramid Cottage' },
  { src: '/images/legacy/gallary/slider2.webp', alt: 'Igloo House pool view' },
  { src: '/images/legacy/gallary/accommandation.webp', alt: 'Woodland Cottage surroundings' },
  { src: '/images/legacy/gallary/lotus.webp', alt: 'Lotus Studios' },
  { src: '/images/legacy/gallary/buddha_facing.webp', alt: 'Buddha Facing Rooms' },
  { src: '/images/legacy/gallary/reception.webp', alt: 'Reception hall' },
  { src: '/images/legacy/gallary/food.webp', alt: 'Organic dining dishes' },
  { src: '/images/legacy/gallary/coffee.webp', alt: 'Lounge and refreshments' },
  { src: '/images/legacy/gallary/0D4A1008.webp', alt: 'Candle-light dinner setting' },
  { src: '/images/legacy/gallary/0G6A0740.webp', alt: 'Estate lawn and greenery' },
  { src: '/images/legacy/gallary/0G6A1121.webp', alt: 'Sambodhi Retreat exterior view' },
  { src: '/images/legacy/gallary/iconic-places.webp', alt: 'Bodhgaya cultural landmarks' },
  { src: '/images/legacy/gallary/bhudhha.webp', alt: 'Bodhgaya statue and grounds' },
  { src: '/images/legacy/gallary/bodhgaya_sambodhi1.webp', alt: 'Aerial view of Sambodhi Retreat Bodhgaya' },
];

export function LegacyGalleryClient() {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const total = MASONRY_FRAMES.length;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowLeft')
        setLightboxIdx((i) => (i === null ? 0 : (i - 1 + total) % total));
      if (e.key === 'ArrowRight')
        setLightboxIdx((i) => (i === null ? 0 : (i + 1) % total));
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxIdx]);

  const activeFrame = lightboxIdx !== null ? MASONRY_FRAMES[lightboxIdx] : undefined;

  return (
    <>
      <div className={inner.masonry}>
        {MASONRY_FRAMES.map((frame, idx) => (
          <button
            key={frame.src}
            type="button"
            className={inner.masonryTile}
            aria-label={`Open image ${idx + 1} of ${MASONRY_FRAMES.length}: ${frame.alt}`}
            onClick={() => setLightboxIdx(idx)}
          >
            <Image
              src={frame.src}
              alt={frame.alt}
              width={600}
              height={450}
              sizes="(max-width: 900px) 50vw, 25vw"
            />
          </button>
        ))}
      </div>

      {activeFrame && lightboxIdx !== null && (
        <div
          className={styles.lb}
          role="dialog"
          aria-modal="true"
          aria-label="Gallery lightbox"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            className={`${styles.lbBtn} ${styles.lbClose}`}
            aria-label="Close lightbox"
            onClick={() => setLightboxIdx(null)}
          >
            <LegacyCloseIcon />
          </button>
          <button
            type="button"
            className={`${styles.lbBtn} ${styles.lbPrev}`}
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx(
                (lightboxIdx - 1 + MASONRY_FRAMES.length) % MASONRY_FRAMES.length
              );
            }}
          >
            <svg width="15" height="11" viewBox="0 0 16 12" fill="none" aria-hidden="true">
              <path d="M6 1L1 6l5 5M1 6h15" stroke="currentColor" strokeWidth="1.3" />
            </svg>
          </button>
          <Image
            src={activeFrame.src}
            alt={activeFrame.alt}
            width={1200}
            height={800}
            className={styles.lbImg}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            className={`${styles.lbBtn} ${styles.lbNext}`}
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIdx((lightboxIdx + 1) % MASONRY_FRAMES.length);
            }}
          >
            <svg width="15" height="11" viewBox="0 0 16 12" fill="none" aria-hidden="true">
              <path d="M10 1l5 5-5 5M15 6H0" stroke="currentColor" strokeWidth="1.3" />
            </svg>
          </button>
          <p className={styles.lbCount}>
            {String(lightboxIdx + 1).padStart(2, '0')} /{' '}
            {String(MASONRY_FRAMES.length).padStart(2, '0')}
          </p>
        </div>
      )}
    </>
  );
}
