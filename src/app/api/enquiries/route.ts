import { NextResponse } from 'next/server';
import { z } from 'zod';
import { storeEnquiryInCloudflare } from '@/lib/cloudflare-enquiries';

const publicEnquirySchema = z.object({
  source: z.enum(['contact', 'home']),
  property: z.enum(['bodhgaya', 'dhanbad']),
  name: z.string().trim().min(2, 'Name is required.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  phone: z.string().trim().min(7, 'Please enter a valid phone number.'),
  subject: z.string().trim().min(2).default('General Enquiry'),
  message: z.string().trim().min(10, 'Please enter at least 10 characters.'),
});

export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  const parsed = publicEnquirySchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message || 'Please check your enquiry details.',
      },
      { status: 400 }
    );
  }

  try {
    const result = await storeEnquiryInCloudflare(parsed.data);
    return NextResponse.json(
      { ok: true, enquiry: result.enquiry, mode: result.mode },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Unable to submit enquiry right now.' },
      { status: 502 }
    );
  }
}
