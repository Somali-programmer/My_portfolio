import { EXPERIENCE } from '@/data/portfolio';
import type { ExperienceItem } from '@/types/portfolio';

function sortByDisplayOrder<T extends { sortOrder?: number }>(items: T[]): T[] {
  return [...items].sort(
    (a, b) => (a.sortOrder ?? Number.MAX_SAFE_INTEGER) - (b.sortOrder ?? Number.MAX_SAFE_INTEGER),
  );
}

/**
 * Fetches published experience and recommendation items ordered for display.
 * Designed as a clean repository boundary ready for database integration.
 */
export async function getPublishedExperience(): Promise<ExperienceItem[]> {
  const published = EXPERIENCE.filter((item) => item.published !== false);
  return sortByDisplayOrder(published);
}
