import crypto from 'node:crypto';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import {
  BOOKING_STATUSES,
  type AdminBookingRecord,
  type BookingStatus,
  type BookingStorageMode,
} from '@/lib/booking-types';
import type { BookingFormValues } from '@/lib/validation';

export {
  BOOKING_STATUSES,
  type AdminBookingRecord,
  type BookingStatus,
  type BookingStorageMode,
};

interface D1PreparedStatementLike {
  bind(...values: unknown[]): D1PreparedStatementLike;
  run(): Promise<{ success: boolean }>;
  all<T = unknown>(): Promise<{ success: boolean; results: T[] }>;
}

interface D1DatabaseLike {
  prepare(query: string): D1PreparedStatementLike;
}

export interface StoredBookingRecord {
  id: string;
  referenceCode: string;
  property: BookingFormValues['property'];
  stayType: BookingFormValues['stayType'];
  selectedName: string;
  status: 'pending';
  createdAt: string;
}

export class BookingStorageError extends Error {
  constructor(
    public readonly code:
      | 'BOOKING_STORAGE_NOT_CONFIGURED'
      | 'CLOUDFLARE_REQUEST_FAILED',
    message: string,
    public readonly statusCode: number
  ) {
    super(message);
    this.name = 'BookingStorageError';
  }
}

function generateReferenceCode(property: BookingFormValues['property']): string {
  const prefix = property === 'bodhgaya' ? 'SR-BG' : 'SR-DH';
  const random = crypto.randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase();
  return `${prefix}-${random}`;
}

async function storeViaWorker(
  payload: BookingFormValues,
  workerUrl: string,
  secret?: string
): Promise<StoredBookingRecord> {
  const endpoint = `${workerUrl.replace(/\/+$/, '')}/bookings`;
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (secret) {
    headers['X-Booking-Secret'] = secret;
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers,
    body: JSON.stringify(payload),
    cache: 'no-store',
  });

  const data = (await response.json().catch(() => null)) as {
    ok?: boolean;
    error?: string;
    booking?: StoredBookingRecord;
  } | null;

  if (!response.ok || !data?.ok || !data.booking) {
    throw new BookingStorageError(
      'CLOUDFLARE_REQUEST_FAILED',
      data?.error || `Cloudflare Worker returned status ${response.status}.`,
      502
    );
  }

  return data.booking;
}

async function storeViaD1RestApi(
  payload: BookingFormValues,
  config: {
    accountId: string;
    databaseId: string;
    apiToken: string;
  }
): Promise<StoredBookingRecord> {
  const id = crypto.randomUUID();
  const referenceCode = generateReferenceCode(payload.property);
  const createdAt = new Date().toISOString();

  const endpoint = `https://api.cloudflare.com/client/v4/accounts/${config.accountId}/d1/database/${config.databaseId}/query`;

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${config.apiToken}`,
    },
    body: JSON.stringify({
      sql: `INSERT INTO bookings (
        id, reference_code, property, stay_type, selection_name,
        check_in, check_out, guests, guest_name, guest_email,
        guest_phone, notes, status, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      params: [
        id,
        referenceCode,
        payload.property,
        payload.stayType,
        payload.selectedName,
        payload.checkIn || null,
        payload.checkOut || null,
        payload.guests,
        payload.guestName,
        payload.guestEmail,
        payload.guestPhone,
        payload.notes || null,
        'pending',
        createdAt,
      ],
    }),
    cache: 'no-store',
  });

  const data = (await response.json().catch(() => null)) as {
    success?: boolean;
    errors?: { message?: string }[];
  } | null;

  if (!response.ok || !data?.success) {
    const errorMessage =
      data?.errors?.[0]?.message ||
      `Cloudflare D1 API returned status ${response.status}.`;
    throw new BookingStorageError('CLOUDFLARE_REQUEST_FAILED', errorMessage, 502);
  }

  return {
    id,
    referenceCode,
    property: payload.property,
    stayType: payload.stayType,
    selectedName: payload.selectedName,
    status: 'pending',
    createdAt,
  };
}

async function storeViaBoundD1(
  payload: BookingFormValues,
  db: D1DatabaseLike
): Promise<StoredBookingRecord> {
  const id = crypto.randomUUID();
  const referenceCode = generateReferenceCode(payload.property);
  const createdAt = new Date().toISOString();

  const result = await db
    .prepare(
      `INSERT INTO bookings (
        id, reference_code, property, stay_type, selection_name,
        check_in, check_out, guests, guest_name, guest_email,
        guest_phone, notes, status, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .bind(
      id,
      referenceCode,
      payload.property,
      payload.stayType,
      payload.selectedName,
      payload.checkIn || null,
      payload.checkOut || null,
      payload.guests,
      payload.guestName,
      payload.guestEmail,
      payload.guestPhone,
      payload.notes || null,
      'pending',
      createdAt
    )
    .run();

  if (!result.success) {
    throw new BookingStorageError(
      'CLOUDFLARE_REQUEST_FAILED',
      'Failed to insert booking into bound Cloudflare D1 database.',
      502
    );
  }

  return {
    id,
    referenceCode,
    property: payload.property,
    stayType: payload.stayType,
    selectedName: payload.selectedName,
    status: 'pending',
    createdAt,
  };
}

/**
 * Persists a validated booking request into Cloudflare D1, using:
 * 1. Native Cloudflare D1 binding (`env.DB`) when running on Cloudflare Workers
 * 2. Deployed Cloudflare Worker (`CLOUDFLARE_BOOKING_WORKER_URL`)
 * 3. Direct Cloudflare D1 REST API (`CLOUDFLARE_ACCOUNT_ID`, `CLOUDFLARE_D1_DATABASE_ID`,
 *    `CLOUDFLARE_API_TOKEN`)
 */
export async function storeBookingInCloudflare(
  payload: BookingFormValues
): Promise<StoredBookingRecord> {
  try {
    const context = await getCloudflareContext({ async: true });
    const env = context.env as { DB?: D1DatabaseLike } | undefined;
    if (env?.DB) {
      return storeViaBoundD1(payload, env.DB);
    }
  } catch {
    // Not running inside OpenNext Cloudflare runtime; fall back to HTTP options below.
  }

  const workerUrl = process.env.CLOUDFLARE_BOOKING_WORKER_URL?.trim();
  if (workerUrl) {
    return storeViaWorker(
      payload,
      workerUrl,
      process.env.CLOUDFLARE_BOOKING_SECRET?.trim()
    );
  }

  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
  const databaseId = process.env.CLOUDFLARE_D1_DATABASE_ID?.trim();
  const apiToken = process.env.CLOUDFLARE_API_TOKEN?.trim();

  if (accountId && databaseId && apiToken) {
    return storeViaD1RestApi(payload, { accountId, databaseId, apiToken });
  }

  throw new BookingStorageError(
    'BOOKING_STORAGE_NOT_CONFIGURED',
    'Cloudflare booking storage is not configured. Set CLOUDFLARE_BOOKING_WORKER_URL or Cloudflare D1 credentials.',
    503
  );
}

interface RawD1BookingRow {
  id: string;
  reference_code: string;
  property: 'bodhgaya' | 'dhanbad';
  stay_type: 'rooms' | 'venues';
  selection_name: string;
  check_in: string | null;
  check_out: string | null;
  guests: string;
  guest_name: string;
  guest_email: string;
  guest_phone: string;
  notes: string | null;
  status: string;
  created_at: string;
}

function normalizeBookingStatus(status: string | undefined): BookingStatus {
  if (
    status === 'confirmed' ||
    status === 'checked_in' ||
    status === 'completed' ||
    status === 'cancelled'
  ) {
    return status;
  }
  return 'pending';
}

function mapRowToAdminBooking(row: RawD1BookingRow): AdminBookingRecord {
  return {
    id: row.id,
    referenceCode: row.reference_code,
    property: row.property,
    stayType: row.stay_type,
    selectedName: row.selection_name,
    checkIn: row.check_in,
    checkOut: row.check_out,
    guests: row.guests,
    guestName: row.guest_name,
    guestEmail: row.guest_email,
    guestPhone: row.guest_phone,
    notes: row.notes,
    status: normalizeBookingStatus(row.status),
    createdAt: row.created_at,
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

export async function getBookingStorageMode(): Promise<BookingStorageMode> {
  const db = await getBoundD1();
  if (db) return 'd1-binding';
  if (process.env.CLOUDFLARE_BOOKING_WORKER_URL?.trim()) return 'worker';
  if (
    process.env.CLOUDFLARE_ACCOUNT_ID?.trim() &&
    process.env.CLOUDFLARE_D1_DATABASE_ID?.trim() &&
    process.env.CLOUDFLARE_API_TOKEN?.trim()
  ) {
    return 'd1-rest';
  }
  return 'unconfigured';
}

export async function listBookingsFromCloudflare(options?: {
  property?: 'bodhgaya' | 'dhanbad';
  limit?: number;
}): Promise<{ mode: BookingStorageMode; bookings: AdminBookingRecord[] }> {
  const limit = Math.min(Math.max(options?.limit ?? 100, 1), 200);
  const property = options?.property;

  const db = await getBoundD1();
  if (db) {
    const stmt = property
      ? db
          .prepare(
            'SELECT * FROM bookings WHERE property = ? ORDER BY created_at DESC LIMIT ?'
          )
          .bind(property, limit)
      : db
          .prepare('SELECT * FROM bookings ORDER BY created_at DESC LIMIT ?')
          .bind(limit);
    const result = await stmt.all<RawD1BookingRow>();
    return {
      mode: 'd1-binding',
      bookings: (result.results ?? []).map(mapRowToAdminBooking),
    };
  }

  const workerUrl = process.env.CLOUDFLARE_BOOKING_WORKER_URL?.trim();
  if (workerUrl) {
    const adminToken = process.env.CLOUDFLARE_ADMIN_API_TOKEN?.trim();
    if (!adminToken) {
      throw new BookingStorageError(
        'BOOKING_STORAGE_NOT_CONFIGURED',
        'Set CLOUDFLARE_ADMIN_API_TOKEN to list bookings from the Cloudflare Worker.',
        503
      );
    }

    const search = new URLSearchParams({ limit: String(limit) });
    if (property) search.set('property', property);
    const endpoint = `${workerUrl.replace(/\/+$/, '')}/bookings?${search.toString()}`;

    const response = await fetch(endpoint, {
      method: 'GET',
      headers: { Authorization: `Bearer ${adminToken}` },
      cache: 'no-store',
    });

    const data = (await response.json().catch(() => null)) as {
      ok?: boolean;
      error?: string;
      bookings?: RawD1BookingRow[];
    } | null;

    if (!response.ok || !data?.ok) {
      throw new BookingStorageError(
        'CLOUDFLARE_REQUEST_FAILED',
        data?.error || `Cloudflare Worker returned status ${response.status}.`,
        502
      );
    }

    return {
      mode: 'worker',
      bookings: (data.bookings ?? []).map(mapRowToAdminBooking),
    };
  }

  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
  const databaseId = process.env.CLOUDFLARE_D1_DATABASE_ID?.trim();
  const apiToken = process.env.CLOUDFLARE_API_TOKEN?.trim();

  if (accountId && databaseId && apiToken) {
    const endpoint = `https://api.cloudflare.com/client/v4/accounts/${accountId}/d1/database/${databaseId}/query`;
    const sql = property
      ? 'SELECT * FROM bookings WHERE property = ? ORDER BY created_at DESC LIMIT ?'
      : 'SELECT * FROM bookings ORDER BY created_at DESC LIMIT ?';
    const params = property ? [property, limit] : [limit];

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiToken}`,
      },
      body: JSON.stringify({ sql, params }),
      cache: 'no-store',
    });

    const data = (await response.json().catch(() => null)) as {
      success?: boolean;
      errors?: { message?: string }[];
      result?: Array<{ results?: RawD1BookingRow[] }>;
    } | null;

    if (!response.ok || !data?.success) {
      throw new BookingStorageError(
        'CLOUDFLARE_REQUEST_FAILED',
        data?.errors?.[0]?.message ||
          `Cloudflare D1 API returned status ${response.status}.`,
        502
      );
    }

    const rows = data.result?.[0]?.results ?? [];
    return {
      mode: 'd1-rest',
      bookings: rows.map(mapRowToAdminBooking),
    };
  }

  return { mode: 'unconfigured', bookings: [] };
}

export async function updateBookingStatusInCloudflare(
  id: string,
  status: BookingStatus
): Promise<{ mode: BookingStorageMode; status: BookingStatus }> {
  const db = await getBoundD1();
  if (db) {
    const result = await db
      .prepare('UPDATE bookings SET status = ? WHERE id = ?')
      .bind(status, id)
      .run();
    if (!result.success) {
      throw new BookingStorageError(
        'CLOUDFLARE_REQUEST_FAILED',
        'Failed to update booking status in Cloudflare D1.',
        502
      );
    }
    return { mode: 'd1-binding', status };
  }

  const workerUrl = process.env.CLOUDFLARE_BOOKING_WORKER_URL?.trim();
  if (workerUrl) {
    const adminToken = process.env.CLOUDFLARE_ADMIN_API_TOKEN?.trim();
    if (!adminToken) {
      throw new BookingStorageError(
        'BOOKING_STORAGE_NOT_CONFIGURED',
        'Set CLOUDFLARE_ADMIN_API_TOKEN to update bookings via Cloudflare Worker.',
        503
      );
    }

    const endpoint = `${workerUrl.replace(/\/+$/, '')}/bookings/${encodeURIComponent(id)}`;
    const response = await fetch(endpoint, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ status }),
      cache: 'no-store',
    });

    const data = (await response.json().catch(() => null)) as {
      ok?: boolean;
      error?: string;
    } | null;

    if (!response.ok || !data?.ok) {
      throw new BookingStorageError(
        'CLOUDFLARE_REQUEST_FAILED',
        data?.error || `Cloudflare Worker returned status ${response.status}.`,
        502
      );
    }

    return { mode: 'worker', status };
  }

  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
  const databaseId = process.env.CLOUDFLARE_D1_DATABASE_ID?.trim();
  const apiToken = process.env.CLOUDFLARE_API_TOKEN?.trim();

  if (accountId && databaseId && apiToken) {
    const endpoint = `https://api.cloudflare.com/client/v4/accounts/${accountId}/d1/database/${databaseId}/query`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiToken}`,
      },
      body: JSON.stringify({
        sql: 'UPDATE bookings SET status = ? WHERE id = ?',
        params: [status, id],
      }),
      cache: 'no-store',
    });

    const data = (await response.json().catch(() => null)) as {
      success?: boolean;
      errors?: { message?: string }[];
    } | null;

    if (!response.ok || !data?.success) {
      throw new BookingStorageError(
        'CLOUDFLARE_REQUEST_FAILED',
        data?.errors?.[0]?.message ||
          `Cloudflare D1 API returned status ${response.status}.`,
        502
      );
    }

    return { mode: 'd1-rest', status };
  }

  throw new BookingStorageError(
    'BOOKING_STORAGE_NOT_CONFIGURED',
    'Cloudflare booking storage is not configured.',
    503
  );
}
