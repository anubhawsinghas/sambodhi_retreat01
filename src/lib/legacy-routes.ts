const LEGACY_SHELL_ROUTES = new Set([
  '/about',
  '/book',
  '/bodhgaya',
  '/bodhgaya/accommodations',
  '/bodhgaya/banquet-halls',
  '/bodhgaya/event-venue',
  '/bodhgaya/dining',
  '/bodhgaya/dining/menu',
  '/bodhgaya/gallery',
  '/dhanbad',
  '/dhanbad/accommodations',
  '/dhanbad/dining',
  '/dhanbad/dining/menu',
  '/dhanbad/experiences',
  '/dhanbad/gallery',
  '/blog',
  '/contact',
  '/privacy-policy',
  '/terms',
  '/cancellation-and-refunds',
]);

export function isLegacyShellRoute(pathname: string | null | undefined): boolean {
  if (!pathname) return false;
  if (pathname === '/admin' || pathname.startsWith('/admin/')) return true;
  if (LEGACY_SHELL_ROUTES.has(pathname)) return true;
  if (pathname.startsWith('/blog/')) return true;
  if (pathname.startsWith('/bodhgaya/accommodations/')) return true;
  return false;
}
