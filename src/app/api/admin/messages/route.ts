import { NextResponse } from 'next/server';
import { z } from 'zod';
import { requireAdminApiSession } from '@/lib/auth/admin';
import { isSameOriginRequest, parseJsonBody } from '@/lib/security/submissions';
import { adminIdSchema, adminMessageStatusSchema } from '@/lib/validation/admin';

const statusFilterSchema = z.enum(['new', 'read', 'replied', 'archived']);

export async function GET(request: Request) {
  const auth = await requireAdminApiSession();
  if (!auth.ok) return auth.response;

  const statusParam = new URL(request.url).searchParams.get('status');

  let query = auth.supabase
    .from('contact_submissions')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(200);

  if (statusParam && statusParam !== 'all') {
    const parsedStatus = statusFilterSchema.safeParse(statusParam);
    if (!parsedStatus.success) {
      return NextResponse.json({ error: 'Invalid status filter.' }, { status: 400 });
    }
    query = query.eq('status', parsedStatus.data);
  }

  const { data, error } = await query;

  if (error) {
    console.error('[api/admin/messages] GET failed:', error.code);
    return NextResponse.json({ error: 'Failed to load messages.' }, { status: 500 });
  }

  return NextResponse.json({ messages: data ?? [] });
}

export async function PATCH(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: 'Cross-origin request denied.' }, { status: 403 });
  }

  const auth = await requireAdminApiSession();
  if (!auth.ok) return auth.response;

  const body = await parseJsonBody(request, 8_192);
  if (!body) {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const parsed = adminMessageStatusSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid message status update.' }, { status: 400 });
  }

  const { data, error } = await auth.supabase
    .from('contact_submissions')
    .update({
      status: parsed.data.status,
      updated_at: new Date().toISOString(),
    })
    .eq('id', parsed.data.id)
    .select('*')
    .maybeSingle();

  if (error) {
    console.error('[api/admin/messages] PATCH failed:', error.code);
    return NextResponse.json({ error: 'Failed to update message status.' }, { status: 500 });
  }

  if (!data) {
    return NextResponse.json({ error: 'Message not found.' }, { status: 404 });
  }

  return NextResponse.json({ message: data });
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
    return NextResponse.json({ error: 'Valid message ID is required.' }, { status: 400 });
  }

  const { data, error } = await auth.supabase
    .from('contact_submissions')
    .delete()
    .eq('id', parsedId.data)
    .select('id')
    .maybeSingle();

  if (error) {
    console.error('[api/admin/messages] DELETE failed:', error.code);
    return NextResponse.json({ error: 'Failed to delete message.' }, { status: 500 });
  }

  if (!data) {
    return NextResponse.json({ error: 'Message not found.' }, { status: 404 });
  }

  return NextResponse.json({ deletedId: data.id });
}
