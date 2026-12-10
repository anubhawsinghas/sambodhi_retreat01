import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getAdminSession } from '@/lib/admin-auth';
import {
  BOOKING_STATUSES,
  BookingStorageError,
  updateBookingStatusInCloudflare,
} from '@/lib/cloudflare-bookings';

const updateStatusSchema = z.object({
  status: z.enum(BOOKING_STATUSES as [string, ...string[]]),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  if (!id) {
    return NextResponse.json(
      { ok: false, error: 'Missing booking id.' },
      { status: 400 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  const parsed = updateStatusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'Invalid booking status.' },
      { status: 400 }
    );
  }

  try {
    const result = await updateBookingStatusInCloudflare(
      id,
      parsed.data.status as (typeof BOOKING_STATUSES)[number]
    );
    return NextResponse.json({
      ok: true,
      id,
      status: result.status,
      mode: result.mode,
    });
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
        error: 'Unable to update booking status.',
      },
      { status: 502 }
    );
  }
}
