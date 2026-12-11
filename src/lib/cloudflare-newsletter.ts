import crypto from 'node:crypto';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import type {
  AdminNewsletterRecord,
  BookingStorageMode,
  NewsletterSubscriberStatus,
} from '@/lib/booking-types';

interface D1PreparedStatementLike {
  bind(...values: unknown[]): D1PreparedStatementLike;
  run(): Promise<{ success: boolean }>;
  all<T = unknown>(): Promise<{ success: boolean; results: T[] }>;
}

interface D1DatabaseLike {
  prepare(query: string): D1PreparedStatementLike;
}

export interface NewNewsletterInput {
  email: string;
  source?: string;
}

interface RawNewsletterRow {
  id: string;
  email: string;
  source: string;
  status: string;
  created_at: string;
  updated_at: string;
}

function normalizeNewsletterStatus(
  status: string | undefined
): NewsletterSubscriberStatus {
  return status === 'unsubscribed' ? 'unsubscribed' : 'subscribed';
}

function mapRowToSubscriber(row: RawNewsletterRow): AdminNewsletterRecord {
  return {
    id: row.id,
    email: row.email,
    source: row.source || 'footer',
    status: normalizeNewsletterStatus(row.status),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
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

const CREATE_TABLE_SQL = `CREATE TABLE IF NOT EXISTS newsletter_subscribers (
  id TEXT PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  source TEXT NOT NULL DEFAULT 'footer',
  status TEXT NOT NULL DEFAULT 'subscribed',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
)`;

async function ensureNewsletterTableD1(db: D1DatabaseLike): Promise<void> {
  await db.prepare(CREATE_TABLE_SQL).run();
}

async function readLocalSubscribers(): Promise<AdminNewsletterRecord[]> {
  try {
    const fs = await import('node:fs/promises');
    const path = await import('node:path');
    const filePath = path.join(process.cwd(), '.data', 'newsletter.json');
    const raw = await fs.readFile(filePath, 'utf8');
    const parsed = JSON.parse(raw) as AdminNewsletterRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeLocalSubscribers(
  items: AdminNewsletterRecord[]
): Promise<void> {
  try {
    const fs = await import('node:fs/promises');
    const path = await import('node:path');
    const dirPath = path.join(process.cwd(), '.data');
    await fs.mkdir(dirPath, { recursive: true });
    await fs.writeFile(
      path.join(dirPath, 'newsletter.json'),
      JSON.stringify(items, null, 2),
      'utf8'
    );
  } catch {
    // Ignore read-only filesystem
  }
}

async function queryD1Rest<T = unknown>(
  accountId: string,
  databaseId: string,
  apiToken: string,
  sql: string,
  params: unknown[] = []
): Promise<T[]> {
  const endpoint = `https://api.cloudflare.com/client/v4/accounts/${accountId}/d1/database/${databaseId}/query`;
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiToken}`,
    },
    body: JSON.stringify({ sql, params }),
    cache: 'no-store',
  });
  const data = (await res.json().catch(() => null)) as {
    success?: boolean;
    result?: Array<{ results?: T[] }>;
  } | null;
  return data?.result?.[0]?.results ?? [];
}

export async function storeNewsletterSubscriberInCloudflare(
  input: NewNewsletterInput
): Promise<{
  subscriber: AdminNewsletterRecord;
  mode: BookingStorageMode;
  alreadySubscribed: boolean;
}> {
  const normalizedEmail = input.email.trim().toLowerCase();
  const source = (input.source || 'footer').trim() || 'footer';
  const now = new Date().toISOString();

  const db = await getBoundD1();
  if (db) {
    await ensureNewsletterTableD1(db);
    const existingRes = await db
      .prepare('SELECT * FROM newsletter_subscribers WHERE email = ? LIMIT 1')
      .bind(normalizedEmail)
      .all<RawNewsletterRow>();
    const existing = existingRes.results?.[0];

    if (existing) {
      await db
        .prepare(
          `UPDATE newsletter_subscribers
           SET status = 'subscribed', source = ?, updated_at = ?
           WHERE id = ?`
        )
        .bind(source, now, existing.id)
        .run();

      return {
        subscriber: {
          ...mapRowToSubscriber(existing),
          source,
          status: 'subscribed',
          updatedAt: now,
        },
        mode: 'd1-binding',
        alreadySubscribed: existing.status === 'subscribed',
      };
    }

    const subscriber: AdminNewsletterRecord = {
      id: crypto.randomUUID(),
      email: normalizedEmail,
      source,
      status: 'subscribed',
      createdAt: now,
      updatedAt: now,
    };

    await db
      .prepare(
        `INSERT INTO newsletter_subscribers (
          id, email, source, status, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?)`
      )
      .bind(
        subscriber.id,
        subscriber.email,
        subscriber.source,
        subscriber.status,
        subscriber.createdAt,
        subscriber.updatedAt
      )
      .run();

    return { subscriber, mode: 'd1-binding', alreadySubscribed: false };
  }

  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
  const databaseId = process.env.CLOUDFLARE_D1_DATABASE_ID?.trim();
  const apiToken = process.env.CLOUDFLARE_API_TOKEN?.trim();

  if (accountId && databaseId && apiToken) {
    await queryD1Rest(accountId, databaseId, apiToken, CREATE_TABLE_SQL);
    const existingRows = await queryD1Rest<RawNewsletterRow>(
      accountId,
      databaseId,
      apiToken,
      'SELECT * FROM newsletter_subscribers WHERE email = ? LIMIT 1',
      [normalizedEmail]
    );
    const existing = existingRows[0];

    if (existing) {
      await queryD1Rest(
        accountId,
        databaseId,
        apiToken,
        `UPDATE newsletter_subscribers
         SET status = 'subscribed', source = ?, updated_at = ?
         WHERE id = ?`,
        [source, now, existing.id]
      );
      return {
        subscriber: {
          ...mapRowToSubscriber(existing),
          source,
          status: 'subscribed',
          updatedAt: now,
        },
        mode: 'd1-rest',
        alreadySubscribed: existing.status === 'subscribed',
      };
    }

    const subscriber: AdminNewsletterRecord = {
      id: crypto.randomUUID(),
      email: normalizedEmail,
      source,
      status: 'subscribed',
      createdAt: now,
      updatedAt: now,
    };

    await queryD1Rest(
      accountId,
      databaseId,
      apiToken,
      `INSERT INTO newsletter_subscribers (
        id, email, source, status, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?)`,
      [
        subscriber.id,
        subscriber.email,
        subscriber.source,
        subscriber.status,
        subscriber.createdAt,
        subscriber.updatedAt,
      ]
    );

    return { subscriber, mode: 'd1-rest', alreadySubscribed: false };
  }

  const local = await readLocalSubscribers();
  const existingIdx = local.findIndex(
    (item) => item.email.toLowerCase() === normalizedEmail
  );
  if (existingIdx !== -1) {
    const prev = local[existingIdx]!;
    const updated: AdminNewsletterRecord = {
      ...prev,
      source,
      status: 'subscribed',
      updatedAt: now,
    };
    local[existingIdx] = updated;
    await writeLocalSubscribers(local);
    return {
      subscriber: updated,
      mode: 'unconfigured',
      alreadySubscribed: prev.status === 'subscribed',
    };
  }

  const subscriber: AdminNewsletterRecord = {
    id: crypto.randomUUID(),
    email: normalizedEmail,
    source,
    status: 'subscribed',
    createdAt: now,
    updatedAt: now,
  };
  local.unshift(subscriber);
  await writeLocalSubscribers(local);
  return { subscriber, mode: 'unconfigured', alreadySubscribed: false };
}

export async function listNewsletterSubscribersFromCloudflare(
  limit = 200
): Promise<AdminNewsletterRecord[]> {
  const safeLimit = Math.min(Math.max(limit, 1), 500);

  const db = await getBoundD1();
  if (db) {
    try {
      await ensureNewsletterTableD1(db);
      const res = await db
        .prepare(
          'SELECT * FROM newsletter_subscribers ORDER BY created_at DESC LIMIT ?'
        )
        .bind(safeLimit)
        .all<RawNewsletterRow>();
      return (res.results ?? []).map(mapRowToSubscriber);
    } catch {
      return [];
    }
  }

  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
  const databaseId = process.env.CLOUDFLARE_D1_DATABASE_ID?.trim();
  const apiToken = process.env.CLOUDFLARE_API_TOKEN?.trim();

  if (accountId && databaseId && apiToken) {
    try {
      await queryD1Rest(accountId, databaseId, apiToken, CREATE_TABLE_SQL);
      const rows = await queryD1Rest<RawNewsletterRow>(
        accountId,
        databaseId,
        apiToken,
        'SELECT * FROM newsletter_subscribers ORDER BY created_at DESC LIMIT ?',
        [safeLimit]
      );
      return rows.map(mapRowToSubscriber);
    } catch {
      return [];
    }
  }

  const local = await readLocalSubscribers();
  return local.slice(0, safeLimit);
}

export async function updateNewsletterStatusInCloudflare(
  id: string,
  status: NewsletterSubscriberStatus
): Promise<void> {
  const now = new Date().toISOString();

  const db = await getBoundD1();
  if (db) {
    await ensureNewsletterTableD1(db);
    await db
      .prepare(
        'UPDATE newsletter_subscribers SET status = ?, updated_at = ? WHERE id = ?'
      )
      .bind(status, now, id)
      .run();
    return;
  }

  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
  const databaseId = process.env.CLOUDFLARE_D1_DATABASE_ID?.trim();
  const apiToken = process.env.CLOUDFLARE_API_TOKEN?.trim();

  if (accountId && databaseId && apiToken) {
    await queryD1Rest(
      accountId,
      databaseId,
      apiToken,
      'UPDATE newsletter_subscribers SET status = ?, updated_at = ? WHERE id = ?',
      [status, now, id]
    );
    return;
  }

  const local = await readLocalSubscribers();
  const updated = local.map((item) =>
    item.id === id ? { ...item, status, updatedAt: now } : item
  );
  await writeLocalSubscribers(updated);
}
