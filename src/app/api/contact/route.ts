import { NextResponse } from 'next/server';
import { createSupabaseAdminClient } from '@/lib/supabase/admin';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { contactSubmissionSchema } from '@/lib/validation/portfolio';
import {
  checkRateLimit,
  getClientIp,
  isSameOriginRequest,
  parseJsonBody,
  verifyTurnstileIfConfigured,
} from '@/lib/security/submissions';

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  }

  const clientIp = getClientIp(request);
  const limit = checkRateLimit(`contact:${clientIp}`, 3, 10 * 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many messages sent. Please try again in a few minutes.' },
      {
        status: 429,
        headers: { 'Retry-After': String(limit.retryAfterSeconds) },
      },
    );
  }

  const body = await parseJsonBody(request, 16_384);
  if (!body) {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  // Honeypot trap for automated spam bots.
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return NextResponse.json({ success: true }, { status: 201 });
  }

  const parsed = contactSubmissionSchema.safeParse({
    name: body.name,
    email: body.email,
    subject: typeof body.subject === 'string' ? body.subject : '',
    message: body.message,
  });

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === 'string' && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? 'Please check your message details.',
        fieldErrors,
      },
      { status: 400 },
    );
  }

  const turnstileOk = await verifyTurnstileIfConfigured(body.turnstileToken, clientIp);
  if (!turnstileOk) {
    return NextResponse.json(
      { error: 'Spam verification failed. Please try again.' },
      { status: 400 },
    );
  }

  if (!isSupabaseConfigured() || !process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()) {
    return NextResponse.json(
      {
        error: 'Contact submission backend is not configured yet.',
        code: 'SERVICE_UNAVAILABLE',
      },
      { status: 503 },
    );
  }

  try {
    const supabaseAdmin = createSupabaseAdminClient();
    const { data, error } = await supabaseAdmin
      .from('contact_submissions')
      .insert({
        name: parsed.data.name,
        email: parsed.data.email,
        subject: parsed.data.subject,
        message: parsed.data.message,
        status: 'new',
      })
      .select('id')
      .single();

    if (error || !data) {
      console.error('[api/contact POST] Contact insert error:', error?.code);
      return NextResponse.json(
        { error: 'Unable to send your message right now.' },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true, id: data.id }, { status: 201 });
  } catch (error) {
    console.error('[api/contact POST] Unexpected error:', error instanceof Error ? error.name : 'unknown');
    return NextResponse.json(
      { error: 'Unable to send your message right now.' },
      { status: 500 },
    );
  }
}
