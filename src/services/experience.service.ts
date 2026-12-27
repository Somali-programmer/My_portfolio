import { CREDENTIALS } from '@/data/portfolio';
import type { CredentialItem } from '@/types/portfolio';

function sortByDisplayOrder<T extends { sortOrder?: number }>(items: T[]): T[] {
  return [...items].sort(
    (a, b) => (a.sortOrder ?? Number.MAX_SAFE_INTEGER) - (b.sortOrder ?? Number.MAX_SAFE_INTEGER),
  );
}

/**
 * Fetches published experience letters, recommendations, and certificates.
 * Designed as an async boundary ready for database and Admin Portal integration.
 */
export async function getPublishedCredentials(): Promise<CredentialItem[]> {
  const published = CREDENTIALS.filter((item) => item.published !== false);
  return sortByDisplayOrder(published);
}
