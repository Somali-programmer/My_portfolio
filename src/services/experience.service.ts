import { CREDENTIALS } from '@/data/portfolio';
import { createSupabasePublicClient } from '@/lib/supabase/public';
import { mapCredentialRow } from '@/lib/supabase/mappers';
import type { CredentialItem } from '@/types/portfolio';
import { sortByDisplayOrder } from './shared';

function getSeedCredentials(): CredentialItem[] {
  const published = CREDENTIALS.filter((item) => item.published !== false);
  return sortByDisplayOrder(published);
}

/**
 * Fetches published experience letters, recommendations, and certificates.
 * Uses Supabase when configured and falls back to local seed data only when
 * unconfigured or if the database schema is not yet available.
 */
export async function getPublishedCredentials(): Promise<CredentialItem[]> {
  const supabase = createSupabasePublicClient();
  if (!supabase) {
    return getSeedCredentials();
  }

  const { data, error } = await supabase
    .from('credentials')
    .select('*')
    .eq('published', true)
    .order('sort_order', { ascending: true })
    .order('issued_at', { ascending: false });

  if (error) {
    console.error('[experience.service] Failed to load credentials from Supabase:', error.message);
    return getSeedCredentials();
  }

  return data.map(mapCredentialRow);
}
