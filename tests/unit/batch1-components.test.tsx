import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { Header } from '@/components/layout/header/Header';
import { Footer } from '@/components/layout/footer/Footer';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { BookingCta } from '@/components/shared/BookingCta';
import { PropertyCard } from '@/components/destination/PropertyCard';
import { RoomCard } from '@/components/accommodation/RoomCard';
import { BlogCard } from '@/components/blog/BlogCard';
import { GalleryCard } from '@/components/shared/GalleryCard';
import { BODHGAYA_PROPERTY } from '@/data/properties/bodhgaya';
import { DHANBAD_PROPERTY } from '@/data/properties/dhanbad';

vi.mock('next/navigation', () => ({
  usePathname: () => '/_test-header',
}));

describe('Batch 1 Global Components', () => {
  it('renders Header with primary nav and toggles accessible mobile drawer', () => {
    render(<Header />);
    expect(screen.getByRole('banner')).toBeInTheDocument();
    const openBtn = screen.getByRole('button', { name: 'Open navigation menu' });
    fireEvent.click(openBtn);
    expect(screen.getByRole('dialog', { name: 'Site navigation' })).toBeInTheDocument();
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(
      screen.queryByRole('dialog', { name: 'Site navigation' })
    ).not.toBeInTheDocument();
  });

  it('renders Footer with Bodhgaya, Dhanbad contacts, legal links, and newsletter', () => {
    render(<Footer />);
    const privacyLinks = screen.getAllByRole('link', { name: /Privacy Policy/i });
    expect(privacyLinks.length).toBeGreaterThanOrEqual(1);
    expect(privacyLinks[0]).toHaveAttribute('href', '/privacy-policy');
    expect(screen.getByRole('link', { name: /Terms & Conditions/i })).toHaveAttribute(
      'href',
      '/terms'
    );
    expect(screen.getByLabelText('Email address')).toBeInTheDocument();
  });

  it('renders Button variants and external link safety attributes', () => {
    render(
      <Button href="https://live.ipms247.com/booking/book-rooms-sambodhiretreat" external>
        Book
      </Button>
    );
    const link = screen.getByRole('link', { name: 'Book' });
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('renders Breadcrumbs with current page aria-current', () => {
    render(
      <Breadcrumbs
        items={[
          { name: 'Home', path: '/' },
          { name: 'Bodhgaya', path: '/bodhgaya' },
        ]}
      />
    );
    expect(screen.getByText('Bodhgaya')).toHaveAttribute('aria-current', 'page');
  });

  it('renders SectionHeading', () => {
    render(<SectionHeading eyebrow="Hospitality" title="Our Story" lead="Calm stays." />);
    expect(screen.getByRole('heading', { name: 'Our Story' })).toBeInTheDocument();
  });

  it('renders BookingCta with internal prototype routes for Bodhgaya and Dhanbad', () => {
    const { rerender } = render(<BookingCta booking={BODHGAYA_PROPERTY.booking} />);
    expect(screen.getByRole('link', { name: /Book a stay/i })).toHaveAttribute(
      'href',
      '/book?property=bodhgaya'
    );

    rerender(
      <BookingCta booking={DHANBAD_PROPERTY.booking} showPhoneFallback />
    );
    expect(screen.getByRole('link', { name: /Book a stay/i })).toHaveAttribute(
      'href',
      '/book?property=dhanbad'
    );
    expect(screen.getByRole('link', { name: /Call Direct/i })).toHaveAttribute(
      'href',
      'tel:+917280023024'
    );
  });

  it('renders PropertyCard with verified Dhanbad details', () => {
    render(<PropertyCard property={DHANBAD_PROPERTY} ctaLabel="Explore Dhanbad" />);
    expect(screen.getByText('Sambodhi Retreat Dhanbad')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Explore Dhanbad' })).toHaveAttribute(
      'href',
      '/dhanbad'
    );
  });

  it('renders RoomCard, BlogCard, and interactive GalleryCard', () => {
    const onSelect = vi.fn();
    render(
      <>
        <RoomCard
          room={{
            id: 'green-cave',
            slug: 'green-cave-cottages',
            property: 'bodhgaya',
            name: 'Green Cave Cottages',
            category: 'cottage',
            capacityLabel: '4 guests',
            bedType: 'King',
            price: {
              amount: 7000,
              currency: 'INR',
              unit: 'night',
              displayText: '₹7,000',
              status: 'verified',
            },
            summary: 'Grass-clad cottages overlooking the pool.',
            description: 'Full description.',
            amenities: [],
            images: [],
            verificationStatus: 'verified',
            seo: {
              title: 'Green Cave',
              description: 'Desc',
              canonicalPath: '/bodhgaya/accommodations/green-cave-cottages',
            },
          }}
        />
        <BlogCard
          post={{
            slug: 'top-7-organic-foods-in-sambodhi-retreat',
            title: 'Top 7 organic foods',
            excerpt: 'Seven organic dishes worth ordering.',
            coverImage: {
              src: '/images/logo.png',
              alt: 'Sambodhi Retreat organic dining',
              verificationStatus: 'verified',
            },
            legacyAspxUrl: '/Top-7-Organic-Foods-in-Sambodhi-Retreat.aspx',
            bodyMdxPath: '',
            tags: [],
            verificationStatus: 'external-pending',
            seo: {
              title: 'Top 7',
              description: 'Desc',
              canonicalPath: '/blog/top-7-organic-foods-in-sambodhi-retreat',
            },
          }}
        />
        <GalleryCard
          image={{
            src: '/images/logo.png',
            alt: 'Sambodhi Retreat grounds',
            verificationStatus: 'verified',
          }}
          caption="Grounds"
          onSelect={onSelect}
        />
      </>
    );

    expect(screen.getByText('Green Cave Cottages')).toBeInTheDocument();
    expect(screen.getByText('Top 7 organic foods')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'View image: Sambodhi Retreat grounds' }));
    expect(onSelect).toHaveBeenCalledTimes(1);
  });
});
