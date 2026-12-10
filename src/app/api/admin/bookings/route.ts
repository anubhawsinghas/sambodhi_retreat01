import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/admin-auth';
import {
  BookingStorageError,
  listBookingsFromCloudflare,
} from '@/lib/cloudflare-bookings';

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const url = new URL(request.url);
  const propertyParam = url.searchParams.get('property');
  const limitParam = Number(url.searchParams.get('limit') || '100');

  const property =
    propertyParam === 'bodhgaya' || propertyParam === 'dhanbad'
      ? propertyParam
      : undefined;

  try {
    const result = await listBookingsFromCloudflare({
      property,
      limit: Number.isFinite(limitParam) ? limitParam : 100,
    });
    return NextResponse.json({
      ok: true,
      mode: result.mode,
      bookings: result.bookings,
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
        error: 'Unable to fetch bookings right now.',
      },
      { status: 502 }
    );
  }
}
