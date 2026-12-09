'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { getGsapPlugins, prefersReducedMotion } from './gsapHome';
import styles from './HomeHeroSlideshow.module.css';

interface HeroSlide {
  src: string;
  alt: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    src: '/images/bodhgaya/hero-main.webp',
    alt: 'Sambodhi Retreat architecture and lush gardens surrounded by trees',
  },
  {
    src: '/images/bodhgaya/destination.webp',
    alt: 'Sambodhi Retreat Bodhgaya courtyard illuminated at dusk',
  },
  {
    src: '/images/shared/story-grounds-1.webp',
    alt: 'Tree-lined pathway and manicured lawns at Sambodhi Retreat',
  },
  {
    src: '/images/bodhgaya/gallery/nature.webp',
    alt: 'Peaceful natural greenery and open grounds at Sambodhi Retreat',
  },
];

const SLIDE_INTERVAL_MS = 6500;

export function HomeHeroSlideshow() {
  const heroRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl || prefersReducedMotion()) return;

    const { gsap, SplitText } = getGsapPlugins();
    let currentIndex = 0;
    let intervalId: number | undefined;
    let titleSplit: ReturnType<typeof SplitText.create> | undefined;

    const ctx = gsap.context(() => {
      const slides = slideRefs.current.filter(
        (node): node is HTMLDivElement => node !== null
      );

      // Initialize slide layers: first visible, rest hidden
      slides.forEach((slide, index) => {
        gsap.set(slide, {
          opacity: index === 0 ? 1 : 0,
          scale: index === 0 ? 1.05 : 1.0,
          zIndex: index === 0 ? 1 : 0,
        });
      });

      // A. Background cinematic entrance + gentle zoom
      if (stageRef.current) {
        gsap.from(stageRef.current, {
          opacity: 0.72,
          duration: 1.4,
          ease: 'power2.out',
          clearProps: 'opacity',
        });
      }

      if (slides[0]) {
        gsap.to(slides[0], {
          scale: 1.0,
          duration: 7.2,
          ease: 'none',
        });
      }

      // C, D, E. Staggered hero typography (SplitText masked reveal) & CTA entrance
      const tl = gsap.timeline({ delay: 0.15 });

      if (titleRef.current) {
        titleSplit = SplitText.create(titleRef.current, {
          type: 'lines,words',
          mask: 'lines',
          tag: 'span',
          aria: 'none',
        });

        tl.from(titleSplit.words, {
          yPercent: 105,
          opacity: 0,
          duration: 0.95,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          onComplete: () => {
            titleSplit?.revert();
          },
        });
      }

      if (descRef.current) {
        tl.from(
          descRef.current,
          {
            opacity: 0,
            y: 18,
            duration: 0.8,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        );
      }

      if (ctaRef.current) {
        tl.from(
          ctaRef.current,
          {
            opacity: 0,
            y: 12,
            scale: 0.96,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          },
          '-=0.45'
        );
      }

      // Background slideshow crossfade + slow Ken Burns zoom (text/logo/CTA stay stable)
      if (slides.length > 1) {
        intervalId = window.setInterval(() => {
          const prevIndex = currentIndex;
          const nextIndex = (currentIndex + 1) % slides.length;
          currentIndex = nextIndex;

          const prevSlide = slides[prevIndex];
          const nextSlide = slides[nextIndex];
          if (!prevSlide || !nextSlide) return;

          gsap.set(nextSlide, { zIndex: 2, opacity: 0, scale: 1.0 });
          gsap.set(prevSlide, { zIndex: 1 });

          gsap.to(nextSlide, {
            opacity: 1,
            duration: 1.4,
            ease: 'power2.inOut',
          });

          gsap.to(nextSlide, {
            scale: 1.055,
            duration: 7.2,
            ease: 'none',
          });

          gsap.to(prevSlide, {
            opacity: 0,
            duration: 1.4,
            ease: 'power2.inOut',
            onComplete: () => {
              gsap.set(prevSlide, { zIndex: 0, scale: 1.0 });
              gsap.set(nextSlide, { zIndex: 1 });
            },
          });
        }, SLIDE_INTERVAL_MS);
      }
    }, heroRef);

    return () => {
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
      }
      titleSplit?.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section ref={heroRef} className={styles.hero} aria-label="Sambodhi Retreat">
      <div ref={stageRef} className={styles.stage} aria-hidden="true">
        {HERO_SLIDES.map((slide, index) => (
          <div
            key={slide.src}
            ref={(el) => {
              slideRefs.current[index] = el;
            }}
            className={styles.slide}
            style={{ opacity: index === 0 ? 1 : 0 }}
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className={styles.image}
            />
          </div>
        ))}
      </div>

      <div className={styles.scrim} aria-hidden="true" />

      <div className={styles.contentWrap}>
        <p ref={descRef} className={styles.description}>
          Discover a peaceful retreat where nature, comfort and meaningful
          experiences come together.
        </p>

        <h1 ref={titleRef} className={styles.title}>
          <span className={styles.titleLine}>Escape Into</span>{' '}
          <span className={styles.titleLine}>Tranquility</span>
        </h1>

        <div ref={ctaRef} className={styles.actions}>
          <Link href="#discover" className={styles.outlineCta}>
            Explore the Retreat
          </Link>
        </div>
      </div>
    </section>
  );
}
