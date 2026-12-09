import { BookingPrototype } from '@/components/shared/BookingPrototype';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { DHANBAD_PROPERTY } from '@/data/properties/dhanbad';
import { buildMetadata } from '@/lib/seo';
import styles from '../dhanbad.module.css';

export const metadata = buildMetadata({
  title: 'Booking — Sambodhi Retreat Dhanbad',
  description:
    'Visual booking layout prototype for Sambodhi Retreat Dhanbad. Online reservations are not yet available; please call +91 72800 23024 or email infodhanbad@sambodhiretreat.com.',
  canonicalPath: '/dhanbad/booking',
  ogImage: '/images/dhanbad/destination.webp',
});

const DHANBAD_PLACEHOLDER_OPTIONS = [
  {
    value: 'pending',
    label: 'Accommodation categories pending owner verification',
  },
];

export default function DhanbadBookingPage() {
  return (
    <main>
      <section className={styles.section}>
        <div className={styles.container}>
          <Breadcrumbs
            items={[
              { name: 'Home', path: '/' },
              { name: 'Dhanbad', path: '/dhanbad' },
              { name: 'Booking', path: '/dhanbad/booking' },
            ]}
          />

          <SectionHeading
            eyebrow="Dhanbad Reservations"
            title="Plan Your Stay in Dhanbad"
            lead="Preview our Dhanbad booking layout below. Accommodation categories, rates, and online booking are not yet active; please contact the Dhanbad desk directly."
            as="h1"
          />

          <div className={styles.noticeWrap}>
            <BookingPrototype
              propertyName={DHANBAD_PROPERTY.name}
              accommodationOptions={DHANBAD_PLACEHOLDER_OPTIONS}
              contactPhone="+91 72800 23024 / 16"
              contactEmail="infodhanbad@sambodhiretreat.com"
            />
          </div>

          <div className={styles.actions}>
            <Button href="/contact" variant="primary">
              Send Direct Email Enquiry
            </Button>
            <Button href="tel:+917280023024" external variant="secondary">
              Call +91 72800 23024
            </Button>
            <Button href="/dhanbad" variant="ghost">
              Back to Dhanbad
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
