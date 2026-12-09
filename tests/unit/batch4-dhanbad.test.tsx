import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import DhanbadHomePage from '@/app/dhanbad/page';
import DhanbadAccommodationsPage from '@/app/dhanbad/accommodations/page';
import DhanbadDiningPage from '@/app/dhanbad/dining/page';
import DhanbadExperiencesPage from '@/app/dhanbad/experiences/page';
import DhanbadGalleryPage from '@/app/dhanbad/gallery/page';
import { DHANBAD_GALLERY, DHANBAD_PROPERTY } from '@/data/properties/dhanbad';

describe('Batch 4 Dhanbad Data & Pages', () => {
  it('exposes verified Dhanbad property details, rooms, and booking route', () => {
    expect(DHANBAD_PROPERTY.verificationStatus).toBe('verified');
    expect(DHANBAD_PROPERTY.booking.provider).toBe('internal-prototype');
    expect(DHANBAD_PROPERTY.booking.internalRoute).toBe('/book?property=dhanbad');
    expect(DHANBAD_PROPERTY.contact.address).toContain('Uttrayan NH-2, Jealgora, Gobindpur');
    expect(DHANBAD_PROPERTY.rooms.map((r) => r.name)).toEqual([
      'Tree Cottages',
      'Honeymoon Cottage',
      'Gol Building',
      'Sweet Rooms',
      'Buddha Heights',
    ]);
    for (const img of DHANBAD_GALLERY) {
      expect(img.src.startsWith('/images/dhanbad/')).toBe(true);
      expect(img.verificationStatus).toBe('verified');
    }
  });

  it('renders Dhanbad landing page without IPMS247 URL and with verified contacts', () => {
    const { container } = render(<DhanbadHomePage />);
    expect(container.innerHTML).not.toContain('ipms247.com');
    expect(container.innerHTML).not.toContain('/book?property=bodhgaya');
    expect(screen.getAllByText(/Tree Cottages/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Bit & Bits Café/i).length).toBeGreaterThan(0);
    expect(
      screen.getAllByRole('link', { name: /\+91 72800 23024/i })[0]
    ).toHaveAttribute('href', 'tel:+917280023024');
    expect(
      screen.getAllByRole('link', { name: 'infodhanbad@sambodhiretreat.com' })[0]
    ).toHaveAttribute('href', 'mailto:infodhanbad@sambodhiretreat.com');
  });

  it('renders verified accommodations, dining, experiences, and gallery pages for Dhanbad', () => {
    const { unmount } = render(<DhanbadAccommodationsPage />);
    expect(screen.getByText('Tree Cottages')).toBeInTheDocument();
    expect(screen.getByText('Honeymoon Cottage')).toBeInTheDocument();
    unmount();

    const d = render(<DhanbadDiningPage />);
    expect(screen.getAllByText('Bit & Bits Café').length).toBeGreaterThan(0);
    d.unmount();

    const e = render(<DhanbadExperiencesPage />);
    expect(screen.getByText('International Convention Centre')).toBeInTheDocument();
    e.unmount();

    render(<DhanbadGalleryPage />);
    expect(screen.getByRole('heading', { name: /Sambodhi Retreat Dhanbad/i })).toBeInTheDocument();
  });
});
