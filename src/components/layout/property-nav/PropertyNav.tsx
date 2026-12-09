'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { isLegacyShellRoute } from '@/lib/legacy-routes';
import styles from './PropertyNav.module.css';

export interface PropertyNavLink {
  href: string;
  label: string;
}

interface PropertyNavProps {
  propertyName: string;
  basePath: string;
  links: PropertyNavLink[];
}

export function PropertyNav({ propertyName, basePath, links }: PropertyNavProps) {
  const pathname = usePathname();

  if (pathname === basePath || isLegacyShellRoute(pathname)) {
    return null;
  }

  return (
    <div className={styles.bar}>
      <div className={styles.inner}>
        <span className={styles.propertyLabel}>{propertyName}</span>
        <nav aria-label={`${propertyName} sections`} className={styles.nav}>
          {links.map((item) => {
            const active =
              item.href === basePath
                ? pathname === basePath
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={[styles.link, active ? styles.linkActive : '']
                  .filter(Boolean)
                  .join(' ')}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
