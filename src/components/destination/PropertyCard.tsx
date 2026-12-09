import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { BookingCta } from '@/components/shared/BookingCta';
import type { MediaAsset, Property } from '@/types/content';
import styles from './PropertyCard.module.css';

interface PropertyCardProps {
  property: Property;
  image?: MediaAsset;
  ctaLabel: string;
}

export function PropertyCard({ property, image, ctaLabel }: PropertyCardProps) {
  const isPlaceholder = property.verificationStatus === 'placeholder';

  return (
    <article className={styles.card}>
      {image && (
        <div className={styles.media}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className={styles.image}
          />
        </div>
      )}

      <div className={styles.body}>
        <p className={styles.location}>{property.locationLabel}</p>
        <h3 className={styles.title}>{property.name}</h3>
        <p className={styles.tagline}>{property.tagline}</p>

        {isPlaceholder && (
          <span className={styles.badge}>Details pending verification</span>
        )}

        <div className={styles.actions}>
          <Button href={`/${property.slug}`} variant="primary">
            {ctaLabel}
          </Button>
          {property.booking.verificationStatus === 'verified' && (
            <BookingCta booking={property.booking} variant="secondary" />
          )}
        </div>
      </div>
    </article>
  );
}
