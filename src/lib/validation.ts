import { z } from 'zod';

export const enquirySchema = z.object({
  firstName: z.string().trim().min(1, 'First name is required.'),
  lastName: z.string().trim().min(1, 'Last name is required.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z.string().trim().min(7, 'Please enter a valid phone number.'),
  property: z.enum(['bodhgaya', 'dhanbad']),
  subject: z.string().trim().min(2, 'Please enter a subject.'),
  message: z.string().trim().min(10, 'Please enter at least 10 characters.'),
});

export type EnquiryFormValues = z.infer<typeof enquirySchema>;

export const homeEnquirySchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z.string().trim().min(7, 'Please enter a valid phone number.'),
  property: z.enum(['bodhgaya', 'dhanbad']),
  message: z.string().trim().min(10, 'Please enter at least 10 characters.'),
});

export type HomeEnquiryFormValues = z.infer<typeof homeEnquirySchema>;

export const newsletterSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.'),
  consent: z.literal(true, {
    error: 'Please accept the Privacy Policy to subscribe.',
  }),
});

export type NewsletterFormValues = z.infer<typeof newsletterSchema>;
