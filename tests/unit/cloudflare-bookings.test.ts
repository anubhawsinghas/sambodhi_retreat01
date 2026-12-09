import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { POST } from '@/app/api/bookings/route';
import { bookingSchema } from '@/lib/validation';

const VALID_PAYLOAD = {
  property: 'bodhgaya' as const,
  stayType: 'rooms' as const,
  selectedName: 'Green Cave Cottages',
  checkIn: '2026-12-20',
  checkOut: '2026-12-22',
  guests: '2',
  guestName: 'Aarav Sharma',
  guestEmail: 'aarav@example.com',
  guestPhone: '+91 9876543210',
  notes: 'Late evening check-in',
};

describe('bookingSchema', () => {
  it('accepts a valid booking payload', () => {
    const result = bookingSchema.safeParse(VALID_PAYLOAD);
    expect(result.success).toBe(true);
  });

  it('rejects check-out dates that are not after check-in', () => {
    const result = bookingSchema.safeParse({
      ...VALID_PAYLOAD,
      checkIn: '2026-12-22',
      checkOut: '2026-12-20',
    });
    expect(result.success).toBe(false);
  });
});

describe('POST /api/bookings', () => {
  const originalEnv = { ...process.env };

  beforeEach(() => {
    delete process.env.CLOUDFLARE_BOOKING_WORKER_URL;
    delete process.env.CLOUDFLARE_BOOKING_SECRET;
    delete process.env.CLOUDFLARE_ACCOUNT_ID;
    delete process.env.CLOUDFLARE_D1_DATABASE_ID;
    delete process.env.CLOUDFLARE_API_TOKEN;
  });

  afterEach(() => {
    process.env = { ...originalEnv };
    vi.restoreAllMocks();
  });

  it('returns 400 for invalid booking payload', async () => {
    const req = new Request('http://localhost/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...VALID_PAYLOAD, guestEmail: 'not-an-email' }),
    });

    const res = await POST(req);
    expect(res.status).toBe(400);
    const data = (await res.json()) as { ok: boolean };
    expect(data.ok).toBe(false);
  });

  it('returns 503 when Cloudflare storage is not configured', async () => {
    const req = new Request('http://localhost/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(VALID_PAYLOAD),
    });

    const res = await POST(req);
    expect(res.status).toBe(503);
    const data = (await res.json()) as { ok: boolean; code: string };
    expect(data.ok).toBe(false);
    expect(data.code).toBe('BOOKING_STORAGE_NOT_CONFIGURED');
  });

  it('forwards booking to Cloudflare Worker when configured', async () => {
    process.env.CLOUDFLARE_BOOKING_WORKER_URL = 'https://booking.example.workers.dev';
    process.env.CLOUDFLARE_BOOKING_SECRET = 'top-secret';

    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({
          ok: true,
          booking: {
            id: 'uuid-123',
            referenceCode: 'SR-BG-123456',
            property: 'bodhgaya',
            stayType: 'rooms',
            selectedName: 'Green Cave Cottages',
            status: 'pending',
            createdAt: '2026-12-10T00:00:00.000Z',
          },
        }),
        { status: 201, headers: { 'Content-Type': 'application/json' } }
      )
    );

    const req = new Request('http://localhost/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(VALID_PAYLOAD),
    });

    const res = await POST(req);
    expect(res.status).toBe(201);
    const data = (await res.json()) as {
      ok: boolean;
      booking: { referenceCode: string };
    };
    expect(data.ok).toBe(true);
    expect(data.booking.referenceCode).toBe('SR-BG-123456');

    expect(fetchMock).toHaveBeenCalledWith(
      'https://booking.example.workers.dev/bookings',
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({
          'X-Booking-Secret': 'top-secret',
        }),
      })
    );
  });

  it('writes directly to Cloudflare D1 REST API when D1 credentials are configured', async () => {
    process.env.CLOUDFLARE_ACCOUNT_ID = 'acct-1';
    process.env.CLOUDFLARE_D1_DATABASE_ID = 'db-1';
    process.env.CLOUDFLARE_API_TOKEN = 'cf-token';

    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ success: true, result: [] }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      })
    );

    const req = new Request('http://localhost/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...VALID_PAYLOAD, property: 'dhanbad' }),
    });

    const res = await POST(req);
    expect(res.status).toBe(201);
    const data = (await res.json()) as {
      ok: boolean;
      booking: { referenceCode: string; property: string };
    };
    expect(data.ok).toBe(true);
    expect(data.booking.property).toBe('dhanbad');
    expect(data.booking.referenceCode).toMatch(/^SR-DH-/);

    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.cloudflare.com/client/v4/accounts/acct-1/d1/database/db-1/query',
      expect.objectContaining({
        method: 'POST',
        headers: expect.objectContaining({
          Authorization: 'Bearer cf-token',
        }),
      })
    );
  });

  it('returns 502 when Cloudflare D1 API fails', async () => {
    process.env.CLOUDFLARE_ACCOUNT_ID = 'acct-1';
    process.env.CLOUDFLARE_D1_DATABASE_ID = 'db-1';
    process.env.CLOUDFLARE_API_TOKEN = 'cf-token';

    vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(
        JSON.stringify({ success: false, errors: [{ message: 'D1 error' }] }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      )
    );

    const req = new Request('http://localhost/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(VALID_PAYLOAD),
    });

    const res = await POST(req);
    expect(res.status).toBe(502);
  });
});
