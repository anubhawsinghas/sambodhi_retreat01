'use client';

import Image from 'next/image';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { GalleryCard } from '@/components/shared/GalleryCard';
import type { MediaAsset } from '@/types/content';
import styles from './GalleryWithLightbox.module.css';

interface GalleryWithLightboxProps {
  images: MediaAsset[];
}

export function GalleryWithLightbox({ images }: GalleryWithLightboxProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setActiveIndex(null), []);
  const prev = useCallback(() => {
    setActiveIndex((idx) =>
      idx === null ? null : (idx - 1 + images.length) % images.length
    );
  }, [images.length]);
  const next = useCallback(() => {
    setActiveIndex((idx) => (idx === null ? null : (idx + 1) % images.length));
  }, [images.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, close, prev, next]);

  const current = activeIndex !== null ? images[activeIndex] : undefined;

  return (
    <>
      <div className={styles.grid}>
        {images.map((img, idx) => (
          <GalleryCard
            key={img.src + idx}
            image={img}
            caption={img.alt}
            onSelect={() => setActiveIndex(idx)}
          />
        ))}
      </div>

      {current && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
          className={styles.backdrop}
        >
          <div className={styles.topBar}>
            <span className={styles.counter}>
              {activeIndex + 1} / {images.length}
            </span>
            <button
              ref={closeRef}
              type="button"
              onClick={close}
              aria-label="Close image viewer"
              className={styles.iconBtn}
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <div className={styles.stage}>
            <Image
              src={current.src}
              alt={current.alt}
              fill
              sizes="90vw"
              className={styles.stageImg}
            />
          </div>

          <p className={styles.caption}>{current.alt}</p>

          <div className={styles.navRow}>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous image"
              className={styles.iconBtn}
            >
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next image"
              className={styles.iconBtn}
            >
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
