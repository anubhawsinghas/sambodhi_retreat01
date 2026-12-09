import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { EditorialPageShell } from '@/components/legacy-home/EditorialPageShell';
import { LegacyBtnArrow, LegacyLongArrow } from '@/components/legacy-home/LegacyIcons';
import { BODHGAYA_ROOMS } from '@/data/properties/bodhgaya-rooms';
import { SITE_URL } from '@/lib/constants';
import { buildMetadata } from '@/lib/seo';
import styles from './RoomDetailPage.module.css';

interface RoomDetailPageProps {
  params: Promise<{ slug: string }>;
}

const CURVE_TOP_PATH = 'M0,150 H1440 V28 C1230,22 1040,16 760,40 C480,64 300,150 0,150 Z';

export function generateStaticParams() {
  return BODHGAYA_ROOMS.map((room) => ({ slug: room.slug }));
}

export async function generateMetadata({ params }: RoomDetailPageProps) {
  const { slug } = await params;
  const room = BODHGAYA_ROOMS.find((r) => r.slug === slug);
  if (!room) {
    return buildMetadata({
      title: 'Room Not Found — Sambodhi Retreat Bodhgaya',
      description: 'The requested accommodation could not be found.',
      canonicalPath: `/bodhgaya/accommodations/${slug}`,
      noIndex: true,
    });
  }
  return buildMetadata(room.seo);
}

export default async function BodhgayaRoomDetailPage({ params }: RoomDetailPageProps) {
  const { slug } = await params;
  const room = BODHGAYA_ROOMS.find((r) => r.slug === slug);
  if (!room) {
    notFound();
  }

  const cover = room.images[0];
  const otherRooms = BODHGAYA_ROOMS.filter((r) => r.slug !== room.slug).slice(0, 3);

  const roomJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'HotelRoom',
    name: room.name,
    description: room.description,
    url: `${SITE_URL}/bodhgaya/accommodations/${room.slug}`,
    ...(room.bedType ? { bed: { '@type': 'BedDetails', typeOfBed: room.bedType } } : {}),
  };

  return (
    <EditorialPageShell
      breadcrumbLabel={room.name.toLowerCase()}
      heroTitle={room.name}
      heroTagline={room.summary}
      heroImage={cover?.src ?? '/images/legacy/accommandation.webp'}
      heroImageAlt={cover?.alt ?? room.name}
      bookingHref="/book?property=bodhgaya"
    >
      {/* Section 1: Overview & Specs */}
      <section className={styles.overviewSection}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(roomJsonLd) }}
        />
        <div className={styles.wrap}>
          <div className={styles.overviewGrid}>
            <div>
              {cover ? (
                <div className={styles.frame} data-cursor-label={room.name}>
                  <Image
                    src={cover.src}
                    alt={cover.alt}
                    fill
                    sizes="(max-width: 960px) 100vw, 48vw"
                    className={styles.coverImg}
                  />
                </div>
              ) : null}
            </div>

            <div>
              <p className={styles.eyebrow}>
                <span className={styles.eyebrowDot} aria-hidden="true" />
                <span>Bodhgaya · {room.category}</span>
              </p>
              <h2 className={styles.heading}>
                About <em>{room.name}</em>
              </h2>
              <p className={styles.body}>{room.description}</p>

              <ul className={styles.specList}>
                <li>
                  <span className={styles.specKey}>Starting Tariff</span>
                  <span className={styles.specVal}>
                    {room.price.displayText}
                    {room.price.amount ? ' / night' : ''}
                  </span>
                </li>
                <li>
                  <span className={styles.specKey}>Occupancy</span>
                  <span className={styles.specVal}>{room.capacityLabel}</span>
                </li>
                {room.bedType ? (
                  <li>
                    <span className={styles.specKey}>Bed Type</span>
                    <span className={styles.specVal}>{room.bedType}</span>
                  </li>
                ) : null}
                <li>
                  <span className={styles.specKey}>Estate Location</span>
                  <span className={styles.specVal}>Hathiyar, Bodhgaya</span>
                </li>
              </ul>

              <div className={styles.actionsRow}>
                <Link className={styles.btnPrimary} href="/book?property=bodhgaya">
                  <span>Book This Stay</span>
                  <LegacyBtnArrow />
                </Link>
                <Link className={styles.btnGhost} href="/bodhgaya/accommodations">
                  <span>All Bodhgaya Rooms</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Amenities Band */}
      <section className={styles.amenitiesSection} aria-labelledby="room-amenities-heading">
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
                <span>In-Room Comforts</span>
              </p>
              <h2 id="room-amenities-heading" className={styles.heading}>
                Included with <em>Your Stay</em>
              </h2>
              <p className={styles.body}>
                Every detail is arranged for quiet comfort, paired with 24-hour room service and
                eco-friendly toiletries.
              </p>
            </div>

            <ul className={styles.amenitiesList}>
              {room.amenities.map((amenity) => (
                <li key={amenity}>{amenity}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Section 3: Other Accommodations */}
      <section className={styles.relatedSection} aria-labelledby="other-rooms-heading">
        <div className={`${styles.curveTop} ${styles.curveSage}`} aria-hidden="true">
          <svg viewBox="0 0 1440 150" preserveAspectRatio="none">
            <path d={CURVE_TOP_PATH} />
          </svg>
        </div>

        <div className={styles.wrap}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span>More Ways to Stay</span>
          </p>
          <h2 id="other-rooms-heading" className={styles.relatedHeading}>
            Other <em>Accommodations</em>
          </h2>

          <div className={styles.relatedGrid}>
            {otherRooms.map((item) => (
              <article key={item.id} className={styles.relatedCard}>
                <div className={styles.relatedMedia} data-cursor-label={item.name}>
                  {item.images[0] ? (
                    <Image
                      src={item.images[0].src}
                      alt={item.images[0].alt}
                      fill
                      sizes="(max-width: 720px) 100vw, 33vw"
                      className={styles.coverImg}
                    />
                  ) : null}
                </div>
                <div className={styles.relatedBody}>
                  <h3 className={styles.relatedTitle}>{item.name}</h3>
                  <p className={styles.relatedSummary}>{item.summary}</p>
                  <div className={styles.relatedFoot}>
                    <span className={styles.relatedPrice}>{item.price.displayText}</span>
                    <Link
                      href={`/bodhgaya/accommodations/${item.slug}`}
                      className={styles.relatedLink}
                    >
                      <span>Full Details</span>
                      <LegacyLongArrow />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </EditorialPageShell>
  );
}
