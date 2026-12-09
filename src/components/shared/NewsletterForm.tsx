'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { newsletterSchema, type NewsletterFormValues } from '@/lib/validation';
import styles from './NewsletterForm.module.css';

export function NewsletterForm({ variant = 'dark' }: { variant?: 'dark' | 'light' }) {
  const [statusMessage, setStatusMessage] = useState<string>('');
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewsletterFormValues>({
    resolver: zodResolver(newsletterSchema),
    defaultValues: { email: '', consent: undefined },
  });

  const onSubmit = (data: NewsletterFormValues) => {
    setStatusMessage(
      `Thank you (${data.email}). Note: online newsletter storage is not active yet — please email info@sambodhiretreat.com for updates.`
    );
    reset();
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
          {...register('email')}
        />
        <button type="submit" className={styles.submitBtn}>
          Send
        </button>
      </div>

      <label className={styles.consentLabel}>
        <input type="checkbox" className={styles.checkbox} {...register('consent')} />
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
      {statusMessage && (
        <p aria-live="polite" className={styles.feedback}>
          {statusMessage}
        </p>
      )}
    </form>
  );
}
