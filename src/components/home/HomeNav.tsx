'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { getGsapWithScrollTrigger, prefersReducedMotion } from './gsapHome';
import styles from './HomeNav.module.css';

export function HomeNav() {
  const [logoDark, setLogoDark] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const brandRef = useRef<HTMLAnchorElement>(null);

  // Scroll-triggered center-to-left logo alignment + luminance contrast on transparent header
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const headerEl = headerRef.current;
    const barEl = barRef.current;
    const brandEl = brandRef.current;
    if (!headerEl || !barEl || !brandEl) {
      return;
    }

    const reduced = prefersReducedMotion();
    const { gsap, ScrollTrigger } = getGsapWithScrollTrigger();
    let resizeObserver: ResizeObserver | undefined;
    let raf = 0;

    const parseLightLuminance = (bg: string): boolean | null => {
      const match = bg.match(/rgba?\(\s*(\d+),\s*(\d+),\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/);
      if (!match) return null;
      const alpha = match[4] !== undefined ? parseFloat(match[4]) : 1;
      if (alpha === 0) return null;
      const r = Number(match[1]);
      const g = Number(match[2]);
      const b = Number(match[3]);
      const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
      return lum > 0.55;
    };

    const updateLogoContrast = () => {
      raf = 0;
      if (typeof document.elementsFromPoint !== 'function') return;
      const rect = brandEl.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      const elements = document.elementsFromPoint(x, y);

      let nextDark = false;
      for (const el of elements) {
        if (el === headerEl || headerEl.contains(el)) continue;
        const bg = window.getComputedStyle(el).backgroundColor;
        const isLight = parseLightLuminance(bg);
        if (isLight !== null) {
          nextDark = isLight;
          break;
        }
      }
      setLogoDark(nextDark);
    };

    const scheduleContrast = () => {
      if (!raf) raf = window.requestAnimationFrame(updateLogoContrast);
    };

    const ctx = gsap.context(() => {
      const getLeftOffset = () => -(barEl.clientWidth / 2 - brandEl.offsetWidth / 2);

      gsap.set(brandEl, { xPercent: -50, yPercent: -50, x: 0, scale: 1 });

      const trigger = ScrollTrigger.create({
        start: 48,
        end: 'max',
        invalidateOnRefresh: true,
        onEnter: () => {
          gsap.to(brandEl, {
            x: getLeftOffset(),
            scale: 0.85,
            duration: reduced ? 0 : 0.42,
            ease: 'power3.out',
            overwrite: 'auto',
            onComplete: updateLogoContrast,
          });
        },
        onLeaveBack: () => {
          gsap.to(brandEl, {
            x: 0,
            scale: 1,
            duration: reduced ? 0 : 0.42,
            ease: 'power3.out',
            overwrite: 'auto',
            onComplete: updateLogoContrast,
          });
        },
        onRefresh: (self) => {
          if (self.isActive) {
            gsap.set(brandEl, { x: getLeftOffset(), scale: 0.85 });
          } else {
            gsap.set(brandEl, { x: 0, scale: 1 });
          }
          scheduleContrast();
        },
      });

      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: scheduleContrast,
      });

      if (typeof ResizeObserver !== 'undefined') {
        resizeObserver = new ResizeObserver(() => {
          if (trigger.isActive) {
            gsap.set(brandEl, { x: getLeftOffset() });
          }
          scheduleContrast();
        });
        resizeObserver.observe(barEl);
      }
    }, headerRef);

    updateLogoContrast();
    window.addEventListener('scroll', scheduleContrast, { passive: true });
    window.addEventListener('resize', scheduleContrast, { passive: true });

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      window.removeEventListener('scroll', scheduleContrast);
      window.removeEventListener('resize', scheduleContrast);
      resizeObserver?.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <header ref={headerRef} className={styles.header}>
      <div ref={barRef} className={styles.bar}>
        <Link
          ref={brandRef}
          href="/"
          className={styles.brand}
          aria-label="Sambodhi Retreat, home"
        >
          <Image
            src="/images/logo.webp"
            alt="Sambodhi Retreat"
            width={74}
            height={74}
            className={[
              styles.brandImg,
              styles.brandImgLight,
              logoDark ? styles.brandImgHidden : '',
            ]
              .filter(Boolean)
              .join(' ')}
            priority
          />
          <Image
            src="/images/logo-landing.webp"
            alt=""
            width={74}
            height={74}
            className={[
              styles.brandImg,
              styles.brandImgDark,
              logoDark ? styles.brandImgVisible : '',
            ]
              .filter(Boolean)
              .join(' ')}
            priority
          />
        </Link>
      </div>
    </header>
  );
}
