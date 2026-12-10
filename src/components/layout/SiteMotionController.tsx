'use client';

import Lenis from 'lenis';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';
import { getGsapPlugins, prefersReducedMotion } from '@/lib/gsap';

export function SiteMotionController() {
  const pathname = usePathname();

  // 1. Global Lenis smooth scroll synced with GSAP ScrollTrigger + anchor links
  useEffect(() => {
    if (pathname?.startsWith('/admin') || prefersReducedMotion()) return;

    const { gsap, ScrollTrigger } = getGsapPlugins();
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    const onAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const dest = document.querySelector(hash) as HTMLElement | null;
      if (!dest) return;

      event.preventDefault();
      lenis.scrollTo(dest, { duration: 1.2 });
    };

    document.addEventListener('click', onAnchorClick);

    return () => {
      document.removeEventListener('click', onAnchorClick);
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, [pathname]);

  // 2. GSAP + ScrollTrigger + SplitText animations for all internal/property routes
  // (The root `/` route runs its own bespoke choreography in HomeHeroSlideshow & HomeReveal)
  useEffect(() => {
    if (pathname === '/' || pathname?.startsWith('/admin') || prefersReducedMotion()) return;
    if (typeof IntersectionObserver === 'undefined') return;

    const mainEl = document.getElementById('main');
    if (!mainEl) return;

    const { gsap, ScrollTrigger, SplitText } = getGsapPlugins();
    const isMobile = window.innerWidth < 768;
    const travel = isMobile ? 12 : 20;
    const vh = window.innerHeight || 900;
    const splits: Array<ReturnType<typeof SplitText.create>> = [];

    const ctx = gsap.context(() => {
      // Hero / page H1 masked line/word reveal (keeps full contrast opacity: 1)
      const h1 = mainEl.querySelector('h1');
      if (h1 && h1.textContent?.trim()) {
        const split = SplitText.create(h1, {
          type: 'lines,words',
          mask: 'lines',
          tag: 'span',
          aria: 'none',
        });
        splits.push(split);

        gsap.from(split.words, {
          yPercent: 105,
          duration: isMobile ? 0.65 : 0.85,
          stagger: isMobile ? 0.03 : 0.05,
          ease: 'power3.out',
          clearProps: 'transform',
          onComplete: () => split.revert(),
        });
      }

      // Section H2 masked line/word reveals on scroll
      const headings = Array.from(mainEl.querySelectorAll('h2')).filter(
        (h2) => Boolean(h2.textContent?.trim())
      );
      headings.forEach((h2) => {
        const split = SplitText.create(h2, {
          type: 'lines,words',
          mask: 'lines',
          tag: 'span',
          aria: 'none',
        });
        splits.push(split);

        gsap.from(split.words, {
          yPercent: 105,
          duration: isMobile ? 0.62 : 0.8,
          stagger: 0.035,
          ease: 'power3.out',
          clearProps: 'transform',
          onComplete: () => split.revert(),
          scrollTrigger: {
            trigger: h2,
            start: 'top 90%',
            once: true,
          },
        });
      });

      // Below-the-fold section & card reveals on scroll (above-fold stays opacity: 1 for instant WCAG contrast)
      const blocks = Array.from(
        mainEl.querySelectorAll('main > section, article')
      ).slice(1, 24);
      blocks.forEach((block) => {
        const rect = block.getBoundingClientRect();
        if (rect.top <= vh * 0.95) {
          gsap.from(block, {
            y: travel,
            duration: isMobile ? 0.55 : 0.72,
            ease: 'power3.out',
            clearProps: 'transform',
          });
          return;
        }

        gsap.from(block, {
          opacity: 0,
          y: travel,
          duration: isMobile ? 0.6 : 0.78,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: block,
            start: 'top 90%',
            once: true,
          },
        });
      });

      ScrollTrigger.refresh();
    }, mainEl);

    return () => {
      splits.forEach((s) => s.revert());
      ctx.revert();
    };
  }, [pathname]);

  return null;
}
