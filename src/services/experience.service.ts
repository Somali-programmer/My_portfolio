import { CREDENTIALS } from '@/data/portfolio';
import type { CredentialItem } from '@/types/portfolio';
import { sortByDisplayOrder } from './shared';

/**
 * Fetches published experience letters, recommendations, and certificates.
 * Designed as an async boundary ready for database and Admin Portal integration.
 */
export async function getPublishedCredentials(): Promise<CredentialItem[]> {
  const published = CREDENTIALS.filter((item) => item.published !== false);
  return sortByDisplayOrder(published);
}
