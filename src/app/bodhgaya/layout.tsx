import {
  PropertyNav,
  type PropertyNavLink,
} from '@/components/layout/property-nav/PropertyNav';

const BODHGAYA_LINKS: PropertyNavLink[] = [
  { href: '/bodhgaya', label: 'Overview' },
  { href: '/bodhgaya/accommodations', label: 'Accommodations' },
  { href: '/bodhgaya/dining', label: 'Dining' },
  { href: '/bodhgaya/banquet-halls', label: 'Banquet Halls' },
  { href: '/bodhgaya/event-venue', label: 'Event Venue' },
  { href: '/bodhgaya/gallery', label: 'Gallery' },
  { href: '/book?property=bodhgaya', label: 'Booking' },
];

export default function BodhgayaLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <PropertyNav
        propertyName="Bodhgaya, Bihar"
        basePath="/bodhgaya"
        links={BODHGAYA_LINKS}
      />
      {children}
    </>
  );
}
