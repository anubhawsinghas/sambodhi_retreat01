import crypto from 'node:crypto';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import type {
  AdminEnquiryRecord,
  BookingStorageMode,
  EnquiryStatus,
} from '@/lib/booking-types';

interface D1PreparedStatementLike {
  bind(...values: unknown[]): D1PreparedStatementLike;
  run(): Promise<{ success: boolean }>;
  all<T = unknown>(): Promise<{ success: boolean; results: T[] }>;
}

interface D1DatabaseLike {
  prepare(query: string): D1PreparedStatementLike;
}

export interface NewEnquiryInput {
  source: 'contact' | 'home';
  property: 'bodhgaya' | 'dhanbad';
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

interface RawEnquiryRow {
  id: string;
  reference_code: string;
  source: 'contact' | 'home';
  property: 'bodhgaya' | 'dhanbad';
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: string;
  created_at: string;
}

function normalizeEnquiryStatus(status: string | undefined): EnquiryStatus {
  if (
    status === 'in_progress' ||
    status === 'resolved' ||
    status === 'archived'
  ) {
    return status;
  }
  return 'new';
}

function mapRowToEnquiry(row: RawEnquiryRow): AdminEnquiryRecord {
  return {
    id: row.id,
    referenceCode: row.reference_code,
    source: row.source === 'home' ? 'home' : 'contact',
    property: row.property === 'dhanbad' ? 'dhanbad' : 'bodhgaya',
    name: row.name,
    email: row.email,
    phone: row.phone,
    subject: row.subject,
    message: row.message,
    status: normalizeEnquiryStatus(row.status),
    createdAt: row.created_at,
  };
}

function generateEnquiryRef(property: 'bodhgaya' | 'dhanbad'): string {
  const prefix = property === 'bodhgaya' ? 'ENQ-BG' : 'ENQ-DH';
  const random = crypto.randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase();
  return `${prefix}-${random}`;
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

async function ensureEnquiriesTableD1(db: D1DatabaseLike): Promise<void> {
  await db
    .prepare(
      `CREATE TABLE IF NOT EXISTS enquiries (
        id TEXT PRIMARY KEY,
        reference_code TEXT NOT NULL UNIQUE,
        source TEXT NOT NULL,
        property TEXT NOT NULL,
        name TEXT NOT NULL,
        email TEXT NOT NULL,
        phone TEXT NOT NULL,
        subject TEXT NOT NULL,
        message TEXT NOT NULL,
        status TEXT NOT NULL DEFAULT 'new',
        created_at TEXT NOT NULL
      )`
    )
    .run();
}

async function readLocalEnquiries(): Promise<AdminEnquiryRecord[]> {
  try {
    const fs = await import('node:fs/promises');
    const path = await import('node:path');
    const filePath = path.join(process.cwd(), '.data', 'enquiries.json');
    const raw = await fs.readFile(filePath, 'utf8');
    const parsed = JSON.parse(raw) as AdminEnquiryRecord[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

async function writeLocalEnquiries(items: AdminEnquiryRecord[]): Promise<void> {
  try {
    const fs = await import('node:fs/promises');
    const path = await import('node:path');
    const dirPath = path.join(process.cwd(), '.data');
    await fs.mkdir(dirPath, { recursive: true });
    await fs.writeFile(
      path.join(dirPath, 'enquiries.json'),
      JSON.stringify(items, null, 2),
      'utf8'
    );
  } catch {
    // Ignore read-only filesystem
  }
}

export async function storeEnquiryInCloudflare(
  input: NewEnquiryInput
): Promise<{ enquiry: AdminEnquiryRecord; mode: BookingStorageMode }> {
  const enquiry: AdminEnquiryRecord = {
    id: crypto.randomUUID(),
    referenceCode: generateEnquiryRef(input.property),
    source: input.source,
    property: input.property,
    name: input.name,
    email: input.email,
    phone: input.phone,
    subject: input.subject,
    message: input.message,
    status: 'new',
    createdAt: new Date().toISOString(),
  };

  const db = await getBoundD1();
  if (db) {
    await ensureEnquiriesTableD1(db);
    await db
      .prepare(
        `INSERT INTO enquiries (
          id, reference_code, source, property, name, email, phone, subject, message, status, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
      .bind(
        enquiry.id,
        enquiry.referenceCode,
        enquiry.source,
        enquiry.property,
        enquiry.name,
        enquiry.email,
        enquiry.phone,
        enquiry.subject,
        enquiry.message,
        enquiry.status,
        enquiry.createdAt
      )
      .run();
    return { enquiry, mode: 'd1-binding' };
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
        sql: `CREATE TABLE IF NOT EXISTS enquiries (
          id TEXT PRIMARY KEY,
          reference_code TEXT NOT NULL UNIQUE,
          source TEXT NOT NULL,
          property TEXT NOT NULL,
          name TEXT NOT NULL,
          email TEXT NOT NULL,
          phone TEXT NOT NULL,
          subject TEXT NOT NULL,
          message TEXT NOT NULL,
          status TEXT NOT NULL DEFAULT 'new',
          created_at TEXT NOT NULL
        )`,
        params: [],
      }),
      cache: 'no-store',
    });

    await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiToken}`,
      },
      body: JSON.stringify({
        sql: `INSERT INTO enquiries (
          id, reference_code, source, property, name, email, phone, subject, message, status, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        params: [
          enquiry.id,
          enquiry.referenceCode,
          enquiry.source,
          enquiry.property,
          enquiry.name,
          enquiry.email,
          enquiry.phone,
          enquiry.subject,
          enquiry.message,
          enquiry.status,
          enquiry.createdAt,
        ],
      }),
      cache: 'no-store',
    });
    return { enquiry, mode: 'd1-rest' };
  }

  const existing = await readLocalEnquiries();
  existing.unshift(enquiry);
  await writeLocalEnquiries(existing);
  return { enquiry, mode: 'unconfigured' };
}

export async function listEnquiriesFromCloudflare(
  limit = 100
): Promise<AdminEnquiryRecord[]> {
  const safeLimit = Math.min(Math.max(limit, 1), 200);

  const db = await getBoundD1();
  if (db) {
    try {
      await ensureEnquiriesTableD1(db);
      const res = await db
        .prepare('SELECT * FROM enquiries ORDER BY created_at DESC LIMIT ?')
        .bind(safeLimit)
        .all<RawEnquiryRow>();
      return (res.results ?? []).map(mapRowToEnquiry);
    } catch {
      return [];
    }
  }

  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
  const databaseId = process.env.CLOUDFLARE_D1_DATABASE_ID?.trim();
  const apiToken = process.env.CLOUDFLARE_API_TOKEN?.trim();

  if (accountId && databaseId && apiToken) {
    try {
      const endpoint = `https://api.cloudflare.com/client/v4/accounts/${accountId}/d1/database/${databaseId}/query`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiToken}`,
        },
        body: JSON.stringify({
          sql: 'SELECT * FROM enquiries ORDER BY created_at DESC LIMIT ?',
          params: [safeLimit],
        }),
        cache: 'no-store',
      });
      const data = (await res.json().catch(() => null)) as {
        success?: boolean;
        result?: Array<{ results?: RawEnquiryRow[] }>;
      } | null;
      return (data?.result?.[0]?.results ?? []).map(mapRowToEnquiry);
    } catch {
      return [];
    }
  }

  const local = await readLocalEnquiries();
  return local.slice(0, safeLimit);
}

export async function updateEnquiryStatusInCloudflare(
  id: string,
  status: EnquiryStatus
): Promise<void> {
  const db = await getBoundD1();
  if (db) {
    await db
      .prepare('UPDATE enquiries SET status = ? WHERE id = ?')
      .bind(status, id)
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
        sql: 'UPDATE enquiries SET status = ? WHERE id = ?',
        params: [status, id],
      }),
      cache: 'no-store',
    });
    return;
  }

  const local = await readLocalEnquiries();
  const updated = local.map((item) =>
    item.id === id ? { ...item, status } : item
  );
  await writeLocalEnquiries(updated);
}
