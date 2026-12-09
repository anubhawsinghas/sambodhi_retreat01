'use client';

import type { ReactNode } from 'react';
import { useEffect, useRef } from 'react';
import { getGsapPlugins, prefersReducedMotion } from './gsapHome';

export type HomeRevealVariant =
  | 'fade-up'
  | 'clip-reveal'
  | 'stagger-children'
  | 'text-reveal';

interface HomeRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: HomeRevealVariant;
}

export function HomeReveal({
  children,
  className,
  delay = 0,
  variant = 'fade-up',
}: HomeRevealProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const { gsap, SplitText } = getGsapPlugins();
    const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
    const travel = isMobile ? 14 : 24;
    let split: ReturnType<typeof SplitText.create> | undefined;

    const ctx = gsap.context(() => {
      if (variant === 'text-reveal') {
        split = SplitText.create(el, {
          type: 'lines,words',
          mask: 'lines',
          tag: 'span',
          aria: 'none',
        });

        gsap.from(split.words, {
          yPercent: 105,
          opacity: 0,
          duration: isMobile ? 0.68 : 0.88,
          delay,
          stagger: isMobile ? 0.03 : 0.045,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          onComplete: () => {
            split?.revert();
          },
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
        return;
      }

      if (variant === 'stagger-children') {
        const items = el.querySelectorAll('[data-reveal-item]');
        const targets = items.length > 0 ? items : el.children;
        gsap.from(targets, {
          opacity: 0,
          y: travel,
          duration: isMobile ? 0.65 : 0.82,
          delay,
          stagger: isMobile ? 0.08 : 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
        return;
      }

      if (variant === 'clip-reveal') {
        gsap.from(el, {
          opacity: 0,
          scale: isMobile ? 1.01 : 1.03,
          y: isMobile ? 12 : 18,
          duration: isMobile ? 0.75 : 0.95,
          delay,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        });
        return;
      }

      gsap.from(el, {
        opacity: 0,
        y: travel,
        duration: isMobile ? 0.65 : 0.85,
        delay,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true,
        },
      });
    }, rootRef);

    return () => {
      split?.revert();
      ctx.revert();
    };
  }, [delay, variant]);

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  );
}
