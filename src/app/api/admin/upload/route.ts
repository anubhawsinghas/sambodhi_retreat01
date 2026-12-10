import { NextResponse } from 'next/server';
import { getAdminSession } from '@/lib/admin-auth';

const ALLOWED_TYPES = new Set([
  'image/webp',
  'image/png',
  'image/jpeg',
  'image/jpg',
  'image/avif',
]);

const MAX_BYTES = 4 * 1024 * 1024; // 4 MB

const ALLOWED_FOLDERS = new Set([
  'properties',
  'rooms',
  'dining',
  'menu',
  'blog',
]);

function sanitizeFilename(name: string): string {
  const cleaned = name
    .toLowerCase()
    .replace(/[^a-z0-9.\-_]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
  return cleaned || 'image.webp';
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Invalid multipart form data.' },
      { status: 400 }
    );
  }

  const file = formData.get('file');
  const folderRaw = String(formData.get('folder') || 'properties');
  const folder = ALLOWED_FOLDERS.has(folderRaw) ? folderRaw : 'properties';

  if (!(file instanceof File)) {
    return NextResponse.json(
      { ok: false, error: 'Please select an image file to upload.' },
      { status: 400 }
    );
  }

  if (!ALLOWED_TYPES.has(file.type)) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Unsupported image format. Please upload WebP, PNG, JPEG, or AVIF.',
      },
      { status: 400 }
    );
  }

  if (file.size > MAX_BYTES) {
    return NextResponse.json(
      { ok: false, error: 'Image must be 4 MB or smaller.' },
      { status: 400 }
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const safeName = `${Date.now()}-${sanitizeFilename(file.name)}`;

  // Try writing to public/images/uploads/<folder> in Node.js environments
  try {
    const fs = await import('node:fs/promises');
    const path = await import('node:path');
    const uploadDir = path.join(process.cwd(), 'public', 'images', 'uploads', folder);
    await fs.mkdir(uploadDir, { recursive: true });
    await fs.writeFile(path.join(uploadDir, safeName), buffer);
    return NextResponse.json({
      ok: true,
      url: `/images/uploads/${folder}/${safeName}`,
      storage: 'local-public',
    });
  } catch {
    // Read-only / edge runtime fallback: return compact data URL
    const base64 = buffer.toString('base64');
    return NextResponse.json({
      ok: true,
      url: `data:${file.type};base64,${base64}`,
      storage: 'inline-data',
    });
  }
}
