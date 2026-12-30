import 'server-only';
import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import { getSupabasePublicConfig } from './config';
import type { Database } from './database.types';

/**
 * Stateless public Supabase client for Server Components and static generation.
 * Never reads cookies so public routes remain cacheable and safe for anonymous reads.
 */
export function createSupabasePublicClient(): SupabaseClient<Database> | null {
  const config = getSupabasePublicConfig();
  if (!config) return null;

  return createClient<Database>(config.url, config.anonKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}
