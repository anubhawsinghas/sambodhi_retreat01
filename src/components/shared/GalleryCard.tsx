import Image from 'next/image';
import type { MediaAsset } from '@/types/content';
import styles from './GalleryCard.module.css';

interface GalleryCardProps {
  image: MediaAsset;
  caption?: string;
  onSelect?: () => void;
}

export function GalleryCard({ image, caption, onSelect }: GalleryCardProps) {
  const content = (
    <>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes="(max-width: 768px) 50vw, 33vw"
        className={styles.image}
      />
      {caption && <span className={styles.caption}>{caption}</span>}
    </>
  );

  return (
    <figure className={styles.card}>
      {onSelect ? (
        <button
          type="button"
          onClick={onSelect}
          aria-label={`View image: ${image.alt}`}
          className={styles.button}
        >
          {content}
        </button>
      ) : (
        content
      )}
    </figure>
  );
}
