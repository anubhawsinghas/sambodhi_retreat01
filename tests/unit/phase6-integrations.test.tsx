import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import BodhgayaBookingPage from '@/app/bodhgaya/booking/page';
import DhanbadBookingPage from '@/app/dhanbad/booking/page';
import BodhgayaDiningMenuPage from '@/app/bodhgaya/dining/menu/page';
import DhanbadDiningMenuPage from '@/app/dhanbad/dining/menu/page';

describe('Phase 6 Booking Prototypes & On-Site Dining Menus', () => {
  it('renders Bodhgaya booking prototype with disabled action and Bodhgaya rooms', () => {
    const { container } = render(<BodhgayaBookingPage />);
    expect(
      screen.getByRole('heading', { level: 1, name: 'Plan Your Stay in Bodhgaya' })
    ).toBeInTheDocument();
    expect(screen.getByLabelText('Check-in Date')).toBeInTheDocument();
    expect(screen.getByLabelText('Check-out Date')).toBeInTheDocument();
    expect(screen.getByLabelText('Guest Count')).toBeInTheDocument();
    expect(screen.getByLabelText('Accommodation Selection')).toBeInTheDocument();
    expect(screen.getByLabelText('Guest Name')).toBeInTheDocument();
    expect(screen.getByLabelText('Email Address')).toBeInTheDocument();
    expect(screen.getByLabelText('Phone Number')).toBeInTheDocument();
    expect(screen.getByLabelText('Special Requests')).toBeInTheDocument();

    const submitBtn = screen.getByRole('button', {
      name: /Booking Submission Disabled/i,
    });
    expect(submitBtn).toBeDisabled();
    expect(container.innerHTML).not.toContain('ipms247.com');
  });

  it('renders Dhanbad booking prototype with placeholder options and Dhanbad contact only', () => {
    const { container } = render(<DhanbadBookingPage />);
    expect(
      screen.getByRole('heading', { level: 1, name: 'Plan Your Stay in Dhanbad' })
    ).toBeInTheDocument();
    expect(
      screen.getByText('Accommodation categories pending owner verification')
    ).toBeInTheDocument();
    expect(container.innerHTML).not.toContain('Green Cave Cottages');
    expect(container.innerHTML).not.toContain('ipms247.com');
  });

  it('renders independent on-site dining menu pages without Glide', () => {
    const bg = render(<BodhgayaDiningMenuPage />);
    expect(screen.getByText('Volcano Sushi')).toBeInTheDocument();
    expect(screen.getByText('Shahi Paneer')).toBeInTheDocument();
    expect(bg.container.innerHTML).not.toContain('glide.page');
    bg.unmount();

    const dh = render(<DhanbadDiningMenuPage />);
    expect(screen.getByText('Chicken Malai Tikka')).toBeInTheDocument();
    expect(screen.getByText('Gulab Jamun')).toBeInTheDocument();
    expect(dh.container.innerHTML).not.toContain('glide.page');
  });
});
