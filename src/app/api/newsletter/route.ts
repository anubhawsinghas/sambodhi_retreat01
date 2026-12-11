import { NextResponse } from 'next/server';
import { z } from 'zod';
import { storeNewsletterSubscriberInCloudflare } from '@/lib/cloudflare-newsletter';
import { newsletterSchema } from '@/lib/validation';

const publicNewsletterSchema = newsletterSchema.extend({
  source: z.string().trim().max(40).optional().default('footer'),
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

  const parsed = publicNewsletterSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error:
          parsed.error.issues[0]?.message ||
          'Please enter a valid email and accept the Privacy Policy.',
      },
      { status: 400 }
    );
  }

  try {
    const result = await storeNewsletterSubscriberInCloudflare({
      email: parsed.data.email,
      source: parsed.data.source,
    });
    return NextResponse.json(
      {
        ok: true,
        subscriber: result.subscriber,
        alreadySubscribed: result.alreadySubscribed,
        mode: result.mode,
      },
      { status: result.alreadySubscribed ? 200 : 201 }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Unable to process your subscription right now.' },
      { status: 502 }
    );
  }
}
