import localFont from 'next/font/local';
import type { CSSProperties, ReactNode } from 'react';

const inter = localFont({
  src: [
    { path: '../fonts/inter-normal-400.woff2', weight: '400', style: 'normal' },
    { path: '../fonts/inter-normal-500.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/inter-normal-600.woff2', weight: '600', style: 'normal' },
    { path: '../fonts/inter-normal-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-inter',
  display: 'swap',
});

export default function AdminLayout({ children }: { children: ReactNode }) {
  const adminFontStyle = {
    fontFamily: 'var(--font-inter), Inter, -apple-system, BlinkMacSystemFont, sans-serif',
    '--font-sans': 'var(--font-inter), Inter, -apple-system, BlinkMacSystemFont, sans-serif',
    '--font-display': 'var(--font-inter), Inter, -apple-system, BlinkMacSystemFont, sans-serif',
  } as CSSProperties;

  return (
    <div className={`${inter.className} ${inter.variable}`} style={adminFontStyle}>
      {children}
    </div>
  );
}
