'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import { HomeFooter } from '@/components/home/HomeFooter';
import { isLegacyShellRoute } from '@/lib/legacy-routes';

export function FooterGate({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname === '/') {
    return <HomeFooter />;
  }
  if (isLegacyShellRoute(pathname)) {
    return null;
  }
  return <>{children}</>;
}
