import { BookingPrototype } from '@/components/shared/BookingPrototype';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { BODHGAYA_PROPERTY } from '@/data/properties/bodhgaya';
import { buildMetadata } from '@/lib/seo';
import styles from '../bodhgaya.module.css';

export const metadata = buildMetadata({
  title: 'Booking — Sambodhi Retreat Bodhgaya',
  description:
    'Visual booking layout prototype for Sambodhi Retreat Bodhgaya. Online reservations are not yet active; please call +91 74885 35210 or email info@sambodhiretreat.com.',
  canonicalPath: '/bodhgaya/booking',
  ogImage: '/images/bodhgaya/hero-main.webp',
});

export default function BodhgayaBookingPage() {
  const accommodationOptions = BODHGAYA_PROPERTY.rooms.map((room) => ({
    value: room.slug,
    label: `${room.name} (${room.price.displayText})`,
  }));

  return (
    <main>
      <section className={styles.section}>
        <div className={styles.container}>
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Bodhgaya', path: '/bodhgaya' },
              { name: 'Booking', path: '/bodhgaya/booking' },
            ]}
          />

          <SectionHeading
            eyebrow="Bodhgaya Reservations"
            title="Plan Your Stay in Bodhgaya"
            lead="Preview our Bodhgaya booking layout below. Online booking submission is disabled while reservations remain handled directly by phone and email."
            as="h1"
          />

          <div className={styles.galleryWrap}>
            <BookingPrototype
              propertyName={BODHGAYA_PROPERTY.name}
              accommodationOptions={accommodationOptions}
              contactPhone="+91 74885 35210"
              contactEmail="info@sambodhiretreat.com"
            />
          </div>

          <div className={styles.actions}>
            <Button href="/contact" variant="primary">
              Send Direct Email Enquiry
            </Button>
            <Button href="tel:+917488535210" external variant="secondary">
              Call +91 74885 35210
            </Button>
            <Button href="/bodhgaya/accommodations" variant="ghost">
              Browse Accommodations
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
