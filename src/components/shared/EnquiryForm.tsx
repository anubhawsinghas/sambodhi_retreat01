'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/Button';
import { enquirySchema, type EnquiryFormValues } from '@/lib/validation';
import styles from './EnquiryForm.module.css';

export function EnquiryForm() {
  const [statusMessage, setStatusMessage] = useState('');
  const {
    register,
    handleSubmit,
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

  const onSubmit = (data: EnquiryFormValues) => {
    const recipient =
      data.property === 'dhanbad'
        ? 'infodhanbad@sambodhiretreat.com'
        : 'info@sambodhiretreat.com';
    const subject = data.subject || `Enquiry (${data.property}) — Sambodhi Retreat`;
    const body = [
      `Destination: ${data.property === 'dhanbad' ? 'Dhanbad' : 'Bodhgaya'}`,
      `Name: ${data.firstName} ${data.lastName}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      '',
      data.message,
    ].join('\n');

    const mailtoUrl = `mailto:${recipient}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    setStatusMessage(
      `Opening your mail app addressed to ${recipient}. No enquiry data is stored on this website.`
    );
    window.location.href = mailtoUrl;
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
        <Button type="submit" variant="primary">
          Send Enquiry
        </Button>
      </div>

      <p className={styles.note}>
        This opens your mail app with the enquiry addressed to the selected property desk;
        nothing is stored on this page.
      </p>

      {statusMessage && (
        <p aria-live="polite" className={styles.status}>
          {statusMessage}
        </p>
      )}
    </form>
  );
}
