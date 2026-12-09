'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  BODHGAYA_LEGACY_HOME,
  DHANBAD_LEGACY_HOME,
} from '@/data/properties/legacy-home';
import { CustomCursor } from './CustomCursor';
import { FooterSection } from './FooterSection';
import { LegacyPhoneIcon } from './LegacyIcons';
import styles from './EditorialPageShell.module.css';

export interface EditorialPageShellProps {
  breadcrumbLabel: string;
  heroTitle: ReactNode;
  heroTagline: string;
  heroImage: string;
  heroImageAlt: string;
  bookingHref?: string;
  homeHref?: string;
  children: ReactNode;
}

function isRgbLight(colorStr: string): boolean | null {
  const match = colorStr.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/i);
  if (!match) return null;
  const alpha = match[4] !== undefined ? parseFloat(match[4]) : 1;
  if (alpha < 0.15) return null;
  const r = Number(match[1]);
  const g = Number(match[2]);
  const b = Number(match[3]);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.55;
}

export function EditorialPageShell({
  breadcrumbLabel,
  heroTitle,
  heroTagline,
  heroImage,
  heroImageAlt,
  bookingHref = '/book',
  homeHref,
  children,
}: EditorialPageShellProps) {
  const pathname = usePathname();
  const resolvedHomeHref =
    homeHref ??
    (pathname?.startsWith('/dhanbad')
      ? '/dhanbad'
      : pathname?.startsWith('/bodhgaya')
        ? '/bodhgaya'
        : '/');

  const footerConfig =
    resolvedHomeHref === '/dhanbad' ? DHANBAD_LEGACY_HOME : BODHGAYA_LEGACY_HOME;

  const headerRef = useRef<HTMLElement>(null);
  const [onLight, setOnLight] = useState(false);

  useEffect(() => {
    const detectBackground = () => {
      if (typeof document === 'undefined' || !document.elementsFromPoint) return;
      const probeY = 40;
      const probeX = Math.round(window.innerWidth / 2);
      const stack = document.elementsFromPoint(probeX, probeY);
      const headerEl = headerRef.current;

      for (const el of stack) {
        if (headerEl && (el === headerEl || headerEl.contains(el))) continue;
        let curr: HTMLElement | null = el as HTMLElement;
        while (curr && curr !== document.documentElement) {
          const bg = window.getComputedStyle(curr).backgroundColor;
          const light = isRgbLight(bg);
          if (light !== null) {
            setOnLight(light);
            return;
          }
          curr = curr.parentElement;
        }
      }
      setOnLight(false);
    };

    detectBackground();
    window.addEventListener('scroll', detectBackground, { passive: true });
    window.addEventListener('resize', detectBackground, { passive: true });
    return () => {
      window.removeEventListener('scroll', detectBackground);
      window.removeEventListener('resize', detectBackground);
    };
  }, []);

  return (
    <div className={styles.shell}>
      <CustomCursor />

      <header
        ref={headerRef}
        className={[styles.header, onLight ? styles.headerOnLight : '']
          .filter(Boolean)
          .join(' ')}
      >
        <Link
          href={resolvedHomeHref}
          className={styles.brand}
          aria-label="Sambodhi Retreat, home"
        >
          <Image
            src={onLight ? '/images/logo-landing.webp' : '/images/logo.webp'}
            alt="Sambodhi Retreat"
            width={68}
            height={58}
            className={styles.logo}
            priority
          />
        </Link>

        <div className={styles.actions}>
          <Link href={bookingHref} className={styles.bookBtn}>
            Book a Stay
          </Link>
          <a
            href={footerConfig.phonePrimaryHref}
            className={styles.callBtn}
            aria-label="Call Sambodhi Retreat"
          >
            <LegacyPhoneIcon />
          </a>
        </div>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroBg} aria-hidden="true">
          <Image
            src={heroImage}
            alt={heroImageAlt}
            fill
            sizes="100vw"
            className={styles.heroImg}
            priority
          />
        </div>
        <div className={styles.heroScrim} aria-hidden="true" />

        <div className={styles.heroContent}>
          <nav className={styles.crumbs} aria-label="Breadcrumb">
            <Link href={resolvedHomeHref}>Home</Link>
            <span aria-hidden="true">/</span>
            <span>{breadcrumbLabel}</span>
          </nav>
          <h1 className={styles.heroTitle}>{heroTitle}</h1>
          <p className={styles.heroTag}>{heroTagline}</p>
        </div>

        <div className={styles.heroWave} aria-hidden="true">
          <svg viewBox="0 0 1440 150" preserveAspectRatio="none">
            <path d="M0,150 H1440 V28 C1230,22 1040,16 760,40 C480,64 300,150 0,150 Z" />
          </svg>
        </div>
      </section>

      <main>{children}</main>

      <FooterSection config={footerConfig} />
    </div>
  );
}
