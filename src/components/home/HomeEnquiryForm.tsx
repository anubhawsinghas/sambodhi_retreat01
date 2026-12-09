'use client';

import {
  ArrowRight,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  User,
} from 'lucide-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { homeEnquirySchema, type HomeEnquiryFormValues } from '@/lib/validation';
import styles from './HomeEnquiryForm.module.css';

export function HomeEnquiryForm() {
  const [statusMessage, setStatusMessage] = useState('');
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<HomeEnquiryFormValues>({
    resolver: zodResolver(homeEnquirySchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      property: 'bodhgaya',
      message: '',
    },
  });

  const onSubmit = (data: HomeEnquiryFormValues) => {
    const recipient =
      data.property === 'dhanbad'
        ? 'infodhanbad@sambodhiretreat.com'
        : 'info@sambodhiretreat.com';
    const subject = `Retreat Enquiry (${data.property === 'dhanbad' ? 'Dhanbad' : 'Bodhgaya'}) — ${data.fullName}`;
    const body = [
      `Destination: ${data.property === 'dhanbad' ? 'Sambodhi Dhanbad' : 'Sambodhi Bodhgaya'}`,
      `Full Name: ${data.fullName}`,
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
      <h3 className={styles.formTitle}>Send Us a Message</h3>

      <div className={styles.grid}>
        <div className={styles.field}>
          <label htmlFor="home-enquiry-name" className="sr-only">
            Full Name *
          </label>
          <div className={styles.inputWrap}>
            <User size={16} className={styles.inputIcon} aria-hidden="true" />
            <input
              id="home-enquiry-name"
              type="text"
              placeholder="Your Name *"
              autoComplete="name"
              aria-invalid={Boolean(errors.fullName)}
              className={styles.input}
              {...register('fullName')}
            />
          </div>
          {errors.fullName && (
            <p role="alert" className={styles.error}>
              {errors.fullName.message}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="home-enquiry-email" className="sr-only">
            Email Address *
          </label>
          <div className={styles.inputWrap}>
            <Mail size={16} className={styles.inputIcon} aria-hidden="true" />
            <input
              id="home-enquiry-email"
              type="email"
              placeholder="Email Address *"
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              className={styles.input}
              {...register('email')}
            />
          </div>
          {errors.email && (
            <p role="alert" className={styles.error}>
              {errors.email.message}
            </p>
          )}
        </div>

        <div className={`${styles.field} ${styles.fieldFull}`}>
          <label htmlFor="home-enquiry-phone" className="sr-only">
            Phone Number *
          </label>
          <div className={styles.inputWrap}>
            <Phone size={16} className={styles.inputIcon} aria-hidden="true" />
            <input
              id="home-enquiry-phone"
              type="tel"
              placeholder="Phone Number *"
              autoComplete="tel"
              aria-invalid={Boolean(errors.phone)}
              className={styles.input}
              {...register('phone')}
            />
          </div>
          {errors.phone && (
            <p role="alert" className={styles.error}>
              {errors.phone.message}
            </p>
          )}
        </div>

        <div className={`${styles.field} ${styles.fieldFull}`}>
          <label htmlFor="home-enquiry-location" className="sr-only">
            Select Location *
          </label>
          <div className={styles.inputWrap}>
            <MapPin size={16} className={styles.inputIcon} aria-hidden="true" />
            <select
              id="home-enquiry-location"
              aria-invalid={Boolean(errors.property)}
              className={styles.input}
              {...register('property')}
            >
              <option value="bodhgaya">Bodhgaya, Bihar</option>
              <option value="dhanbad">Dhanbad, Jharkhand</option>
            </select>
          </div>
        </div>
      </div>

      <div className={styles.field}>
        <label htmlFor="home-enquiry-message" className="sr-only">
          Your Message *
        </label>
        <div className={styles.inputWrap}>
          <MessageSquare
            size={16}
            className={`${styles.inputIcon} ${styles.textareaIcon}`}
            aria-hidden="true"
          />
          <textarea
            id="home-enquiry-message"
            rows={4}
            placeholder="Your Message *"
            aria-invalid={Boolean(errors.message)}
            className={styles.textarea}
            {...register('message')}
          />
        </div>
        {errors.message && (
          <p role="alert" className={styles.error}>
            {errors.message.message}
          </p>
        )}
      </div>

      <button type="submit" className={styles.submitBtn}>
        <span>Send Inquiry</span>
        <ArrowRight size={16} aria-hidden="true" />
      </button>

      {statusMessage && (
        <p aria-live="polite" className={styles.feedback}>
          {statusMessage}
        </p>
      )}
    </form>
  );
}
