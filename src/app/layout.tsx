import type { Metadata } from 'next';
import localFont from 'next/font/local';
import { Footer } from '@/components/layout/footer/Footer';
import { FooterGate } from '@/components/layout/footer/FooterGate';
import { Header } from '@/components/layout/header/Header';
import { SiteMotionController } from '@/components/layout/SiteMotionController';
import { CookieConsentBanner } from '@/components/shared/CookieConsentBanner';
import { SITE_URL } from '@/lib/constants';
import '@/styles/tokens.css';
import '@/styles/globals.css';

const cormorant = localFont({
  src: [
    { path: './fonts/cormorant-garamond-normal-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/cormorant-garamond-normal-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/cormorant-garamond-normal-600.woff2', weight: '600', style: 'normal' },
    { path: './fonts/cormorant-garamond-italic-400.woff2', weight: '400', style: 'italic' },
    { path: './fonts/cormorant-garamond-italic-500.woff2', weight: '500', style: 'italic' },
    { path: './fonts/cormorant-garamond-italic-600.woff2', weight: '600', style: 'italic' },
  ],
  variable: '--font-cormorant',
  display: 'swap',
});

const manrope = localFont({
  src: [
    { path: './fonts/manrope-normal-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/manrope-normal-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/manrope-normal-600.woff2', weight: '600', style: 'normal' },
    { path: './fonts/manrope-normal-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-manrope',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Sambodhi Retreat — A Stay Designed Around Nature',
    template: '%s | Sambodhi Retreat',
  },
  description:
    'Sambodhi Retreat hospitality destinations in Bodhgaya, Bihar and Dhanbad, Jharkhand.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable}`}>
      <body>
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <SiteMotionController />
        <Header />
        <div id="main">{children}</div>
        <FooterGate>
          <Footer />
        </FooterGate>
        <CookieConsentBanner />
      </body>
    </html>
  );
}
