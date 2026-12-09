import { Phone } from 'lucide-react';
import { Button, type ButtonVariant } from '@/components/ui/Button';
import { resolveBookingAction } from '@/lib/booking';
import type { BookingConfiguration } from '@/types/content';
import styles from './BookingCta.module.css';

interface BookingCtaProps {
  booking: BookingConfiguration;
  label?: string;
  fallbackLabel?: string;
  variant?: ButtonVariant;
  showPhoneFallback?: boolean;
}

export function BookingCta({
  booking,
  label = 'Book a stay',
  fallbackLabel = 'Enquire for Stay',
  variant = 'primary',
  showPhoneFallback = false,
}: BookingCtaProps) {
  const action = resolveBookingAction(booking);

  return (
    <div className={styles.wrap}>
      <Button href={action.href} variant={variant}>
        {action.mode === 'internal-prototype' ? label : fallbackLabel}
      </Button>
      {showPhoneFallback && action.phoneHref && (
        <Button href={action.phoneHref} external variant="secondary">
          <Phone size={15} aria-hidden="true" />
          <span>Call Direct</span>
        </Button>
      )}
    </div>
  );
}
