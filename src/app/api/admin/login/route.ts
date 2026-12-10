import { NextResponse } from 'next/server';
import { z } from 'zod';
import {
  ADMIN_SESSION_COOKIE,
  createAdminSessionToken,
  verifyAdminCredentials,
} from '@/lib/admin-auth';
import { verifyManagedUserCredentials } from '@/lib/admin-users';

const loginSchema = z.object({
  username: z.string().trim().min(1, 'Admin ID is required.'),
  password: z.string().min(1, 'Password is required.'),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message || 'Please enter your Admin ID and password.',
      },
      { status: 400 }
    );
  }

  const { username, password } = parsed.data;
  const envOk = verifyAdminCredentials(username, password);
  const managedResult = envOk
    ? { valid: true, role: 'super_admin' as const }
    : await verifyManagedUserCredentials(username, password);

  if (!managedResult.valid) {
    return NextResponse.json(
      { ok: false, error: 'Invalid Admin ID or password.' },
      { status: 401 }
    );
  }

  const role = managedResult.role ?? 'super_admin';
  const token = await createAdminSessionToken(username, role);
  const response = NextResponse.json({ ok: true, username, role });
  response.cookies.set(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 60 * 60 * 24,
  });

  return response;
}
