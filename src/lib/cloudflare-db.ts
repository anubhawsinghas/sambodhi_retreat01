import crypto from 'node:crypto';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import type {
  BookingStorageMode,
  CloudflareDbInfo,
  VisitorConsentPayload,
  VisitorConsentRecord,
} from '@/lib/booking-types';

const DEFAULT_DB_NAME = 'sambodhi-bookings';
const DEFAULT_DB_ID = '563aff8a-8241-4319-baa3-4a23069a8ed4';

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

async function runD1Query<T = Record<string, unknown>>(
  sql: string,
  params: unknown[] = []
): Promise<{ mode: BookingStorageMode; rows: T[] }> {
  const db = await getBoundD1();
  if (db) {
    const stmt = params.length > 0 ? db.prepare(sql).bind(...params) : db.prepare(sql);
    const result = await stmt.all<T>();
    return { mode: 'd1-binding', rows: result.results ?? [] };
  }

  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
  const databaseId =
    process.env.CLOUDFLARE_D1_DATABASE_ID?.trim() || DEFAULT_DB_ID;
  const apiToken = process.env.CLOUDFLARE_API_TOKEN?.trim();

  if (accountId && databaseId && apiToken) {
    const endpoint = `https://api.cloudflare.com/client/v4/accounts/${accountId}/d1/database/${databaseId}/query`;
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
      result?: Array<{ results?: T[] }>;
    } | null;

    if (!response.ok || !data?.success) {
      throw new Error(
        data?.errors?.[0]?.message ||
          `Cloudflare D1 API returned status ${response.status}.`
      );
    }

    return {
      mode: 'd1-rest',
      rows: data.result?.[0]?.results ?? [],
    };
  }

  const workerUrl = process.env.CLOUDFLARE_BOOKING_WORKER_URL?.trim();
  if (workerUrl) {
    return { mode: 'worker', rows: [] };
  }

  return { mode: 'unconfigured', rows: [] };
}

export async function storeVisitorConsentInCloudflare(
  payload: VisitorConsentPayload
): Promise<{ stored: boolean; mode: BookingStorageMode; id: string }> {
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();

  const sql = `INSERT INTO visitor_consent_events (
    id, consent_choice, analytics_enabled, personalization_enabled,
    preferred_property, device_type, viewport_width, connection_type,
    reduced_motion, timezone, landing_path, created_at
  ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

  const params = [
    id,
    payload.consentChoice,
    payload.analyticsEnabled ? 1 : 0,
    payload.personalizationEnabled ? 1 : 0,
    payload.preferredProperty ?? null,
    payload.deviceType ?? null,
    typeof payload.viewportWidth === 'number' ? payload.viewportWidth : null,
    payload.connectionType ?? null,
    payload.reducedMotion ? 1 : 0,
    payload.timezone ?? null,
    payload.landingPath ?? null,
    createdAt,
  ];

  const db = await getBoundD1();
  if (db) {
    try {
      await db.prepare(sql).bind(...params).run();
      return { stored: true, mode: 'd1-binding', id };
    } catch {
      return { stored: false, mode: 'd1-binding', id };
    }
  }

  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim();
  const databaseId =
    process.env.CLOUDFLARE_D1_DATABASE_ID?.trim() || DEFAULT_DB_ID;
  const apiToken = process.env.CLOUDFLARE_API_TOKEN?.trim();

  if (accountId && databaseId && apiToken) {
    try {
      await runD1Query(sql, params);
      return { stored: true, mode: 'd1-rest', id };
    } catch {
      return { stored: false, mode: 'd1-rest', id };
    }
  }

  const workerUrl = process.env.CLOUDFLARE_BOOKING_WORKER_URL?.trim();
  if (workerUrl) {
    try {
      const endpoint = `${workerUrl.replace(/\/+$/, '')}/telemetry/consent`;
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, ...payload, createdAt }),
        cache: 'no-store',
      });
      return { stored: res.ok, mode: 'worker', id };
    } catch {
      return { stored: false, mode: 'worker', id };
    }
  }

  return { stored: false, mode: 'unconfigured', id };
}

interface RawConsentRow {
  id: string;
  consent_choice: 'all' | 'essential' | 'custom';
  analytics_enabled: number;
  personalization_enabled: number;
  preferred_property: string | null;
  device_type: string | null;
  viewport_width: number | null;
  connection_type: string | null;
  reduced_motion: number;
  timezone: string | null;
  landing_path: string | null;
  created_at: string;
}

function mapConsentRow(row: RawConsentRow): VisitorConsentRecord {
  return {
    id: row.id,
    consentChoice: row.consent_choice,
    analyticsEnabled: Boolean(row.analytics_enabled),
    personalizationEnabled: Boolean(row.personalization_enabled),
    preferredProperty: row.preferred_property,
    deviceType: row.device_type,
    viewportWidth: row.viewport_width,
    connectionType: row.connection_type,
    reducedMotion: Boolean(row.reduced_motion),
    timezone: row.timezone,
    landingPath: row.landing_path,
    createdAt: row.created_at,
  };
}

export async function getCloudflareDbInfo(): Promise<CloudflareDbInfo> {
  const databaseName =
    process.env.CLOUDFLARE_D1_DATABASE_NAME?.trim() || DEFAULT_DB_NAME;
  const databaseId =
    process.env.CLOUDFLARE_D1_DATABASE_ID?.trim() || DEFAULT_DB_ID;

  const emptyInfo = (
    mode: BookingStorageMode,
    connected: boolean,
    error: string | null
  ): CloudflareDbInfo => ({
    connected,
    mode,
    databaseName,
    databaseId,
    tables: [],
    indexes: [],
    bookingsCount: 0,
    consentEventsCount: 0,
    bookingsByStatus: {},
    bookingsByProperty: {},
    consentSummary: {
      total: 0,
      acceptAll: 0,
      essentialOnly: 0,
      custom: 0,
      analyticsOptIn: 0,
      personalizationOptIn: 0,
      devices: {},
      preferredProperties: {},
    },
    recentConsents: [],
    error,
  });

  try {
    const schemaRes = await runD1Query<{ name: string; type: string }>(
      "SELECT name, type FROM sqlite_master WHERE type IN ('table', 'index') AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf_%' ORDER BY type, name"
    );

    if (schemaRes.mode === 'unconfigured') {
      return emptyInfo('unconfigured', false, null);
    }

    if (schemaRes.mode === 'worker') {
      const workerUrl = process.env.CLOUDFLARE_BOOKING_WORKER_URL?.trim();
      const adminToken = process.env.CLOUDFLARE_ADMIN_API_TOKEN?.trim();
      if (!workerUrl || !adminToken) {
        return emptyInfo(
          'worker',
          false,
          'Set CLOUDFLARE_ADMIN_API_TOKEN to inspect D1 schema via Worker.'
        );
      }

      const res = await fetch(`${workerUrl.replace(/\/+$/, '')}/db-info`, {
        headers: { Authorization: `Bearer ${adminToken}` },
        cache: 'no-store',
      });

      if (!res.ok) {
        return emptyInfo(
          'worker',
          true,
          `Worker connected (status ${res.status} on /db-info; redeploy worker for full schema introspection).`
        );
      }

      const data = (await res.json()) as { ok?: boolean; info?: CloudflareDbInfo };
      if (data.ok && data.info) {
        return { ...data.info, connected: true, mode: 'worker' };
      }
      return emptyInfo('worker', true, null);
    }

    const tables = schemaRes.rows
      .filter((r) => r.type === 'table')
      .map((r) => r.name);
    const indexes = schemaRes.rows
      .filter((r) => r.type === 'index')
      .map((r) => r.name);

    const bookingsByStatus: Record<string, number> = {};
    const bookingsByProperty: Record<string, number> = {};
    let bookingsCount = 0;

    if (tables.includes('bookings')) {
      const statusRows = await runD1Query<{ status: string; count: number }>(
        'SELECT status, COUNT(*) as count FROM bookings GROUP BY status'
      );
      for (const row of statusRows.rows) {
        bookingsByStatus[row.status] = Number(row.count);
        bookingsCount += Number(row.count);
      }

      const propRows = await runD1Query<{ property: string; count: number }>(
        'SELECT property, COUNT(*) as count FROM bookings GROUP BY property'
      );
      for (const row of propRows.rows) {
        bookingsByProperty[row.property] = Number(row.count);
      }
    }

    let consentEventsCount = 0;
    const devices: Record<string, number> = {};
    const preferredProperties: Record<string, number> = {};
    let acceptAll = 0;
    let essentialOnly = 0;
    let custom = 0;
    let analyticsOptIn = 0;
    let personalizationOptIn = 0;
    let recentConsents: VisitorConsentRecord[] = [];

    if (tables.includes('visitor_consent_events')) {
      const recentRes = await runD1Query<RawConsentRow>(
        'SELECT * FROM visitor_consent_events ORDER BY created_at DESC LIMIT 25'
      );
      recentConsents = recentRes.rows.map(mapConsentRow);

      const summaryRes = await runD1Query<{
        consent_choice: 'all' | 'essential' | 'custom';
        analytics_enabled: number;
        personalization_enabled: number;
        device_type: string | null;
        preferred_property: string | null;
        count: number;
      }>(
        'SELECT consent_choice, analytics_enabled, personalization_enabled, device_type, preferred_property, COUNT(*) as count FROM visitor_consent_events GROUP BY consent_choice, analytics_enabled, personalization_enabled, device_type, preferred_property'
      );

      for (const row of summaryRes.rows) {
        const c = Number(row.count);
        consentEventsCount += c;
        if (row.consent_choice === 'all') acceptAll += c;
        else if (row.consent_choice === 'essential') essentialOnly += c;
        else custom += c;

        if (row.analytics_enabled) analyticsOptIn += c;
        if (row.personalization_enabled) personalizationOptIn += c;
        if (row.device_type) {
          devices[row.device_type] = (devices[row.device_type] ?? 0) + c;
        }
        if (row.preferred_property) {
          preferredProperties[row.preferred_property] =
            (preferredProperties[row.preferred_property] ?? 0) + c;
        }
      }
    }

    return {
      connected: true,
      mode: schemaRes.mode,
      databaseName,
      databaseId,
      tables,
      indexes,
      bookingsCount,
      consentEventsCount,
      bookingsByStatus,
      bookingsByProperty,
      consentSummary: {
        total: consentEventsCount,
        acceptAll,
        essentialOnly,
        custom,
        analyticsOptIn,
        personalizationOptIn,
        devices,
        preferredProperties,
      },
      recentConsents,
      error: null,
    };
  } catch (err) {
    return emptyInfo(
      'unconfigured',
      false,
      err instanceof Error ? err.message : 'Unable to query Cloudflare D1.'
    );
  }
}
