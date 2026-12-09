'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { LegacyBtnArrow } from './LegacyIcons';
import styles from './AccommodationsPage.module.css';

export interface AccommodationDisplayItem {
  id: string;
  name: string;
  category: 'cottage' | 'room' | 'suite';
  description: string;
  price: string;
  occupancy: string;
  bed?: string;
  image: string;
  imageAlt: string;
  detailsHref?: string;
  bookingHref: string;
}

export interface AccommodationsPageClientProps {
  eyebrow: string;
  headingLead: string;
  headingEm: string;
  lede: string;
  items: AccommodationDisplayItem[];
}

type FilterKey = 'all' | 'cottage' | 'room';

export function AccommodationsPageClient({
  eyebrow,
  headingLead,
  headingEm,
  lede,
  items,
}: AccommodationsPageClientProps) {
  const [filter, setFilter] = useState<FilterKey>('all');

  const visibleItems = useMemo(() => {
    if (filter === 'all') return items;
    if (filter === 'cottage') return items.filter((item) => item.category === 'cottage');
    return items.filter((item) => item.category !== 'cottage');
  }, [filter, items]);

  const featured = visibleItems[0];
  const rest = visibleItems.slice(1);

  return (
    <section className={styles.showcaseSection}>
      <div className={styles.wrap}>
        <div className={styles.headerRow}>
          <div>
            <p className={styles.eyebrow}>
              <span className={styles.eyebrowDot} aria-hidden="true" />
              <span>{eyebrow}</span>
            </p>
            <h2 className={styles.heading}>
              {headingLead} <em>{headingEm}</em>
            </h2>
            <p className={styles.lede}>{lede}</p>
          </div>

          <div className={styles.filterBar} role="tablist" aria-label="Filter accommodations">
            {(
              [
                ['all', 'All Stays'],
                ['cottage', 'Cottages'],
                ['room', 'Rooms & Suites'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={filter === key}
                onClick={() => setFilter(key)}
                className={[
                  styles.filterBtn,
                  filter === key ? styles.filterBtnActive : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {featured ? (
          <article className={styles.featuredCard}>
            <div className={styles.featuredMedia} data-cursor-label={featured.name}>
              <Image
                src={featured.image}
                alt={featured.imageAlt}
                fill
                sizes="(max-width: 960px) 100vw, 55vw"
                className={styles.coverImg}
              />
            </div>
            <div className={styles.featuredBody}>
              <p className={styles.catTag}>Featured · {featured.category}</p>
              <h3 className={styles.cardTitle}>{featured.name}</h3>
              <p className={styles.cardDesc}>{featured.description}</p>

              <div className={styles.specsBar}>
                <span>
                  <strong className={styles.specStrong}>{featured.price}</strong> / night
                </span>
                <span>&middot; {featured.occupancy}</span>
                {featured.bed ? <span>&middot; {featured.bed} bed</span> : null}
              </div>

              <div className={styles.actionsRow} style={{ paddingTop: 0 }}>
                <Link href={featured.bookingHref} className={styles.btnPrimary}>
                  <span>Book Now</span>
                  <LegacyBtnArrow />
                </Link>
                {featured.detailsHref ? (
                  <Link href={featured.detailsHref} className={styles.btnGhost}>
                    <span>Full Details</span>
                  </Link>
                ) : null}
              </div>
            </div>
          </article>
        ) : null}

        <div className={styles.grid}>
          {rest.map((item) => (
            <article key={item.id} className={styles.card}>
              <div className={styles.cardMedia} data-cursor-label={item.name}>
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="(max-width: 820px) 100vw, 48vw"
                  className={styles.coverImg}
                />
              </div>
              <div className={styles.cardBody}>
                <div className={styles.cardTopMeta}>
                  <span className={styles.catTag}>{item.category}</span>
                  <span className={styles.rateTag}>
                    {item.price} · {item.occupancy}
                  </span>
                </div>
                <h3 className={styles.cardTitle}>{item.name}</h3>
                <p className={styles.cardDesc}>{item.description}</p>
                <div className={styles.actionsRow}>
                  <Link href={item.bookingHref} className={styles.btnPrimary}>
                    <span>Book Now</span>
                    <LegacyBtnArrow />
                  </Link>
                  {item.detailsHref ? (
                    <Link href={item.detailsHref} className={styles.btnGhost}>
                      <span>Full Details</span>
                    </Link>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
