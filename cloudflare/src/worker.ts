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
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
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

    return jsonResponse({ ok: false, error: 'Not found' }, 404, env);
  },
};

export default worker;
