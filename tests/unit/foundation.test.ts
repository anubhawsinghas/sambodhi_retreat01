import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { createElement } from 'react';
import { PlaceholderNotice } from '@/components/ui/PlaceholderNotice';
import { BODHGAYA_PROPERTY } from '@/data/properties/bodhgaya';
import { DHANBAD_PROPERTY } from '@/data/properties/dhanbad';
import { BLOG_POST_INDEX } from '@/data/blog/posts';
import { resolveBookingAction } from '@/lib/booking';
import { LEGACY_REDIRECTS } from '@/lib/redirects';
import { buildBreadcrumbJsonLd, buildMetadata } from '@/lib/seo';
import { enquirySchema, newsletterSchema } from '@/lib/validation';

describe('SEO & Metadata helpers', () => {
  it('builds canonical and OpenGraph metadata', () => {
    const meta = buildMetadata({
      title: 'Bodhgaya',
      description: 'Test description',
      canonicalPath: '/bodhgaya',
    });
    expect(meta.title).toBe('Bodhgaya');
    expect(meta.alternates?.canonical).toBe('https://www.sambodhiretreat.org/bodhgaya');
  });

  it('builds valid BreadcrumbList JSON-LD', () => {
    const ld = buildBreadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Bodhgaya', path: '/bodhgaya' },
    ]);
    expect(ld['@type']).toBe('BreadcrumbList');
    expect(ld.itemListElement).toHaveLength(2);
    expect(ld.itemListElement[1]?.position).toBe(2);
  });
});

describe('Legacy Redirect Mappings (ADR-009)', () => {
  it('covers all 9 HTML pages, 6 room .aspx, 14 blog .aspx, and 2 legal .aspx', () => {
    expect(LEGACY_REDIRECTS).toHaveLength(31);
    for (const rule of LEGACY_REDIRECTS) {
      expect(rule.permanent).toBe(true);
      expect(rule.source).not.toBe(rule.destination);
      expect(rule.destination.startsWith('/')).toBe(true);
    }
  });

  it('has no redirect loops', () => {
    const sources = new Set(LEGACY_REDIRECTS.map((r) => r.source));
    for (const rule of LEGACY_REDIRECTS) {
      expect(sources.has(rule.destination)).toBe(false);
    }
  });

  it('maps every blog post index legacy path to its /blog/[slug]', () => {
    const map = new Map(LEGACY_REDIRECTS.map((r) => [r.source, r.destination]));
    for (const post of BLOG_POST_INDEX) {
      expect(map.get(post.legacyAspxPath)).toBe(`/blog/${post.slug}`);
    }
  });
});

describe('Booking & Property Verification Contracts (ADR-012)', () => {
  it('resolves Bodhgaya to internal /bodhgaya/booking prototype route', () => {
    const resolved = resolveBookingAction(BODHGAYA_PROPERTY.booking);
    expect(resolved.mode).toBe('internal-prototype');
    expect(resolved.href).toBe('/book?property=bodhgaya');
    expect(resolved.isExternal).toBe(false);
  });

  it('resolves Dhanbad to internal /book?property=dhanbad prototype route with verified status', () => {
    expect(DHANBAD_PROPERTY.verificationStatus).toBe('verified');
    const resolved = resolveBookingAction(DHANBAD_PROPERTY.booking);
    expect(resolved.mode).toBe('internal-prototype');
    expect(resolved.href).toBe('/book?property=dhanbad');
    expect(resolved.phoneHref).toBe('tel:+917280023024');
  });
});

describe('PlaceholderNotice UI', () => {
  it('renders pending verification notice clearly', () => {
    render(
      createElement(PlaceholderNotice, {
        title: 'Dhanbad Pending',
        description: 'Awaiting owner verification.',
      })
    );
    expect(screen.getByText('Pending Verification')).toBeInTheDocument();
    expect(screen.getByText('Dhanbad Pending')).toBeInTheDocument();
  });
});

describe('Zod 4 Validation Schemas', () => {
  it('validates enquirySchema fields', () => {
    const valid = enquirySchema.safeParse({
      firstName: 'Anubhaw',
      lastName: 'Singh',
      email: 'guest@example.com',
      phone: '+917488535210',
      property: 'bodhgaya',
      subject: 'Room Enquiry',
      message: 'Looking for a cottage stay next month.',
    });
    expect(valid.success).toBe(true);
  });

  it('requires privacy consent in newsletterSchema with custom message', () => {
    const invalid = newsletterSchema.safeParse({
      email: 'guest@example.com',
      consent: false,
    });
    expect(invalid.success).toBe(false);
    if (!invalid.success) {
      expect(invalid.error.issues[0]?.message).toBe(
        'Please accept the Privacy Policy to subscribe.'
      );
    }
  });
});
