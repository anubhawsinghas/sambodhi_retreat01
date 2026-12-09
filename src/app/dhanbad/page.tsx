import { LegacyPropertyHome } from '@/components/legacy-home/LegacyPropertyHome';
import { DHANBAD_PROPERTY } from '@/data/properties/dhanbad';
import { DHANBAD_LEGACY_HOME } from '@/data/properties/legacy-home';
import { SITE_URL } from '@/lib/constants';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata(DHANBAD_PROPERTY.seo);

export default function DhanbadHomePage() {
  const lodgingJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    name: DHANBAD_PROPERTY.name,
    url: `${SITE_URL}/dhanbad`,
    telephone: '+91 72800 23024',
    email: DHANBAD_PROPERTY.contact.emails[0],
  };

  return (
    <>
      <LegacyPropertyHome config={DHANBAD_LEGACY_HOME} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(lodgingJsonLd) }}
      />
    </>
  );
}
