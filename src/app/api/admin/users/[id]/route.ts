import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getAdminSession } from '@/lib/admin-auth';
import {
  hashPassword,
  listPublicAdminUsers,
  loadStoredAdminUsers,
  saveStoredAdminUsers,
} from '@/lib/admin-users';

const updateUserSchema = z.object({
  fullName: z.string().trim().min(2).optional(),
  email: z.string().trim().email().optional(),
  role: z.enum(['super_admin', 'manager', 'front_desk', 'editor']).optional(),
  status: z.enum(['active', 'disabled']).optional(),
  password: z.string().min(6, 'Password must be at least 6 characters.').optional(),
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
  if (!id || id === 'primary-env-admin') {
    return NextResponse.json(
      {
        ok: false,
        error: 'The primary environment administrator is managed via environment variables.',
      },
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

  const parsed = updateUserSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message || 'Invalid user update payload.',
      },
      { status: 400 }
    );
  }

  const users = await loadStoredAdminUsers();
  const idx = users.findIndex((u) => u.id === id);
  if (idx === -1) {
    return NextResponse.json({ ok: false, error: 'User not found.' }, { status: 404 });
  }

  const target = users[idx]!;
  if (
    target.username.toLowerCase() === session.username.toLowerCase() &&
    parsed.data.status === 'disabled'
  ) {
    return NextResponse.json(
      { ok: false, error: 'You cannot disable your own active account.' },
      { status: 400 }
    );
  }

  users[idx] = {
    ...target,
    fullName: parsed.data.fullName ?? target.fullName,
    email: parsed.data.email ?? target.email,
    role: parsed.data.role ?? target.role,
    status: parsed.data.status ?? target.status,
    passwordHash: parsed.data.password
      ? await hashPassword(parsed.data.password)
      : target.passwordHash,
    updatedAt: new Date().toISOString(),
  };

  await saveStoredAdminUsers(users);
  const publicUsers = await listPublicAdminUsers();
  return NextResponse.json({ ok: true, users: publicUsers });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const { id } = await context.params;
  if (!id || id === 'primary-env-admin') {
    return NextResponse.json(
      { ok: false, error: 'Primary environment administrator cannot be deleted.' },
      { status: 400 }
    );
  }

  const users = await loadStoredAdminUsers();
  const target = users.find((u) => u.id === id);
  if (!target) {
    return NextResponse.json({ ok: false, error: 'User not found.' }, { status: 404 });
  }

  if (target.username.toLowerCase() === session.username.toLowerCase()) {
    return NextResponse.json(
      { ok: false, error: 'You cannot delete your own active account.' },
      { status: 400 }
    );
  }

  const nextUsers = users.filter((u) => u.id !== id);
  await saveStoredAdminUsers(nextUsers);
  const publicUsers = await listPublicAdminUsers();
  return NextResponse.json({ ok: true, users: publicUsers });
}
