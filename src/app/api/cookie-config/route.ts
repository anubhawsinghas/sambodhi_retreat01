import { NextResponse } from 'next/server';
import { loadCmsOverrides, resolveCookieConfig } from '@/lib/cms-overrides';

export const dynamic = 'force-dynamic';

export async function GET() {
  const { state } = await loadCmsOverrides();
  const config = resolveCookieConfig(state.cookieConfig);
  return NextResponse.json({ ok: true, config });
}
