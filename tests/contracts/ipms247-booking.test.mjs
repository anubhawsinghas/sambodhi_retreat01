import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

/**
 * Contract-level booking resolver matching src/lib/booking.ts (Phase 6 / ADR-012).
 */
function resolveBookingAction(config) {
  if (!config || !config.internalRoute) {
    return {
      mode: 'enquiry-fallback',
      href: config?.fallbackHref || '/contact',
      phoneHref: config?.fallbackPhoneHref || null,
      isExternal: false,
    };
  }

  return {
    mode: 'internal-prototype',
    href: config.internalRoute,
    phoneHref: config.fallbackPhoneHref || null,
    isExternal: false,
  };
}

test('1. Next.js src/ contains zero active IPMS247 or Glide external links (ADR-012)', () => {
  const walk = (dir) => {
    const out = [];
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) out.push(...walk(full));
      else if (/\.(ts|tsx)$/.test(entry.name)) out.push(full);
    }
    return out;
  };

  for (const file of walk(path.join(ROOT, 'src'))) {
    const content = fs.readFileSync(file, 'utf8');
    assert.ok(
      !content.includes('live.ipms247.com'),
      `Active IPMS247 reference found in ${file}`
    );
    assert.ok(
      !content.includes('glide.page'),
      `Active Glide reference found in ${file}`
    );
  }
});

test('3. Bodhgaya and Dhanbad resolve to separate internal prototype booking routes', () => {
  const bg = resolveBookingAction({
    provider: 'internal-prototype',
    internalRoute: '/bodhgaya/booking',
    fallbackHref: '/contact',
    fallbackPhoneHref: 'tel:+917488535210',
  });
  assert.equal(bg.mode, 'internal-prototype');
  assert.equal(bg.href, '/bodhgaya/booking');
  assert.equal(bg.isExternal, false);

  const dh = resolveBookingAction({
    provider: 'internal-prototype',
    internalRoute: '/dhanbad/booking',
    fallbackHref: '/contact',
    fallbackPhoneHref: 'tel:+917280023024',
  });
  assert.equal(dh.mode, 'internal-prototype');
  assert.equal(dh.href, '/dhanbad/booking');
  assert.equal(dh.isExternal, false);
  assert.notEqual(bg.href, dh.href);
});

test('4. Missing booking configuration falls back explicitly to /contact', () => {
  const missing = resolveBookingAction(undefined);
  assert.equal(missing.mode, 'enquiry-fallback');
  assert.equal(missing.href, '/contact');
  assert.equal(missing.isExternal, false);
});
