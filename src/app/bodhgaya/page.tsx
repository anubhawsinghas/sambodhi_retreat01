import { LegacyPropertyHome } from '@/components/legacy-home/LegacyPropertyHome';
import { BODHGAYA_PROPERTY } from '@/data/properties/bodhgaya';
import { BODHGAYA_LEGACY_HOME } from '@/data/properties/legacy-home';
import { SITE_URL } from '@/lib/constants';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata(BODHGAYA_PROPERTY.seo);

export default function BodhgayaHomePage() {
  const resortJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Resort',
    name: BODHGAYA_PROPERTY.name,
    description: BODHGAYA_PROPERTY.seo.description,
    url: `${SITE_URL}/bodhgaya`,
    telephone: BODHGAYA_PROPERTY.contact.phones[0],
    email: BODHGAYA_PROPERTY.contact.emails[0],
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Hathiyar, Bodhgaya',
      addressLocality: 'Gaya',
      addressRegion: 'Bihar',
      postalCode: '824231',
      addressCountry: 'IN',
    },
  };

  return (
    <>
      <LegacyPropertyHome config={BODHGAYA_LEGACY_HOME} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(resortJsonLd) }}
      />
    </>
  );
}
