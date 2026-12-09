import { NextResponse } from 'next/server';
import {
  BookingStorageError,
  storeBookingInCloudflare,
} from '@/lib/cloudflare-bookings';
import { bookingSchema } from '@/lib/validation';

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

  const parsed = bookingSchema.safeParse(rawBody);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        ok: false,
        error: firstIssue?.message || 'Please check your booking details.',
        issues: parsed.error.issues,
      },
      { status: 400 }
    );
  }

  try {
    const booking = await storeBookingInCloudflare(parsed.data);
    return NextResponse.json({ ok: true, booking }, { status: 201 });
  } catch (error) {
    if (error instanceof BookingStorageError) {
      return NextResponse.json(
        { ok: false, code: error.code, error: error.message },
        { status: error.statusCode }
      );
    }

    return NextResponse.json(
      {
        ok: false,
        code: 'CLOUDFLARE_REQUEST_FAILED',
        error: 'Unable to save booking request right now.',
      },
      { status: 502 }
    );
  }
}
