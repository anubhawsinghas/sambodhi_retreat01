import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import HomePage from '@/app/page';
import { HomeNav } from '@/components/home/HomeNav';
import { HomeFooter } from '@/components/home/HomeFooter';

describe('Batch 7.1 Homepage Redesign (/)', () => {
  it('renders single H1, Our Story, and both Destination panels', () => {
    render(<HomePage />);
    expect(
      screen.getByRole('heading', { level: 1, name: /Escape Into\s*Tranquility/i })
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        'Discover a peaceful retreat where nature, comfort and meaningful experiences come together.'
      )
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Explore the Retreat/i })
    ).toHaveAttribute('href', '#discover');
    expect(
      screen.getByRole('link', { name: /Discover Our Story/i })
    ).toHaveAttribute('href', '/about');
    expect(
      screen.getByRole('link', { name: /Explore Bodhgaya/i })
    ).toHaveAttribute('href', '/bodhgaya');
    expect(
      screen.getByRole('link', { name: /Explore Dhanbad/i })
    ).toHaveAttribute('href', '/dhanbad');
    expect(
      screen.getByText(/Jealgora, Dhanbad/i)
    ).toBeInTheDocument();
  });

  it('renders homepage enquiry form fields and homepage nav/footer cleanly', () => {
    render(
      <>
        <HomeNav />
        <HomePage />
        <HomeFooter />
      </>
    );
    expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Select Location/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Your Message/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Send Inquiry/i })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 2, name: 'Get Updates' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /Send Us A Message/i })
    ).toHaveAttribute('href', '/contact');
    expect(
      screen.getAllByRole('link', { name: 'Privacy Policy' })[0]
    ).toHaveAttribute('href', '/privacy-policy');
  });
});
