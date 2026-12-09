import Link from 'next/link';
import {
  AccommodationsPageClient,
  type AccommodationDisplayItem,
} from '@/components/legacy-home/AccommodationsPageClient';
import styles from '@/components/legacy-home/AccommodationsPage.module.css';
import { EditorialPageShell } from '@/components/legacy-home/EditorialPageShell';
import { LegacyBtnArrow } from '@/components/legacy-home/LegacyIcons';
import { BODHGAYA_ROOMS } from '@/data/properties/bodhgaya-rooms';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Rooms & Suites — Sambodhi Retreat Bodhgaya',
  description:
    'Sixty rooms, twelve large suites and four family rooms across seven accommodation categories in Bodhgaya, Bihar.',
  canonicalPath: '/bodhgaya/accommodations',
  ogImage: '/images/legacy/accommandation.webp',
});

const CURVE_TOP_PATH = 'M0,150 H1440 V28 C1230,22 1040,16 760,40 C480,64 300,150 0,150 Z';

const STANDARD_AMENITIES = [
  'King-sized bed with blanket',
  'Wardrobe and closet inside the room',
  'TV with a large selection of channels',
  'Work desk and a pair of chairs',
  'Complimentary mineral water',
  'Eco-friendly premium toiletries',
  'Tea and coffee maker with milk, sugar and tea',
  'Bathrobe and bath slippers',
  '24-hour room service',
  'Laundry and dry-cleaning service',
];

const BODHGAYA_DISPLAY_ROOMS: AccommodationDisplayItem[] = BODHGAYA_ROOMS.map((room) => ({
  id: room.id,
  name: room.name,
  category: room.category,
  description: room.description,
  price: room.price.displayText,
  occupancy: room.capacityLabel,
  bed: room.bedType,
  image: room.images[0]?.src ?? '/images/legacy/accommandation.webp',
  imageAlt: room.images[0]?.alt ?? room.name,
  detailsHref: `/bodhgaya/accommodations/${room.slug}`,
  bookingHref: '/book?property=bodhgaya',
}));

export default function BodhgayaAccommodationsPage() {
  return (
    <EditorialPageShell
      breadcrumbLabel="accommodations"
      heroTitle={
        <>
          Rooms &amp; <em>Suites</em>
        </>
      }
      heroTagline="Sixty rooms, twelve large suites and four family rooms — each built for the weather it sits in."
      heroImage="/images/legacy/accommandation.webp"
      heroImageAlt="Rooms and Suites at Sambodhi Retreat Bodhgaya"
      bookingHref="/book?property=bodhgaya"
    >
      <AccommodationsPageClient
        eyebrow="Bodhgaya Stays"
        headingLead="Seven ways to sleep"
        headingEm="on one estate"
        lede="Stay surrounded by river, garden and quiet. Each accommodation type is a distinct architectural response to the Bodhgaya climate."
        items={BODHGAYA_DISPLAY_ROOMS}
      />

      {/* Sage Standard Amenities Band */}
      <section className={styles.amenitiesSection} aria-labelledby="amenities-heading">
        <div className={`${styles.curveTop} ${styles.curveCream}`} aria-hidden="true">
          <svg viewBox="0 0 1440 150" preserveAspectRatio="none">
            <path d={CURVE_TOP_PATH} />
          </svg>
        </div>

        <div className={styles.wrap}>
          <div className={styles.amenitiesSplit}>
            <div>
              <p className={styles.eyebrow}>
                <span className={styles.eyebrowDot} aria-hidden="true" />
                <span>In Every Room</span>
              </p>
              <h2 id="amenities-heading" className={styles.heading}>
                The same ten things, <em>everywhere</em>
              </h2>
              <p className={styles.lede}>
                Whichever cottage or studio you book, these essentials come as standard.
              </p>
            </div>

            <ul className={styles.amenitiesList}>
              {STANDARD_AMENITIES.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Forest Green Closing Band */}
      <section className={styles.closingSection}>
        <div className={`${styles.curveTop} ${styles.curveSage}`} aria-hidden="true">
          <svg viewBox="0 0 1440 150" preserveAspectRatio="none">
            <path d={CURVE_TOP_PATH} />
          </svg>
        </div>

        <div className={styles.wrap}>
          <p className={styles.eyebrow} style={{ justifyContent: 'center' }}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span>Direct Reservations</span>
          </p>
          <h2 className={styles.closingHeading}>
            Rooms from &#8377;3,000 <em>per night</em>
          </h2>
          <p className={styles.closingText}>
            Rates shown are starting rates published by the resort and vary by date, occupancy
            and season. Plan your stay or contact our Bodhgaya desk at +91 74885 35210.
          </p>
          <div className={styles.closingActions}>
            <Link className={styles.btnGold} href="/book?property=bodhgaya">
              <span>Check Availability</span>
              <LegacyBtnArrow />
            </Link>
            <Link className={styles.btnLight} href="/contact">
              <span>Ask a Question</span>
            </Link>
          </div>
        </div>
      </section>
    </EditorialPageShell>
  );
}
