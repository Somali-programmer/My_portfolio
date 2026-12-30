import { NextResponse } from 'next/server';
import { isPortfolioOwnerUser } from '@/lib/auth/admin';
import {
  checkRateLimit,
  getClientIp,
  isSameOriginRequest,
  parseJsonBody,
} from '@/lib/security/submissions';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { createSupabaseServerClient } from '@/lib/supabase/server';
import { adminLoginSchema } from '@/lib/validation/admin';

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  }

  const clientIp = getClientIp(request);
  const limit = checkRateLimit(`admin-login:${clientIp}`, 8, 15 * 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many sign-in attempts. Please wait before trying again.' },
      { status: 429, headers: { 'Retry-After': String(limit.retryAfterSeconds) } },
    );
  }

  if (!isSupabaseConfigured() || !process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()) {
    return NextResponse.json(
      {
        error: 'Supabase Auth and server credentials are not configured yet.',
        code: 'SERVICE_UNAVAILABLE',
      },
      { status: 503 },
    );
  }

  const body = await parseJsonBody(request, 8_192);
  if (!body) {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const parsed = adminLoginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid credentials.' },
      { status: 400 },
    );
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return NextResponse.json(
      { error: 'Authentication service is unavailable.', code: 'SERVICE_UNAVAILABLE' },
      { status: 503 },
    );
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: parsed.data.email,
    password: parsed.data.password,
  });

  if (error || !data.user) {
    return NextResponse.json(
      { error: 'Invalid email or password.' },
      { status: 401 },
    );
  }

  const isOwner = await isPortfolioOwnerUser(data.user.id);
  if (!isOwner) {
    await supabase.auth.signOut();
    return NextResponse.json(
      { error: 'This account is not enrolled as a portfolio owner.' },
      { status: 403 },
    );
  }

  return NextResponse.json({
    success: true,
    user: { id: data.user.id, email: data.user.email },
  });
}
