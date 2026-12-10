import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getAdminSession } from '@/lib/admin-auth';
import {
  getPrimaryEnvUsername,
  hashPassword,
  listPublicAdminUsers,
  loadStoredAdminUsers,
  saveStoredAdminUsers,
  type StoredAdminUser,
} from '@/lib/admin-users';

const createUserSchema = z.object({
  username: z
    .string()
    .trim()
    .min(2, 'Admin ID must be at least 2 characters.')
    .max(40, 'Admin ID must be under 40 characters.')
    .regex(/^[a-zA-Z0-9._-]+$/, 'Admin ID can only contain letters, numbers, ., _, and -.'),
  fullName: z.string().trim().min(2, 'Full name is required.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  role: z.enum(['super_admin', 'manager', 'front_desk', 'editor']),
  status: z.enum(['active', 'disabled']).default('active'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
});

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const users = await listPublicAdminUsers();
  return NextResponse.json({ ok: true, users });
}

export async function POST(request: Request) {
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

  const parsed = createUserSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message || 'Invalid user details.',
      },
      { status: 400 }
    );
  }

  const input = parsed.data;
  const existing = await loadStoredAdminUsers();
  const primary = getPrimaryEnvUsername();

  const duplicate =
    input.username.toLowerCase() === primary.toLowerCase() ||
    existing.some((u) => u.username.toLowerCase() === input.username.toLowerCase());

  if (duplicate) {
    return NextResponse.json(
      { ok: false, error: `Admin ID "${input.username}" already exists.` },
      { status: 409 }
    );
  }

  const now = new Date().toISOString();
  const newUser: StoredAdminUser = {
    id: crypto.randomUUID(),
    username: input.username,
    fullName: input.fullName,
    email: input.email,
    role: input.role,
    status: input.status,
    passwordHash: await hashPassword(input.password),
    createdAt: now,
    updatedAt: now,
  };

  existing.push(newUser);
  await saveStoredAdminUsers(existing);

  const users = await listPublicAdminUsers();
  return NextResponse.json({ ok: true, users }, { status: 201 });
}
