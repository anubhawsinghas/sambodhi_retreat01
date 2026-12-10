'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/Button';
import { enquirySchema, type EnquiryFormValues } from '@/lib/validation';
import styles from './EnquiryForm.module.css';

export function EnquiryForm() {
  const [statusMessage, setStatusMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      property: 'bodhgaya',
      subject: '',
      message: '',
    },
  });

  const onSubmit = async (data: EnquiryFormValues) => {
    setIsSubmitting(true);
    setStatusMessage('');
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'contact',
          property: data.property,
          name: `${data.firstName} ${data.lastName}`.trim(),
          email: data.email,
          phone: data.phone,
          subject: data.subject,
          message: data.message,
        }),
      });
      const payload = (await res.json().catch(() => null)) as {
        ok?: boolean;
        error?: string;
        enquiry?: { referenceCode?: string };
      } | null;

      if (!res.ok || !payload?.ok) {
        setStatusMessage(
          payload?.error || 'Unable to submit enquiry right now. Please try again.'
        );
        return;
      }

      setStatusMessage(
        `Thank you! Your enquiry (${payload.enquiry?.referenceCode ?? 'submitted'}) has been received by our ${
          data.property === 'dhanbad' ? 'Dhanbad' : 'Bodhgaya'
        } team.`
      );
      reset();
    } catch {
      setStatusMessage('Network error while submitting enquiry. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={styles.form}>
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="enquiry-first" className={styles.label}>
            First name
          </label>
          <input
            id="enquiry-first"
            type="text"
            autoComplete="given-name"
            aria-invalid={Boolean(errors.firstName)}
            className={styles.input}
            {...register('firstName')}
          />
          {errors.firstName && (
            <p role="alert" className={styles.error}>
              {errors.firstName.message}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="enquiry-last" className={styles.label}>
            Last name
          </label>
          <input
            id="enquiry-last"
            type="text"
            autoComplete="family-name"
            aria-invalid={Boolean(errors.lastName)}
            className={styles.input}
            {...register('lastName')}
          />
          {errors.lastName && (
            <p role="alert" className={styles.error}>
              {errors.lastName.message}
            </p>
          )}
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="enquiry-email" className={styles.label}>
            Email address
          </label>
          <input
            id="enquiry-email"
            type="email"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
            className={styles.input}
            {...register('email')}
          />
          {errors.email && (
            <p role="alert" className={styles.error}>
              {errors.email.message}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="enquiry-phone" className={styles.label}>
            Phone
          </label>
          <input
            id="enquiry-phone"
            type="tel"
            autoComplete="tel"
            aria-invalid={Boolean(errors.phone)}
            className={styles.input}
            {...register('phone')}
          />
          {errors.phone && (
            <p role="alert" className={styles.error}>
              {errors.phone.message}
            </p>
          )}
        </div>
      </div>

      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="enquiry-property" className={styles.label}>
            Destination
          </label>
          <select
            id="enquiry-property"
            className={styles.select}
            {...register('property')}
          >
            <option value="bodhgaya">Sambodhi Retreat Bodhgaya</option>
            <option value="dhanbad">Sambodhi Retreat Dhanbad</option>
          </select>
        </div>

        <div className={styles.field}>
          <label htmlFor="enquiry-subject" className={styles.label}>
            Subject
          </label>
          <input
            id="enquiry-subject"
            type="text"
            aria-invalid={Boolean(errors.subject)}
            className={styles.input}
            {...register('subject')}
          />
          {errors.subject && (
            <p role="alert" className={styles.error}>
              {errors.subject.message}
            </p>
          )}
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="enquiry-message" className={styles.label}>
          Message
        </label>
        <textarea
          id="enquiry-message"
          rows={5}
          aria-invalid={Boolean(errors.message)}
          className={styles.textarea}
          {...register('message')}
        />
        {errors.message && (
          <p role="alert" className={styles.error}>
            {errors.message.message}
          </p>
        )}
      </div>

      <div>
        <Button type="submit" variant="primary" disabled={isSubmitting}>
          {isSubmitting ? 'Sending…' : 'Send Enquiry'}
        </Button>
      </div>

      <p className={styles.note}>
        Your enquiry is routed directly to the selected Sambodhi Retreat concierge desk.
      </p>

      {statusMessage && (
        <p aria-live="polite" className={styles.status}>
          {statusMessage}
        </p>
      )}
    </form>
  );
}
