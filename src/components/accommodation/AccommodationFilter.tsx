'use client';

import { useState } from 'react';
import { RoomCard } from '@/components/accommodation/RoomCard';
import type { Room } from '@/types/content';
import styles from './AccommodationFilter.module.css';

interface AccommodationFilterProps {
  rooms: Room[];
}

type FilterOption = 'all' | 'cottage' | 'room';

const OPTIONS: { value: FilterOption; label: string }[] = [
  { value: 'all', label: 'All Stays' },
  { value: 'cottage', label: 'Cottages' },
  { value: 'room', label: 'Rooms & Studios' },
];

export function AccommodationFilter({ rooms }: AccommodationFilterProps) {
  const [filter, setFilter] = useState<FilterOption>('all');

  const visible =
    filter === 'all' ? rooms : rooms.filter((room) => room.category === filter);

  return (
    <div>
      <div className={styles.controls}>
        <div role="group" aria-label="Filter accommodations" className={styles.buttons}>
          {OPTIONS.map((opt) => {
            const active = filter === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(opt.value)}
                className={[
                  styles.filterBtn,
                  active ? styles.filterBtnActive : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <p aria-live="polite" className={styles.count}>
          Showing {visible.length} of {rooms.length} stay options
        </p>
      </div>

      <div className={styles.grid}>
        {visible.map((room) => (
          <RoomCard key={room.id} room={room} />
        ))}
      </div>
    </div>
  );
}
