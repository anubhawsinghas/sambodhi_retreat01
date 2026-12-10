import { cookies } from 'next/headers';
import type { AdminRole } from '@/lib/admin-users';

export const ADMIN_SESSION_COOKIE = 'sambodhi_admin_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24; // 24 hours

function getConfiguredCredentials(): {
  username: string;
  password: string;
  usingDefaults: boolean;
} {
  const envUser = process.env.ADMIN_USERNAME?.trim();
  const envPass = process.env.ADMIN_PASSWORD?.trim();
  return {
    username: envUser || 'admin',
    password: envPass || 'sambodhi@2026',
    usingDefaults: !envUser || !envPass,
  };
}

function getSessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET?.trim() ||
    process.env.CLOUDFLARE_ADMIN_API_TOKEN?.trim() ||
    'sambodhi-retreat-local-admin-secret-change-in-prod'
  );
}

export function getAdminAuthConfigStatus(): {
  customCredentialsConfigured: boolean;
  sessionSecretConfigured: boolean;
} {
  const { usingDefaults } = getConfiguredCredentials();
  return {
    customCredentialsConfigured: !usingDefaults,
    sessionSecretConfigured: Boolean(process.env.ADMIN_SESSION_SECRET?.trim()),
  };
}

function constantTimeEqual(a: string, b: string): boolean {
  const encoder = new TextEncoder();
  const bufA = encoder.encode(a);
  const bufB = encoder.encode(b);
  const maxLen = Math.max(bufA.length, bufB.length);
  let diff = bufA.length ^ bufB.length;
  for (let i = 0; i < maxLen; i++) {
    diff |= (bufA[i] ?? 0) ^ (bufB[i] ?? 0);
  }
  return diff === 0;
}

export function verifyAdminCredentials(username: string, password: string): boolean {
  const configured = getConfiguredCredentials();
  const userMatch = constantTimeEqual(username.trim(), configured.username);
  const passMatch = constantTimeEqual(password, configured.password);
  return userMatch && passMatch;
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i] ?? 0);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(input: string): Uint8Array | null {
  try {
    const padded = input.replace(/-/g, '+').replace(/_/g, '/');
    const padLen = (4 - (padded.length % 4)) % 4;
    const base64 = padded + '='.repeat(padLen);
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch {
    return null;
  }
}

async function signValue(payload: string, secret: string): Promise<string> {
  const encoder = new TextEncoder();
  const key = await crypto.subtle.importKey(
    'raw',
    encoder.encode(secret),
    { name: 'HMAC', hash: 'SHA-256' },
    false,
    ['sign']
  );
  const signature = await crypto.subtle.sign('HMAC', key, encoder.encode(payload));
  return toBase64Url(new Uint8Array(signature));
}

export async function createAdminSessionToken(
  username: string,
  role: AdminRole = 'super_admin'
): Promise<string> {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payloadJson = JSON.stringify({ u: username, r: role, exp });
  const payloadB64 = toBase64Url(new TextEncoder().encode(payloadJson));
  const signature = await signValue(payloadB64, getSessionSecret());
  return `${payloadB64}.${signature}`;
}

function normalizeRole(role: unknown): AdminRole {
  if (
    role === 'super_admin' ||
    role === 'manager' ||
    role === 'front_desk' ||
    role === 'editor'
  ) {
    return role;
  }
  return 'super_admin';
}

export async function verifyAdminSessionToken(
  token: string | undefined
): Promise<{ username: string; role: AdminRole } | null> {
  if (!token) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [payloadB64, providedSig] = parts;
  if (!payloadB64 || !providedSig) return null;

  const expectedSig = await signValue(payloadB64, getSessionSecret());
  if (!constantTimeEqual(providedSig, expectedSig)) return null;

  const decodedBytes = fromBase64Url(payloadB64);
  if (!decodedBytes) return null;

  try {
    const parsed = JSON.parse(new TextDecoder().decode(decodedBytes)) as {
      u?: unknown;
      r?: unknown;
      exp?: unknown;
    };
    if (typeof parsed.u !== 'string' || typeof parsed.exp !== 'number') {
      return null;
    }
    if (parsed.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return { username: parsed.u, role: normalizeRole(parsed.r) };
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<{
  username: string;
  role: AdminRole;
} | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_SESSION_COOKIE)?.value;
  return verifyAdminSessionToken(token);
}
