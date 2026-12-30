import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { requireAdminApiSession } from '@/lib/auth/admin';
import { isSameOriginRequest, parseJsonBody } from '@/lib/security/submissions';
import { adminCredentialSchema, adminIdSchema } from '@/lib/validation/admin';

function formatZodError(issues: Array<{ path: PropertyKey[]; message: string }>) {
  return issues[0]?.message ?? 'Invalid credential data.';
}

function normalizeContextFields<
  T extends { issuer_context: 'academic' | 'company' | 'other'; department: string | null; role: string | null },
>(payload: T): T {
  if (payload.issuer_context === 'academic') {
    return { ...payload, role: null };
  }
  if (payload.issuer_context === 'company') {
    return { ...payload, department: null };
  }
  return payload;
}

export async function GET() {
  const auth = await requireAdminApiSession();
  if (!auth.ok) return auth.response;

  const { data, error } = await auth.supabase
    .from('credentials')
    .select('*')
    .order('sort_order', { ascending: true })
    .order('issued_at', { ascending: false });

  if (error) {
    console.error('[api/admin/credentials] GET failed:', error.code);
    return NextResponse.json({ error: 'Failed to load credentials.' }, { status: 500 });
  }

  return NextResponse.json({ credentials: data ?? [] });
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

  const parsed = adminCredentialSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: formatZodError(parsed.error.issues) }, { status: 400 });
  }

  const { id: _ignoredId, ...rawPayload } = parsed.data;
  void _ignoredId;
  const payload = normalizeContextFields(rawPayload);

  const { data, error } = await auth.supabase
    .from('credentials')
    .insert(payload)
    .select('*')
    .single();

  if (error) {
    if (error.code === '23505') {
      return NextResponse.json(
        { error: 'A credential with this slug already exists.' },
        { status: 409 },
      );
    }
    console.error('[api/admin/credentials] POST failed:', error.code);
    return NextResponse.json({ error: 'Failed to create credential.' }, { status: 500 });
  }

  revalidatePath('/');
  return NextResponse.json({ credential: data }, { status: 201 });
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

  const parsed = adminCredentialSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: formatZodError(parsed.error.issues) }, { status: 400 });
  }

  if (!parsed.data.id) {
    return NextResponse.json({ error: 'Credential ID is required for updates.' }, { status: 400 });
  }

  const { id, ...rawPayload } = parsed.data;
  const payload = normalizeContextFields(rawPayload);

  const { data, error } = await auth.supabase
    .from('credentials')
    .update({
      ...payload,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select('*')
    .maybeSingle();

  if (error) {
    if (error.code === '23505') {
      return NextResponse.json(
        { error: 'Another credential already uses this slug.' },
        { status: 409 },
      );
    }
    console.error('[api/admin/credentials] PATCH failed:', error.code);
    return NextResponse.json({ error: 'Failed to update credential.' }, { status: 500 });
  }

  if (!data) {
    return NextResponse.json({ error: 'Credential not found.' }, { status: 404 });
  }

  revalidatePath('/');
  return NextResponse.json({ credential: data });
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
    return NextResponse.json({ error: 'Valid credential ID is required.' }, { status: 400 });
  }

  const { data, error } = await auth.supabase
    .from('credentials')
    .delete()
    .eq('id', parsedId.data)
    .select('id')
    .maybeSingle();

  if (error) {
    console.error('[api/admin/credentials] DELETE failed:', error.code);
    return NextResponse.json({ error: 'Failed to delete credential.' }, { status: 500 });
  }

  if (!data) {
    return NextResponse.json({ error: 'Credential not found.' }, { status: 404 });
  }

  revalidatePath('/');
  return NextResponse.json({ deletedId: data.id });
}
