export const PUBLIC_STORAGE_BUCKET = 'portfolio-public';

export interface SupabasePublicConfig {
  url: string;
  anonKey: string;
}

export function getSupabasePublicConfig(): SupabasePublicConfig | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!url || !anonKey) {
    return null;
  }

  return { url, anonKey };
}

export function isSupabaseConfigured(): boolean {
  return getSupabasePublicConfig() !== null;
}

/**
 * Resolves a Supabase Storage object key into its public URL while preserving
 * already-qualified HTTPS URLs and local `/images/...` paths.
 */
export function resolvePublicAssetUrl(
  storageKeyOrUrl: string | null | undefined,
  fallback = '',
): string {
  const value = storageKeyOrUrl?.trim();
  if (!value) return fallback;

  if (
    value.startsWith('/') ||
    value.startsWith('https://') ||
    value.startsWith('http://')
  ) {
    return value;
  }

  const config = getSupabasePublicConfig();
  if (!config) return fallback;

  const baseUrl = config.url.replace(/\/+$/, '');
  const normalizedKey = value.replace(/^\/+/, '');
  return `${baseUrl}/storage/v1/object/public/${PUBLIC_STORAGE_BUCKET}/${normalizedKey}`;
}
