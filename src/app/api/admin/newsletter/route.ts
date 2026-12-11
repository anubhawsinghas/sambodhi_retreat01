import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getAdminSession } from '@/lib/admin-auth';
import {
  NEWSLETTER_STATUSES,
  type NewsletterSubscriberStatus,
} from '@/lib/booking-types';
import {
  listNewsletterSubscribersFromCloudflare,
  updateNewsletterStatusInCloudflare,
} from '@/lib/cloudflare-newsletter';

const updateNewsletterSchema = z.object({
  id: z.string().trim().min(1),
  status: z.enum(NEWSLETTER_STATUSES as [string, ...string[]]),
});

export async function GET(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const url = new URL(request.url);
  const limitParam = Number(url.searchParams.get('limit') || '200');
  const subscribers = await listNewsletterSubscribersFromCloudflare(
    Number.isFinite(limitParam) ? limitParam : 200
  );
  return NextResponse.json({ ok: true, subscribers });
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

  const parsed = updateNewsletterSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'Invalid newsletter status update.' },
      { status: 400 }
    );
  }

  await updateNewsletterStatusInCloudflare(
    parsed.data.id,
    parsed.data.status as NewsletterSubscriberStatus
  );
  return NextResponse.json({
    ok: true,
    id: parsed.data.id,
    status: parsed.data.status,
  });
}
