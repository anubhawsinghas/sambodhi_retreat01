import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import AboutPage from '@/app/about/page';
import ContactPage from '@/app/contact/page';
import BlogIndexPage from '@/app/blog/page';
import { generateStaticParams } from '@/app/blog/[slug]/page';
import PrivacyPolicyPage from '@/app/privacy-policy/page';
import TermsPage from '@/app/terms/page';
import CancellationRefundsPage from '@/app/cancellation-and-refunds/page';
import { BLOG_POSTS } from '@/data/blog/posts';

describe('Batch 5 Shared, Blog & Legal Pages', () => {
  it('generates static params for all 14 migrated blog posts', () => {
    const params = generateStaticParams();
    expect(params).toHaveLength(14);
    for (const post of BLOG_POSTS) {
      expect(post.verificationStatus).toBe('external-pending');
      expect(post.coverImage.src.startsWith('/images/')).toBe(true);
    }
  });

  it('renders About, Contact, Blog, Privacy Policy, and Terms cleanly', () => {
    const a = render(<AboutPage />);
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'A Sanctuary of Peace, Luxury and Inner Awakening',
      })
    ).toBeInTheDocument();
    a.unmount();

    const c = render(<ContactPage />);
    expect(
      screen.getByRole('heading', { level: 1, name: /Begin Your\s*Journey/i })
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Send Enquiry' })).toBeInTheDocument();
    c.unmount();

    const b = render(<BlogIndexPage />);
    expect(
      screen.getByRole('heading', { level: 1, name: /Stories from\s*Sambodhi/i })
    ).toBeInTheDocument();
    expect(
      b.container.querySelectorAll('a[href^="/blog/"]').length
    ).toBeGreaterThanOrEqual(14);
    b.unmount();

    const p = render(<PrivacyPolicyPage />);
    expect(
      screen.getByText(/Full Legacy Privacy Policy Pending Owner Review/i)
    ).toBeInTheDocument();
    p.unmount();

    const t = render(<TermsPage />);
    expect(
      screen.getByText(/Full Legacy Terms & Conditions Pending Owner Review/i)
    ).toBeInTheDocument();
    t.unmount();

    render(<CancellationRefundsPage />);
    expect(
      screen.getByRole('heading', { level: 1, name: /Cancellation & Refunds/i })
    ).toBeInTheDocument();
  });
});
