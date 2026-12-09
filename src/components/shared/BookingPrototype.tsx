import { PlaceholderNotice } from '@/components/ui/PlaceholderNotice';
import styles from './BookingPrototype.module.css';

interface BookingPrototypeProps {
  propertyName: string;
  accommodationOptions: { value: string; label: string }[];
  contactPhone: string;
  contactEmail: string;
}

export function BookingPrototype({
  propertyName,
  accommodationOptions,
  contactPhone,
  contactEmail,
}: BookingPrototypeProps) {
  return (
    <div className={styles.wrapper}>
      <PlaceholderNotice
        title={`Online Booking Not Yet Available — ${propertyName}`}
        description={`This booking layout is a visual prototype only. No reservation, availability check, payment, or data submission occurs here. Please contact ${contactPhone} or ${contactEmail} for confirmed reservations.`}
      />

      <div
        role="region"
        aria-label={`${propertyName} booking layout prototype`}
        className={styles.form}
      >
        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="booking-checkin" className={styles.label}>
              Check-in Date
            </label>
            <input id="booking-checkin" type="date" className={styles.input} />
          </div>

          <div className={styles.field}>
            <label htmlFor="booking-checkout" className={styles.label}>
              Check-out Date
            </label>
            <input id="booking-checkout" type="date" className={styles.input} />
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="booking-guests" className={styles.label}>
              Guest Count
            </label>
            <select id="booking-guests" defaultValue="2" className={styles.select}>
              <option value="1">1 Guest</option>
              <option value="2">2 Guests</option>
              <option value="3">3 Guests</option>
              <option value="4">4 Guests</option>
            </select>
          </div>

          <div className={styles.field}>
            <label htmlFor="booking-accommodation" className={styles.label}>
              Accommodation Selection
            </label>
            <select id="booking-accommodation" className={styles.select}>
              {accommodationOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.field}>
            <label htmlFor="booking-name" className={styles.label}>
              Guest Name
            </label>
            <input
              id="booking-name"
              type="text"
              autoComplete="name"
              placeholder="Full name"
              className={styles.input}
            />
          </div>

          <div className={styles.field}>
            <label htmlFor="booking-email" className={styles.label}>
              Email Address
            </label>
            <input
              id="booking-email"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              className={styles.input}
            />
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor="booking-phone" className={styles.label}>
            Phone Number
          </label>
          <input
            id="booking-phone"
            type="tel"
            autoComplete="tel"
            placeholder="+91 ..."
            className={styles.input}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="booking-requests" className={styles.label}>
            Special Requests
          </label>
          <textarea
            id="booking-requests"
            rows={4}
            placeholder="Optional notes (prototype field — not transmitted)"
            className={styles.textarea}
          />
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            disabled
            aria-disabled="true"
            className={styles.disabledBtn}
          >
            Booking Submission Disabled (Visual Prototype)
          </button>
          <p className={styles.prototypeNote}>
            Online booking is not yet active; nothing is submitted or stored.
          </p>
        </div>
      </div>
    </div>
  );
}
