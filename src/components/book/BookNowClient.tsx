'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState, type FormEvent } from 'react';
import { CustomCursor } from '@/components/legacy-home/CustomCursor';
import { FooterSection } from '@/components/legacy-home/FooterSection';
import { LegacyPhoneIcon } from '@/components/legacy-home/LegacyIcons';
import {
  BODHGAYA_LEGACY_HOME,
  DHANBAD_LEGACY_HOME,
} from '@/data/properties/legacy-home';
import styles from './BookNowClient.module.css';

type PropertyKey = 'bodhgaya' | 'dhanbad';
type StayType = 'rooms' | 'venues';

export interface BookNowClientProps {
  initialProperty?: PropertyKey;
}

function getNightCount(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0;
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

export function BookNowClient({ initialProperty = 'bodhgaya' }: BookNowClientProps) {
  const [property, setProperty] = useState<PropertyKey>(initialProperty);
  const [stayType, setStayType] = useState<StayType>('rooms');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');
  const [selectedName, setSelectedName] = useState<string>(
    initialProperty === 'bodhgaya'
      ? BODHGAYA_LEGACY_HOME.carousel.items[0]?.name ?? 'Green Cave Cottages'
      : DHANBAD_LEGACY_HOME.carousel.items[0]?.name ?? 'Stays Pending Verification'
  );
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const activeConfig =
    property === 'bodhgaya' ? BODHGAYA_LEGACY_HOME : DHANBAD_LEGACY_HOME;

  const nights = useMemo(() => getNightCount(checkIn, checkOut), [checkIn, checkOut]);

  const handlePropertySwitch = (nextProp: PropertyKey) => {
    setProperty(nextProp);
    setSubmitted(false);
    const nextCfg = nextProp === 'bodhgaya' ? BODHGAYA_LEGACY_HOME : DHANBAD_LEGACY_HOME;
    setSelectedName(
      stayType === 'rooms'
        ? nextCfg.carousel.items[0]?.name ?? ''
        : nextCfg.venues.items[0]?.title ?? ''
    );
  };

  const handleStayTypeSwitch = (nextType: StayType) => {
    setStayType(nextType);
    setSubmitted(false);
    setSelectedName(
      nextType === 'rooms'
        ? activeConfig.carousel.items[0]?.name ?? ''
        : activeConfig.venues.items[0]?.title ?? ''
    );
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className={styles.page}>
      <CustomCursor />

      <header className={styles.minimalHeader}>
        <div className={styles.minimalHeaderInner}>
          <Link
            href={`/${property}`}
            className={styles.headerBrand}
            aria-label={`${activeConfig.propertyTitle}, home`}
          >
            <Image
              src="/images/logo.webp"
              alt="Sambodhi Retreat"
              width={64}
              height={64}
              className={styles.headerLogo}
              priority
            />
          </Link>

          <a
            href={activeConfig.phonePrimaryHref}
            className={styles.headerCall}
            aria-label={`Call ${activeConfig.propertyTitle}`}
          >
            <LegacyPhoneIcon />
            <span>{activeConfig.phonePrimary}</span>
          </a>
        </div>
      </header>

      <main>
        <section className={styles.hero} aria-labelledby="book-heading">
          <div className={styles.heroInner}>
            <p className={styles.eyebrow}>
            <span className={styles.eyebrowDot} aria-hidden="true" />
            <span>Reservations &amp; Enquiries</span>
          </p>
          <h1 id="book-heading" className={styles.title}>
            Reserve Your <em>Sanctuary</em>
          </h1>
          <p className={styles.lede}>
            Select your destination, dates, and preferred cottage, room, or event venue.
            Reservations are confirmed directly with our hospitality desk.
          </p>

          <div className={styles.controlsRow}>
            <div className={styles.destTabs} role="tablist" aria-label="Select destination">
              <button
                type="button"
                role="tab"
                aria-selected={property === 'bodhgaya'}
                className={[
                  styles.destTab,
                  property === 'bodhgaya' ? styles.destTabActive : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => handlePropertySwitch('bodhgaya')}
              >
                Bodhgaya · Bihar
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={property === 'dhanbad'}
                className={[
                  styles.destTab,
                  property === 'dhanbad' ? styles.destTabActive : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => handlePropertySwitch('dhanbad')}
              >
                Dhanbad · Jharkhand
              </button>
            </div>

            <div className={styles.destTabs} role="tablist" aria-label="Select booking category">
              <button
                type="button"
                role="tab"
                aria-selected={stayType === 'rooms'}
                className={[
                  styles.destTab,
                  stayType === 'rooms' ? styles.destTabActive : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => handleStayTypeSwitch('rooms')}
              >
                Rooms &amp; Cottages
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={stayType === 'venues'}
                className={[
                  styles.destTab,
                  stayType === 'venues' ? styles.destTabActive : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                onClick={() => handleStayTypeSwitch('venues')}
              >
                Banquet &amp; Event Venue
              </button>
            </div>
          </div>

          <div className={styles.stayBar}>
            <label className={styles.stayField}>
              <span className={styles.stayLabel}>Check-in</span>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className={styles.stayInput}
              />
            </label>
            <label className={styles.stayField}>
              <span className={styles.stayLabel}>Check-out</span>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                className={styles.stayInput}
              />
            </label>
            <label className={styles.stayField}>
              <span className={styles.stayLabel}>Guests</span>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className={styles.stayInput}
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
                <option value="100+">100+ Event Guests</option>
              </select>
            </label>
            <div className={styles.stayField}>
              <span className={styles.stayLabel}>Direct Desk</span>
              <a href={activeConfig.phonePrimaryHref} className={styles.stayInput}>
                {activeConfig.phonePrimary}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.workspace} aria-label="Selection and Reservation Details">
        <div>
          <h2 className={styles.sectionTitle}>
            {stayType === 'rooms'
              ? `${activeConfig.propertyTitle} — Accommodations`
              : `${activeConfig.propertyTitle} — Banquet & Event Spaces`}
          </h2>

          <div className={styles.cardsList}>
            {stayType === 'rooms'
              ? activeConfig.carousel.items.map((item) => {
                  const isSelected = selectedName === item.name;
                  return (
                    <article
                      key={item.name}
                      className={[styles.card, isSelected ? styles.cardSelected : '']
                        .filter(Boolean)
                        .join(' ')}
                    >
                      <div className={styles.cardMedia}>
                        <Image
                          src={item.image}
                          alt={item.imageAlt}
                          fill
                          sizes="(max-width: 640px) 100vw, 320px"
                        />
                      </div>
                      <div className={styles.cardBody}>
                        <div>
                          <p className={styles.cardCategory}>{item.category}</p>
                          <h3 className={styles.cardName}>{item.name}</h3>
                          <p className={styles.cardText}>{item.text}</p>
                        </div>

                        <div className={styles.specs}>
                          <span>
                            <strong>{item.rate}</strong> {item.rateSuffix}
                          </span>
                          <span>{item.occupancy}</span>
                          <span>{item.bed}</span>
                        </div>

                        <div className={styles.cardActions}>
                          <button
                            type="button"
                            className={[
                              styles.selectBtn,
                              isSelected ? styles.selectBtnActive : '',
                            ]
                              .filter(Boolean)
                              .join(' ')}
                            onClick={() => setSelectedName(item.name)}
                          >
                            {isSelected ? 'Selected' : 'Select'}
                          </button>
                          <Link href={item.detailsHref} className={styles.detailsLink}>
                            Full Details
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })
              : activeConfig.venues.items.map((venue) => {
                  const isSelected = selectedName === venue.title;
                  return (
                    <article
                      key={venue.id}
                      className={[styles.card, isSelected ? styles.cardSelected : '']
                        .filter(Boolean)
                        .join(' ')}
                    >
                      <div className={styles.cardMedia}>
                        <Image
                          src={venue.image}
                          alt={venue.imageAlt}
                          fill
                          sizes="(max-width: 640px) 100vw, 320px"
                        />
                      </div>
                      <div className={styles.cardBody}>
                        <div>
                          <p className={styles.cardCategory}>{venue.category}</p>
                          <h3 className={styles.cardName}>{venue.title}</h3>
                          <p className={styles.cardText}>{venue.description}</p>
                        </div>

                        <div className={styles.specs}>
                          {venue.specs.map((spec) => (
                            <span key={spec}>{spec}</span>
                          ))}
                        </div>

                        <div className={styles.cardActions}>
                          <button
                            type="button"
                            className={[
                              styles.selectBtn,
                              isSelected ? styles.selectBtnActive : '',
                            ]
                              .filter(Boolean)
                              .join(' ')}
                            onClick={() => setSelectedName(venue.title)}
                          >
                            {isSelected ? 'Selected' : 'Select'}
                          </button>
                          <Link href={venue.href} className={styles.detailsLink}>
                            Venue Details
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
          </div>
        </div>

        <aside className={styles.summaryPanel} aria-label="Reservation Summary">
          <h2 className={styles.sectionTitle}>Stay &amp; Enquiry Summary</h2>

          <div className={styles.summaryBox}>
            <div className={styles.summaryRow}>
              <span className={styles.summaryLabel}>Destination</span>
              <span className={styles.summaryValue}>{activeConfig.propertyTitle}</span>
            </div>
            <div className={styles.summaryRow}>
              <span className={styles.summaryLabel}>Selection</span>
              <span className={styles.summaryValue}>{selectedName || 'Not selected'}</span>
            </div>
            <div className={styles.summaryRow}>
              <span className={styles.summaryLabel}>Dates</span>
              <span className={styles.summaryValue}>
                {checkIn && checkOut
                  ? `${checkIn} → ${checkOut}${nights > 0 ? ` (${nights} night${nights > 1 ? 's' : ''})` : ''}`
                  : 'Flexible / To be confirmed'}
              </span>
            </div>
            <div className={styles.summaryRow}>
              <span className={styles.summaryLabel}>Guests</span>
              <span className={styles.summaryValue}>{guests}</span>
            </div>
          </div>

          <form onSubmit={handleSubmit} className={styles.form}>
            <label className={styles.field}>
              <span className={styles.fieldLabel}>Full Name</span>
              <input
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Your full name"
                className={styles.input}
              />
            </label>

            <label className={styles.field}>
              <span className={styles.fieldLabel}>Email Address</span>
              <input
                type="email"
                required
                value={guestEmail}
                onChange={(e) => setGuestEmail(e.target.value)}
                placeholder="you@example.com"
                className={styles.input}
              />
            </label>

            <label className={styles.field}>
              <span className={styles.fieldLabel}>Phone Number</span>
              <input
                type="tel"
                required
                value={guestPhone}
                onChange={(e) => setGuestPhone(e.target.value)}
                placeholder="+91 ..."
                className={styles.input}
              />
            </label>

            <label className={styles.field}>
              <span className={styles.fieldLabel}>Special Requests</span>
              <textarea
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Airport pickup, event dates, dietary preferences..."
                className={styles.textarea}
              />
            </label>

            <button type="submit" className={styles.submitBtn}>
              Prepare Reservation Request
            </button>
          </form>

          {submitted ? (
            <div className={styles.confirmation} role="status">
              <strong>Summary Ready for {guestName || 'Guest'}:</strong> Online payment is not
              processed here. Please confirm your{' '}
              <strong>{selectedName}</strong> request directly with{' '}
              <a href={activeConfig.phonePrimaryHref}>{activeConfig.phonePrimary}</a> or{' '}
              <a href={`mailto:${activeConfig.email}?subject=Booking%20Request%20-%20${encodeURIComponent(selectedName)}`}>
                {activeConfig.email}
              </a>
              .
            </div>
          ) : null}

          <div className={styles.deskInfo}>
            <strong>{activeConfig.propertyTitle}</strong>
            <br />
            {activeConfig.addressLines.join(' ')}
            <br />
            Phone: <a href={activeConfig.phonePrimaryHref}>{activeConfig.phonePrimary}</a>
            {activeConfig.phoneSecondary && activeConfig.phoneSecondaryHref ? (
              <>
                {' '}
                &middot;{' '}
                <a href={activeConfig.phoneSecondaryHref}>{activeConfig.phoneSecondary}</a>
              </>
            ) : null}
            <br />
            Email: <a href={`mailto:${activeConfig.email}`}>{activeConfig.email}</a>
          </div>
        </aside>
      </section>
      </main>

      <FooterSection config={activeConfig} />
    </div>
  );
}
