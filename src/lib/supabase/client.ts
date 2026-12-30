import { createBrowserClient } from '@supabase/ssr';
import type { SupabaseClient } from '@supabase/supabase-js';
import { getSupabasePublicConfig } from './config';
import type { Database } from './database.types';

/**
 * Browser Supabase client for future client-side auth interactions.
 * Never receives service-role credentials.
 */
export function createSupabaseBrowserClient(): SupabaseClient<Database> | null {
  const config = getSupabasePublicConfig();
  if (!config) return null;

  return createBrowserClient<Database>(config.url, config.anonKey);
}
