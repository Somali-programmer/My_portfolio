import 'server-only';
import { NextResponse } from 'next/server';
import type { SupabaseClient } from '@supabase/supabase-js';
import { createSupabaseAdminClient } from '@/lib/supabase/admin';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import type { Database } from '@/lib/supabase/database.types';
import { createSupabaseServerClient } from '@/lib/supabase/server';

export type AdminSessionResult =
  | { status: 'unconfigured' }
  | { status: 'unauthenticated' }
  | { status: 'forbidden'; email: string }
  | {
      status: 'authorized';
      userId: string;
      email: string;
      supabase: SupabaseClient<Database>;
    };

export async function isPortfolioOwnerUser(userId: string): Promise<boolean> {
  if (!isSupabaseConfigured() || !process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()) {
    return false;
  }

  try {
    const admin = createSupabaseAdminClient();
    const { data, error } = await admin
      .schema('private')
      .from('portfolio_owners')
      .select('user_id')
      .eq('user_id', userId)
      .maybeSingle();

    if (error) {
      console.error('[auth/admin] Failed to verify owner allowlist:', error.code);
      return false;
    }

    return Boolean(data?.user_id);
  } catch {
    return false;
  }
}

export async function getAdminSessionStatus(): Promise<AdminSessionResult> {
  if (!isSupabaseConfigured() || !process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()) {
    return { status: 'unconfigured' };
  }

  const supabase = await createSupabaseServerClient();
  if (!supabase) {
    return { status: 'unconfigured' };
  }

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return { status: 'unauthenticated' };
  }

  const isOwner = await isPortfolioOwnerUser(user.id);
  if (!isOwner) {
    return { status: 'forbidden', email: user.email ?? 'Unknown user' };
  }

  return {
    status: 'authorized',
    userId: user.id,
    email: user.email ?? '',
    supabase,
  };
}

export async function requireAdminApiSession(): Promise<
  | {
      ok: true;
      userId: string;
      email: string;
      supabase: SupabaseClient<Database>;
    }
  | { ok: false; response: NextResponse }
> {
  const session = await getAdminSessionStatus();

  if (session.status === 'unconfigured') {
    return {
      ok: false,
      response: NextResponse.json(
        { error: 'Admin authentication is not configured yet.', code: 'SERVICE_UNAVAILABLE' },
        { status: 503 },
      ),
    };
  }

  if (session.status === 'unauthenticated') {
    return {
      ok: false,
      response: NextResponse.json({ error: 'Authentication required.' }, { status: 401 }),
    };
  }

  if (session.status === 'forbidden') {
    return {
      ok: false,
      response: NextResponse.json(
        { error: 'Your account is not authorized to manage this portfolio.' },
        { status: 403 },
      ),
    };
  }

  return {
    ok: true,
    userId: session.userId,
    email: session.email,
    supabase: session.supabase,
  };
}
