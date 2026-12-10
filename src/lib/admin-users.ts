import { getCloudflareContext } from '@opennextjs/cloudflare';

export type AdminRole = 'super_admin' | 'manager' | 'front_desk' | 'editor';
export type AdminUserStatus = 'active' | 'disabled';

export interface StoredAdminUser {
  id: string;
  username: string;
  fullName: string;
  email: string;
  role: AdminRole;
  status: AdminUserStatus;
  passwordHash: string;
  createdAt: string;
  updatedAt: string;
}

export interface PublicAdminUser {
  id: string;
  username: string;
  fullName: string;
  email: string;
  role: AdminRole;
  status: AdminUserStatus;
  createdAt: string;
  updatedAt: string;
  isPrimaryEnvUser?: boolean;
}

const USERS_OVERRIDE_KEY = 'admin_users_list';

interface D1PreparedStatementLike {
  bind(...values: unknown[]): D1PreparedStatementLike;
  run(): Promise<{ success: boolean }>;
  all<T = unknown>(): Promise<{ success: boolean; results: T[] }>;
}

interface D1DatabaseLike {
  prepare(query: string): D1PreparedStatementLike;
}

async function getBoundD1(): Promise<D1DatabaseLike | null> {
  try {
    const context = await getCloudflareContext({ async: true });
    const env = context.env as { DB?: D1DatabaseLike } | undefined;
    return env?.DB ?? null;
  } catch {
    return null;
  }
}

export async function hashPassword(password: string): Promise<string> {
  const data = new TextEncoder().encode(`sambodhi-salt-v1:${password}`);
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

async function getDefaultSeedUsers(): Promise<StoredAdminUser[]> {
  const now = '2026-01-01T00:00:00.000Z';
  return [
    {
      id: 'seed-manager-1',
      username: 'manager',
      fullName: 'Operations Manager',
      email: 'manager@sambodhiretreat.org',
      role: 'manager',
      status: 'active',
      passwordHash: await hashPassword('manager@2026'),
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'seed-frontdesk-1',
      username: 'frontdesk',
      fullName: 'Front Desk Concierge',
      email: 'concierge@sambodhiretreat.org',
      role: 'front_desk',
      status: 'active',
      passwordHash: await hashPassword('desk@2026'),
      createdAt: now,
      updatedAt: now,
    },
    {
      id: 'seed-editor-1',
      username: 'editor',
      fullName: 'Content Editor',
      email: 'editorial@sambodhiretreat.org',
      role: 'editor',
      status: 'active',
      passwordHash: await hashPassword('editor@2026'),
      createdAt: now,
      updatedAt: now,
    },
  ];
}

async function readLocalUsers(): Promise<StoredAdminUser[] | null> {
  try {
    const fs = await import('node:fs/promises');
    const path = await import('node:path');
    const filePath = path.join(process.cwd(), '.data', 'admin-users.json');
    const raw = await fs.readFile(filePath, 'utf8');
    const parsed = JSON.parse(raw) as StoredAdminUser[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return null;
  }
}

async function writeLocalUsers(users: StoredAdminUser[]): Promise<void> {
  try {
    const fs = await import('node:fs/promises');
    const path = await import('node:path');
    const dirPath = path.join(process.cwd(), '.data');
    await fs.mkdir(dirPath, { recursive: true });
    await fs.writeFile(
      path.join(dirPath, 'admin-users.json'),
      JSON.stringify(users, null, 2),
      'utf8'
    );
  } catch {
    // Ignore read-only filesystem
  }
}

export async function loadStoredAdminUsers(): Promise<StoredAdminUser[]> {
  const db = await getBoundD1();
  if (db) {
    try {
      await db
        .prepare(
          'CREATE TABLE IF NOT EXISTS cms_overrides (key TEXT PRIMARY KEY, value_json TEXT NOT NULL, updated_at TEXT NOT NULL)'
        )
        .run();
      const res = await db
        .prepare('SELECT value_json FROM cms_overrides WHERE key = ?')
        .bind(USERS_OVERRIDE_KEY)
        .all<{ value_json: string }>();
      const raw = res.results?.[0]?.value_json;
      const parsed = raw ? (JSON.parse(raw) as StoredAdminUser[]) : [];
      if (!Array.isArray(parsed) || parsed.length === 0) {
        const seeded = await getDefaultSeedUsers();
        await saveStoredAdminUsers(seeded);
        return seeded;
      }
      return parsed;
    } catch {
      return getDefaultSeedUsers();
    }
  }

  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
  const databaseId = process.env.CLOUDFLARE_D1_DATABASE_ID?.trim();
  const apiToken = process.env.CLOUDFLARE_API_TOKEN?.trim();

  if (accountId && databaseId && apiToken) {
    try {
      const endpoint = `https://api.cloudflare.com/client/v4/accounts/${accountId}/d1/database/${databaseId}/query`;
      await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiToken}`,
        },
        body: JSON.stringify({
          sql: 'CREATE TABLE IF NOT EXISTS cms_overrides (key TEXT PRIMARY KEY, value_json TEXT NOT NULL, updated_at TEXT NOT NULL)',
          params: [],
        }),
        cache: 'no-store',
      });
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiToken}`,
        },
        body: JSON.stringify({
          sql: 'SELECT value_json FROM cms_overrides WHERE key = ?',
          params: [USERS_OVERRIDE_KEY],
        }),
        cache: 'no-store',
      });
      const data = (await res.json().catch(() => null)) as {
        result?: Array<{ results?: Array<{ value_json: string }> }>;
      } | null;
      const raw = data?.result?.[0]?.results?.[0]?.value_json;
      const parsed = raw ? (JSON.parse(raw) as StoredAdminUser[]) : [];
      if (!Array.isArray(parsed) || parsed.length === 0) {
        const seeded = await getDefaultSeedUsers();
        await saveStoredAdminUsers(seeded);
        return seeded;
      }
      return parsed;
    } catch {
      return getDefaultSeedUsers();
    }
  }

  const local = await readLocalUsers();
  if (local === null || local.length === 0) {
    const seeded = await getDefaultSeedUsers();
    await writeLocalUsers(seeded);
    return seeded;
  }
  return local;
}

export async function saveStoredAdminUsers(users: StoredAdminUser[]): Promise<void> {
  const updatedAt = new Date().toISOString();
  const serialized = JSON.stringify(users);

  const db = await getBoundD1();
  if (db) {
    await db
      .prepare(
        'CREATE TABLE IF NOT EXISTS cms_overrides (key TEXT PRIMARY KEY, value_json TEXT NOT NULL, updated_at TEXT NOT NULL)'
      )
      .run();
    await db
      .prepare(
        'INSERT INTO cms_overrides (key, value_json, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at'
      )
      .bind(USERS_OVERRIDE_KEY, serialized, updatedAt)
      .run();
    return;
  }

  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
  const databaseId = process.env.CLOUDFLARE_D1_DATABASE_ID?.trim();
  const apiToken = process.env.CLOUDFLARE_API_TOKEN?.trim();

  if (accountId && databaseId && apiToken) {
    const endpoint = `https://api.cloudflare.com/client/v4/accounts/${accountId}/d1/database/${databaseId}/query`;
    await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiToken}`,
      },
      body: JSON.stringify({
        sql: 'INSERT INTO cms_overrides (key, value_json, updated_at) VALUES (?, ?, ?) ON CONFLICT(key) DO UPDATE SET value_json = excluded.value_json, updated_at = excluded.updated_at',
        params: [USERS_OVERRIDE_KEY, serialized, updatedAt],
      }),
      cache: 'no-store',
    });
    return;
  }

  await writeLocalUsers(users);
}

export function getPrimaryEnvUsername(): string {
  return process.env.ADMIN_USERNAME?.trim() || 'admin';
}

export async function listPublicAdminUsers(): Promise<PublicAdminUser[]> {
  const primaryUsername = getPrimaryEnvUsername();
  const stored = await loadStoredAdminUsers();

  const publicStored: PublicAdminUser[] = stored.map((u) => ({
    id: u.id,
    username: u.username,
    fullName: u.fullName,
    email: u.email,
    role: u.role,
    status: u.status,
    createdAt: u.createdAt,
    updatedAt: u.updatedAt,
  }));

  const hasPrimary = publicStored.some(
    (u) => u.username.toLowerCase() === primaryUsername.toLowerCase()
  );

  if (!hasPrimary) {
    publicStored.unshift({
      id: 'primary-env-admin',
      username: primaryUsername,
      fullName: 'Primary Administrator',
      email: 'admin@sambodhiretreat.org',
      role: 'super_admin',
      status: 'active',
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
      isPrimaryEnvUser: true,
    });
  }

  return publicStored;
}

export async function verifyManagedUserCredentials(
  username: string,
  password: string
): Promise<{ valid: boolean; role?: AdminRole }> {
  const users = await loadStoredAdminUsers();
  const match = users.find(
    (u) => u.username.toLowerCase() === username.trim().toLowerCase()
  );
  if (!match || match.status !== 'active') {
    return { valid: false };
  }
  const incomingHash = await hashPassword(password);
  if (incomingHash !== match.passwordHash) {
    return { valid: false };
  }
  return { valid: true, role: match.role };
}
