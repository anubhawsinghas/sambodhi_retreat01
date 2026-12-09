import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { AccommodationFilter } from '@/components/accommodation/AccommodationFilter';
import { GalleryWithLightbox } from '@/components/shared/GalleryWithLightbox';
import { BODHGAYA_GALLERY, BODHGAYA_PROPERTY } from '@/data/properties/bodhgaya';
import { BODHGAYA_ROOMS } from '@/data/properties/bodhgaya-rooms';
import { generateStaticParams } from '@/app/bodhgaya/accommodations/[slug]/page';

vi.mock('next/navigation', () => ({
  usePathname: () => '/bodhgaya/accommodations',
}));

describe('Batch 3 Bodhgaya Data & Components', () => {
  it('provides all 7 verified room slugs including lotus-studios', () => {
    const params = generateStaticParams();
    expect(params.map((p) => p.slug)).toEqual([
      'green-cave-cottages',
      'pyramid-cottage',
      'igloo-house',
      'woodland-cottages',
      'timber-cottages',
      'lotus-studios',
      'buddha-facing-rooms',
    ]);
    for (const room of BODHGAYA_ROOMS) {
      expect(room.verificationStatus).toBe('verified');
      expect(room.images.length).toBeGreaterThan(0);
      const expectedImageStatus =
        room.slug === 'woodland-cottages' || room.slug === 'timber-cottages'
          ? 'placeholder'
          : 'verified';
      expect(room.images[0]?.verificationStatus).toBe(expectedImageStatus);
    }
  });

  it('filters accommodations by category', () => {
    render(<AccommodationFilter rooms={BODHGAYA_PROPERTY.rooms} />);
    expect(screen.getByText('Showing 7 of 7 stay options')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Cottages' }));
    expect(screen.getByText('Showing 5 of 7 stay options')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Rooms & Studios' }));
    expect(screen.getByText('Showing 2 of 7 stay options')).toBeInTheDocument();
  });

  it('opens and navigates GalleryWithLightbox with keyboard Escape', () => {
    render(<GalleryWithLightbox images={BODHGAYA_GALLERY.slice(0, 3)} />);
    fireEvent.click(
      screen.getByRole('button', { name: `View image: ${BODHGAYA_GALLERY[0]!.alt}` })
    );
    expect(
      screen.getByRole('dialog', { name: 'Gallery image viewer' })
    ).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(
      screen.queryByRole('dialog', { name: 'Gallery image viewer' })
    ).not.toBeInTheDocument();
  });
});
