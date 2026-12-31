import { NextResponse } from 'next/server';
import { checkRateLimit, getClientIp, isSameOriginRequest, parseJsonBody } from '@/lib/security/submissions';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  }

  const ip = getClientIp(request);
  const limit = checkRateLimit(`admin-password-reset:${ip}`, 5, 15 * 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many reset requests. Please wait before trying again.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } },
    );
  }

  const body = await parseJsonBody(request, 4_096);
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: 'Enter a valid email address.' }, { status: 400 });
  }

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ error: 'Password recovery is temporarily unavailable.' }, { status: 503 });
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json({ error: 'Password recovery is temporarily unavailable.' }, { status: 503 });
  }

  const redirectTo = new URL('/admin/reset-password', request.url).toString();
  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo });
  if (error) {
    console.error('[admin/password-reset] Supabase request failed:', error.message);
  }

  // Avoid revealing whether an account exists.
  return NextResponse.json({
    success: true,
    message: 'If an account matches that email address, a password reset link has been sent.',
  });
}
