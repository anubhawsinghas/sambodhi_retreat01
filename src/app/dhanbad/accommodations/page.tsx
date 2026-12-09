import Link from 'next/link';
import {
  AccommodationsPageClient,
  type AccommodationDisplayItem,
} from '@/components/legacy-home/AccommodationsPageClient';
import styles from '@/components/legacy-home/AccommodationsPage.module.css';
import { EditorialPageShell } from '@/components/legacy-home/EditorialPageShell';
import { LegacyBtnArrow } from '@/components/legacy-home/LegacyIcons';
import { DHANBAD_PROPERTY } from '@/data/properties/dhanbad';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Accommodations — Sambodhi Retreat Dhanbad',
  description:
    'Explore Tree Cottages, Honeymoon Cottage, Gol Building, Sweet Rooms, and Buddha Heights at Sambodhi Retreat Dhanbad. Call +91 72800 23024.',
  canonicalPath: '/dhanbad/accommodations',
  ogImage: '/images/dhanbad/tree-cottage.webp',
});

const CURVE_TOP_PATH = 'M0,150 H1440 V28 C1230,22 1040,16 760,40 C480,64 300,150 0,150 Z';

const DHANBAD_DISPLAY_ROOMS: AccommodationDisplayItem[] = DHANBAD_PROPERTY.rooms.map((room) => ({
  id: room.id,
  name: room.name,
  category: room.category,
  description: room.description,
  price: room.price.displayText,
  occupancy: room.capacityLabel,
  bed: room.bedType,
  image: room.images[0]?.src ?? '/images/dhanbad/tree-cottage.webp',
  imageAlt: room.images[0]?.alt ?? room.name,
  bookingHref: '/book?property=dhanbad',
}));

export default function DhanbadAccommodationsPage() {
  return (
    <EditorialPageShell
      breadcrumbLabel="accommodations"
      heroTitle={
        <>
          Suites &amp; <em>Cottages</em> in Dhanbad
        </>
      }
      heroTagline="Tree Cottages, Honeymoon Cottages, Gol Building, Sweet Rooms, and Buddha Heights along Uttrayan NH-2, Gobindpur."
      heroImage="/images/dhanbad/tree-cottage.webp"
      heroImageAlt="Tree Cottages at Sambodhi Retreat Dhanbad"
      bookingHref="/book?property=dhanbad"
    >
      <AccommodationsPageClient
        eyebrow="Dhanbad Stays"
        headingLead="Five distinct ways"
        headingEm="to stay in Gobindpur"
        lede="Surrounded by lush greenery in Jealgora, every room and cottage pairs natural timber warmth with attentive 24-hour hospitality."
        items={DHANBAD_DISPLAY_ROOMS}
      />

      <section className={styles.closingSection}>
        <div className={`${styles.curveTop} ${styles.curveCream}`} aria-hidden="true">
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
            Uttrayan NH-2, Jealgora, Gobindpur, Dhanbad, Jharkhand &mdash; 828109 &middot; Call
            +91 72800 23024 or email infodhanbad@sambodhiretreat.com.
          </p>
          <div className={styles.closingActions}>
            <Link className={styles.btnGold} href="/book?property=dhanbad">
              <span>Book Your Stay</span>
              <LegacyBtnArrow />
            </Link>
            <Link className={styles.btnLight} href="/dhanbad">
              <span>Back to Dhanbad</span>
            </Link>
          </div>
        </div>
      </section>
    </EditorialPageShell>
  );
}
