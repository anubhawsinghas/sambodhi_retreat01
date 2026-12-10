import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getAdminSession } from '@/lib/admin-auth';
import { ENQUIRY_STATUSES, type EnquiryStatus } from '@/lib/booking-types';
import {
  listEnquiriesFromCloudflare,
  updateEnquiryStatusInCloudflare,
} from '@/lib/cloudflare-enquiries';

const updateEnquirySchema = z.object({
  id: z.string().trim().min(1),
  status: z.enum(ENQUIRY_STATUSES as [string, ...string[]]),
});

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const url = new URL(request.url);
  const limitParam = Number(url.searchParams.get('limit') || '100');
  const enquiries = await listEnquiriesFromCloudflare(
    Number.isFinite(limitParam) ? limitParam : 100
  );
  return NextResponse.json({ ok: true, enquiries });
}

export async function PATCH(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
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

  const parsed = updateEnquirySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'Invalid enquiry status update.' },
      { status: 400 }
    );
  }

  await updateEnquiryStatusInCloudflare(
    parsed.data.id,
    parsed.data.status as EnquiryStatus
  );
  return NextResponse.json({ ok: true, id: parsed.data.id, status: parsed.data.status });
}
