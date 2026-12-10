import { NextResponse } from 'next/server';
import { applyOverridesToContent, loadCmsOverrides } from '@/lib/cms-overrides';

export const dynamic = 'force-dynamic';

export async function GET() {
  const { state } = await loadCmsOverrides();
  const merged = applyOverridesToContent(state);

  return NextResponse.json(
    {
      ok: true,
      updatedAt: state.updatedAt,
      properties: merged.properties,
      menuItems: merged.menuItems,
      blogPosts: merged.blogPosts,
      socialLinks: merged.socialLinks,
    },
    {
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    }
  );
}
