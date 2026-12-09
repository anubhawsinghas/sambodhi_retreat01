'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, Phone, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { HomeNav } from '@/components/home/HomeNav';
import { Button } from '@/components/ui/Button';
import { isLegacyShellRoute } from '@/lib/legacy-routes';
import styles from './Header.module.css';

interface NavLinkItem {
  href: string;
  label: string;
}

const GLOBAL_NAV: NavLinkItem[] = [
  { href: '/', label: 'Destinations' },
  { href: '/bodhgaya', label: 'Bodhgaya' },
  { href: '/dhanbad', label: 'Dhanbad' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  if (pathname === '/') {
    return <HomeNav />;
  }

  if (isLegacyShellRoute(pathname)) {
    return null;
  }

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.brand} aria-label="Sambodhi Retreat Home">
          <Image
            src="/images/logo.webp"
            alt="Sambodhi Retreat"
            width={46}
            height={46}
            className={styles.logo}
            priority
          />
          <span className={styles.brandText}>Sambodhi Retreat</span>
        </Link>

        <nav aria-label="Primary" className={styles.desktopNav}>
          {GLOBAL_NAV.map((item) => {
            const active =
              item.href === '/'
                ? pathname === '/'
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={[styles.navLink, active ? styles.navLinkActive : '']
                  .filter(Boolean)
                  .join(' ')}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className={styles.actions}>
          <a
            href="tel:+917488535210"
            aria-label="Call Bodhgaya Reservations"
            className={styles.iconBtn}
          >
            <Phone size={18} aria-hidden="true" />
          </a>

          <div className={styles.desktopBook}>
            <Button href="/book?property=bodhgaya" variant="pill">
              Book Bodhgaya
            </Button>
          </div>

          <button
            ref={menuBtnRef}
            type="button"
            aria-label="Open navigation menu"
            aria-expanded={open}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setOpen(true)}
            className={styles.menuBtn}
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className={styles.drawerBackdrop}
        >
          <div className={styles.drawerTop}>
            <span className={styles.drawerBrand}>Sambodhi Retreat</span>
            <button
              ref={closeBtnRef}
              type="button"
              aria-label="Close navigation menu"
              onClick={() => {
                setOpen(false);
                menuBtnRef.current?.focus();
              }}
              className={styles.drawerClose}
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile" className={styles.drawerNav}>
            {GLOBAL_NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={styles.drawerLink}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className={styles.drawerFooter}>
            <a href="tel:+917488535210">Bodhgaya: +91 74885 35210</a>
            <a href="tel:+917280023024">Dhanbad: +91 72800 23024</a>
            <Button href="/book?property=bodhgaya" variant="pill">
              Book Bodhgaya Stay
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
