import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/admin-auth';
import { getCloudflareDbInfo } from '@/lib/cloudflare-db';

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const dbInfo = await getCloudflareDbInfo();
  return NextResponse.json({ ok: true, dbInfo });
}
