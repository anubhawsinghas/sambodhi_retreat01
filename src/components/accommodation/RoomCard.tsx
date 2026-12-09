import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import type { Room } from '@/types/content';
import styles from './RoomCard.module.css';

interface RoomCardProps {
  room: Room;
}

export function RoomCard({ room }: RoomCardProps) {
  const cover = room.images[0];

  return (
    <article className={styles.card}>
      {cover && (
        <div className={styles.media}>
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={styles.image}
          />
        </div>
      )}

      <div className={styles.body}>
        <div className={styles.metaRow}>
          <span>{room.category}</span>
          <span>
            {room.price.displayText}
            {room.price.amount ? ' / night' : ''}
          </span>
        </div>

        <h3 className={styles.title}>{room.name}</h3>
        <p className={styles.summary}>{room.summary}</p>
        <p className={styles.specs}>
          {room.capacityLabel}
          {room.bedType ? ` · ${room.bedType} bed` : ''}
        </p>

        <div className={styles.actions}>
          <Button
            href={`/${room.property}/accommodations/${room.slug}`}
            variant="primary"
          >
            View Room
          </Button>
        </div>
      </div>
    </article>
  );
}
