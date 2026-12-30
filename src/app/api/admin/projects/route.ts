import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { requireAdminApiSession } from '@/lib/auth/admin';
import { isSameOriginRequest, parseJsonBody } from '@/lib/security/submissions';
import { adminIdSchema, adminProjectSchema } from '@/lib/validation/admin';

function formatZodError(issues: Array<{ path: PropertyKey[]; message: string }>) {
  return issues[0]?.message ?? 'Invalid project data.';
}

export async function GET() {
  const auth = await requireAdminApiSession();
  if (!auth.ok) return auth.response;

  const { data, error } = await auth.supabase
    .from('projects')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  if (error) {
    console.error('[api/admin/projects] GET failed:', error.code);
    return NextResponse.json({ error: 'Failed to load projects.' }, { status: 500 });
  }

  return NextResponse.json({ projects: data ?? [] });
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: 'Cross-origin request denied.' }, { status: 403 });
  }

  const auth = await requireAdminApiSession();
  if (!auth.ok) return auth.response;

  const body = await parseJsonBody(request, 65_536);
  if (!body) {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const parsed = adminProjectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: formatZodError(parsed.error.issues) }, { status: 400 });
  }

  const { id: _ignoredId, ...payload } = parsed.data;
  void _ignoredId;

  const { data, error } = await auth.supabase
    .from('projects')
    .insert({
      ...payload,
      published_at: payload.published ? new Date().toISOString() : null,
    })
    .select('*')
    .single();

  if (error) {
    if (error.code === '23505') {
      return NextResponse.json(
        { error: 'A project with this slug already exists.' },
        { status: 409 },
      );
    }
    console.error('[api/admin/projects] POST failed:', error.code);
    return NextResponse.json({ error: 'Failed to create project.' }, { status: 500 });
  }

  revalidatePath('/');
  return NextResponse.json({ project: data }, { status: 201 });
}

export async function PATCH(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: 'Cross-origin request denied.' }, { status: 403 });
  }

  const auth = await requireAdminApiSession();
  if (!auth.ok) return auth.response;

  const body = await parseJsonBody(request, 65_536);
  if (!body) {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const parsed = adminProjectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: formatZodError(parsed.error.issues) }, { status: 400 });
  }

  if (!parsed.data.id) {
    return NextResponse.json({ error: 'Project ID is required for updates.' }, { status: 400 });
  }

  const { id, ...payload } = parsed.data;

  const { data: existing, error: fetchError } = await auth.supabase
    .from('projects')
    .select('id, published_at')
    .eq('id', id)
    .maybeSingle();

  if (fetchError || !existing) {
    return NextResponse.json({ error: 'Project not found.' }, { status: 404 });
  }

  const publishedAt = payload.published
    ? existing.published_at ?? new Date().toISOString()
    : null;

  const { data, error } = await auth.supabase
    .from('projects')
    .update({
      ...payload,
      published_at: publishedAt,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select('*')
    .single();

  if (error) {
    if (error.code === '23505') {
      return NextResponse.json(
        { error: 'Another project already uses this slug.' },
        { status: 409 },
      );
    }
    console.error('[api/admin/projects] PATCH failed:', error.code);
    return NextResponse.json({ error: 'Failed to update project.' }, { status: 500 });
  }

  revalidatePath('/');
  return NextResponse.json({ project: data });
}

export async function DELETE(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: 'Cross-origin request denied.' }, { status: 403 });
  }

  const auth = await requireAdminApiSession();
  if (!auth.ok) return auth.response;

  const idParam = new URL(request.url).searchParams.get('id');
  const parsedId = adminIdSchema.safeParse(idParam);
  if (!parsedId.success) {
    return NextResponse.json({ error: 'Valid project ID is required.' }, { status: 400 });
  }

  const { data, error } = await auth.supabase
    .from('projects')
    .delete()
    .eq('id', parsedId.data)
    .select('id')
    .maybeSingle();

  if (error) {
    console.error('[api/admin/projects] DELETE failed:', error.code);
    return NextResponse.json({ error: 'Failed to delete project.' }, { status: 500 });
  }

  if (!data) {
    return NextResponse.json({ error: 'Project not found.' }, { status: 404 });
  }

  revalidatePath('/');
  return NextResponse.json({ deletedId: data.id });
}
