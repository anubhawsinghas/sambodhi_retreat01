import {
  PropertyNav,
  type PropertyNavLink,
} from '@/components/layout/property-nav/PropertyNav';

const DHANBAD_LINKS: PropertyNavLink[] = [
  { href: '/dhanbad', label: 'Overview' },
  { href: '/dhanbad/accommodations', label: 'Accommodations' },
  { href: '/dhanbad/dining', label: 'Dining' },
  { href: '/dhanbad/experiences', label: 'Experiences' },
  { href: '/dhanbad/gallery', label: 'Gallery' },
  { href: '/book?property=dhanbad', label: 'Booking' },
];

export default function DhanbadLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <PropertyNav
        propertyName="Dhanbad, Jharkhand"
        basePath="/dhanbad"
        links={DHANBAD_LINKS}
      />
      {children}
    </>
  );
}
