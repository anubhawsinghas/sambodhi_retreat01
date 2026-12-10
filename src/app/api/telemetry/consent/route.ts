import { NextResponse } from 'next/server';
import { z } from 'zod';
import { storeVisitorConsentInCloudflare } from '@/lib/cloudflare-db';

const consentSchema = z.object({
  consentChoice: z.enum(['all', 'essential', 'custom']),
  analyticsEnabled: z.boolean(),
  personalizationEnabled: z.boolean(),
  preferredProperty: z.enum(['bodhgaya', 'dhanbad']).nullable().optional(),
  deviceType: z.enum(['mobile', 'tablet', 'desktop']).optional(),
  viewportWidth: z.number().int().min(100).max(10000).optional(),
  connectionType: z.string().trim().max(32).optional(),
  reducedMotion: z.boolean().optional(),
  timezone: z.string().trim().max(64).optional(),
  landingPath: z.string().trim().max(240).optional(),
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

  const parsed = consentSchema.safeParse(rawBody);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: 'Invalid consent telemetry payload.' },
      { status: 400 }
    );
  }

  const result = await storeVisitorConsentInCloudflare(parsed.data);
  return NextResponse.json({
    ok: true,
    stored: result.stored,
    mode: result.mode,
    id: result.id,
  });
}
