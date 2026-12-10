export interface Env {
  DB: D1Database;
  BOOKING_API_SECRET?: string;
  ADMIN_API_TOKEN?: string;
  ALLOWED_ORIGIN?: string;
}

interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  run<T = unknown>(): Promise<{ success: boolean; meta: Record<string, unknown> }>;
  all<T = unknown>(): Promise<{ success: boolean; results: T[] }>;
}

interface D1Database {
  prepare(query: string): D1PreparedStatement;
}

interface BookingPayload {
  property: 'bodhgaya' | 'dhanbad';
  stayType: 'rooms' | 'venues';
  selectedName: string;
  checkIn?: string;
  checkOut?: string;
  guests: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  notes?: string;
}

function corsHeaders(env: Env): Record<string, string> {
  return {
    'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN || '*',
    'Access-Control-Allow-Methods': 'GET, POST, PATCH, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Booking-Secret',
  };
}

function jsonResponse(
  data: unknown,
  status: number,
  env: Env
): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json',
      ...corsHeaders(env),
    },
  });
}

function generateReferenceCode(property: 'bodhgaya' | 'dhanbad'): string {
  const prefix = property === 'bodhgaya' ? 'SR-BG' : 'SR-DH';
  const random = crypto.randomUUID().replace(/-/g, '').slice(0, 6).toUpperCase();
  return `${prefix}-${random}`;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function validatePayload(body: unknown): BookingPayload | null {
  if (!body || typeof body !== 'object') return null;
  const raw = body as Record<string, unknown>;

  if (raw.property !== 'bodhgaya' && raw.property !== 'dhanbad') return null;
  if (raw.stayType !== 'rooms' && raw.stayType !== 'venues') return null;
  if (!isNonEmptyString(raw.selectedName)) return null;
  if (!isNonEmptyString(raw.guests)) return null;
  if (!isNonEmptyString(raw.guestName)) return null;
  if (!isNonEmptyString(raw.guestEmail)) return null;
  if (!isNonEmptyString(raw.guestPhone)) return null;

  return {
    property: raw.property,
    stayType: raw.stayType,
    selectedName: raw.selectedName.trim(),
    checkIn: typeof raw.checkIn === 'string' && raw.checkIn.trim() ? raw.checkIn.trim() : undefined,
    checkOut: typeof raw.checkOut === 'string' && raw.checkOut.trim() ? raw.checkOut.trim() : undefined,
    guests: raw.guests.trim(),
    guestName: raw.guestName.trim(),
    guestEmail: raw.guestEmail.trim(),
    guestPhone: raw.guestPhone.trim(),
    notes: typeof raw.notes === 'string' && raw.notes.trim() ? raw.notes.trim() : undefined,
  };
}

const worker = {
  async fetch(request: Request, env: Env): Promise<Response> {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(env) });
    }

    const url = new URL(request.url);

    if (request.method === 'GET' && url.pathname === '/health') {
      return jsonResponse({ ok: true, service: 'sambodhi-booking-api' }, 200, env);
    }

    if (request.method === 'POST' && url.pathname === '/bookings') {
      if (env.BOOKING_API_SECRET) {
        const provided = request.headers.get('x-booking-secret');
        if (provided !== env.BOOKING_API_SECRET) {
          return jsonResponse({ ok: false, error: 'Unauthorized' }, 401, env);
        }
      }

      let rawBody: unknown;
      try {
        rawBody = await request.json();
      } catch {
        return jsonResponse({ ok: false, error: 'Invalid JSON body' }, 400, env);
      }

      const payload = validatePayload(rawBody);
      if (!payload) {
        return jsonResponse({ ok: false, error: 'Invalid booking payload' }, 400, env);
      }

      const id = crypto.randomUUID();
      const referenceCode = generateReferenceCode(payload.property);
      const createdAt = new Date().toISOString();

      await env.DB.prepare(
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
          payload.checkIn ?? null,
          payload.checkOut ?? null,
          payload.guests,
          payload.guestName,
          payload.guestEmail,
          payload.guestPhone,
          payload.notes ?? null,
          'pending',
          createdAt
        )
        .run();

      return jsonResponse(
        {
          ok: true,
          booking: {
            id,
            referenceCode,
            property: payload.property,
            stayType: payload.stayType,
            selectedName: payload.selectedName,
            status: 'pending',
            createdAt,
          },
        },
        201,
        env
      );
    }

    if (request.method === 'GET' && url.pathname === '/bookings') {
      if (!env.ADMIN_API_TOKEN) {
        return jsonResponse({ ok: false, error: 'Admin listing is not enabled' }, 403, env);
      }

      const auth = request.headers.get('authorization');
      if (auth !== `Bearer ${env.ADMIN_API_TOKEN}`) {
        return jsonResponse({ ok: false, error: 'Unauthorized' }, 401, env);
      }

      const property = url.searchParams.get('property');
      const limitParam = Number(url.searchParams.get('limit') || '50');
      const limit = Number.isFinite(limitParam) ? Math.min(Math.max(limitParam, 1), 200) : 50;

      const result =
        property === 'bodhgaya' || property === 'dhanbad'
          ? await env.DB.prepare(
              'SELECT * FROM bookings WHERE property = ? ORDER BY created_at DESC LIMIT ?'
            )
              .bind(property, limit)
              .all()
          : await env.DB.prepare('SELECT * FROM bookings ORDER BY created_at DESC LIMIT ?')
              .bind(limit)
              .all();

      return jsonResponse({ ok: true, bookings: result.results }, 200, env);
    }

    if (request.method === 'PATCH' && url.pathname.startsWith('/bookings/')) {
      if (!env.ADMIN_API_TOKEN) {
        return jsonResponse({ ok: false, error: 'Admin updates are not enabled' }, 403, env);
      }

      const auth = request.headers.get('authorization');
      if (auth !== `Bearer ${env.ADMIN_API_TOKEN}`) {
        return jsonResponse({ ok: false, error: 'Unauthorized' }, 401, env);
      }

      const bookingId = decodeURIComponent(url.pathname.slice('/bookings/'.length));
      if (!bookingId) {
        return jsonResponse({ ok: false, error: 'Missing booking id' }, 400, env);
      }

      let body: unknown;
      try {
        body = await request.json();
      } catch {
        return jsonResponse({ ok: false, error: 'Invalid JSON body' }, 400, env);
      }

      const status = (body as { status?: unknown })?.status;
      if (
        status !== 'pending' &&
        status !== 'confirmed' &&
        status !== 'checked_in' &&
        status !== 'completed' &&
        status !== 'cancelled'
      ) {
        return jsonResponse({ ok: false, error: 'Invalid booking status' }, 400, env);
      }

      await env.DB.prepare('UPDATE bookings SET status = ? WHERE id = ?')
        .bind(status, bookingId)
        .run();

      return jsonResponse({ ok: true, id: bookingId, status }, 200, env);
    }

    if (request.method === 'POST' && url.pathname === '/telemetry/consent') {
      let body: unknown;
      try {
        body = await request.json();
      } catch {
        return jsonResponse({ ok: false, error: 'Invalid JSON body' }, 400, env);
      }

      const raw = (body ?? {}) as Record<string, unknown>;
      const id = typeof raw.id === 'string' && raw.id ? raw.id : crypto.randomUUID();
      const choice =
        raw.consentChoice === 'all' ||
        raw.consentChoice === 'essential' ||
        raw.consentChoice === 'custom'
          ? raw.consentChoice
          : 'essential';
      const createdAt =
        typeof raw.createdAt === 'string' && raw.createdAt
          ? raw.createdAt
          : new Date().toISOString();

      await env.DB.prepare(
        `INSERT INTO visitor_consent_events (
          id, consent_choice, analytics_enabled, personalization_enabled,
          preferred_property, device_type, viewport_width, connection_type,
          reduced_motion, timezone, landing_path, created_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
      )
        .bind(
          id,
          choice,
          raw.analyticsEnabled ? 1 : 0,
          raw.personalizationEnabled ? 1 : 0,
          typeof raw.preferredProperty === 'string' ? raw.preferredProperty : null,
          typeof raw.deviceType === 'string' ? raw.deviceType : null,
          typeof raw.viewportWidth === 'number' ? raw.viewportWidth : null,
          typeof raw.connectionType === 'string' ? raw.connectionType : null,
          raw.reducedMotion ? 1 : 0,
          typeof raw.timezone === 'string' ? raw.timezone : null,
          typeof raw.landingPath === 'string' ? raw.landingPath : null,
          createdAt
        )
        .run();

      return jsonResponse({ ok: true, id }, 201, env);
    }

    if (request.method === 'GET' && url.pathname === '/db-info') {
      if (!env.ADMIN_API_TOKEN) {
        return jsonResponse({ ok: false, error: 'Admin listing is not enabled' }, 403, env);
      }
      const auth = request.headers.get('authorization');
      if (auth !== `Bearer ${env.ADMIN_API_TOKEN}`) {
        return jsonResponse({ ok: false, error: 'Unauthorized' }, 401, env);
      }

      const schema = await env.DB.prepare(
        "SELECT name, type FROM sqlite_master WHERE type IN ('table', 'index') AND name NOT LIKE 'sqlite_%' AND name NOT LIKE '_cf_%' ORDER BY type, name"
      ).all<{ name: string; type: string }>();

      const tables = schema.results.filter((r) => r.type === 'table').map((r) => r.name);
      const indexes = schema.results.filter((r) => r.type === 'index').map((r) => r.name);

      return jsonResponse(
        {
          ok: true,
          info: {
            connected: true,
            mode: 'worker',
            databaseName: 'sambodhi-bookings',
            databaseId: '563aff8a-8241-4319-baa3-4a23069a8ed4',
            tables,
            indexes,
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
            error: null,
          },
        },
        200,
        env
      );
    }

    return jsonResponse({ ok: false, error: 'Not found' }, 404, env);
  },
};

export default worker;
