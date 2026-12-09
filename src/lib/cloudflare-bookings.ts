import crypto from 'node:crypto';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import type { BookingFormValues } from '@/lib/validation';

interface D1PreparedStatementLike {
  bind(...values: unknown[]): D1PreparedStatementLike;
  run(): Promise<{ success: boolean }>;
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
