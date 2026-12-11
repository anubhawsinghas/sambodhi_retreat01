'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { newsletterSchema, type NewsletterFormValues } from '@/lib/validation';
import styles from './NewsletterForm.module.css';

export function NewsletterForm({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [submitError, setSubmitError] = useState<string>('');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterFormValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: '', consent: undefined },
  });

  const onSubmit = async (data: NewsletterFormValues) => {
    setStatusMessage('');
    setSubmitError('');

    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: data.email,
          consent: data.consent,
          source: 'footer',
        }),
      });

      const payload = (await res.json().catch(() => null)) as {
        ok?: boolean;
        alreadySubscribed?: boolean;
        error?: string;
      } | null;

      if (!res.ok || !payload?.ok) {
        setSubmitError(
          payload?.error || 'Unable to subscribe right now. Please try again.'
        );
        return;
      }

      setStatusMessage(
        payload.alreadySubscribed
          ? `${data.email} is already subscribed to Sambodhi Retreat updates.`
          : `Thank you (${data.email}). You are now subscribed to Sambodhi Retreat updates.`
      );
      reset();
    } catch {
      setSubmitError('Network error while subscribing. Please try again.');
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={[styles.form, variant === 'light' ? styles.formLight : '']
        .filter(Boolean)
        .join(' ')}
    >
      <div className={styles.row}>
        <label htmlFor="footer-newsletter-email" className="sr-only">
          Email address
        </label>
        <input
          id="footer-newsletter-email"
          type="email"
          placeholder="Enter your email"
          aria-invalid={Boolean(errors.email)}
          className={styles.input}
          disabled={isSubmitting}
          {...register('email')}
        />
        <button type="submit" className={styles.submitBtn} disabled={isSubmitting}>
          {isSubmitting ? 'Saving…' : 'Send'}
        </button>
      </div>

      <label className={styles.consentLabel}>
        <input
          type="checkbox"
          className={styles.checkbox}
          disabled={isSubmitting}
          {...register('consent')}
        />
        <span>
          I accept the{' '}
          <Link href="/privacy-policy" className={styles.policyLink}>
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      {errors.email && (
        <p role="alert" className={styles.error}>
          {errors.email.message}
        </p>
      )}
      {!errors.email && errors.consent && (
        <p role="alert" className={styles.error}>
          {errors.consent.message}
        </p>
      )}
      {submitError && (
        <p role="alert" className={styles.error}>
          {submitError}
        </p>
      )}
      {statusMessage && (
        <p aria-live="polite" className={styles.feedback}>
          {statusMessage}
        </p>
      )}
    </form>
  );
}
