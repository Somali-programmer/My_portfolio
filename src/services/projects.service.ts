import { PROJECTS } from '@/data/portfolio';
import type { ProjectItem } from '@/types/portfolio';

function sortByDisplayOrder<T extends { sortOrder?: number }>(items: T[]): T[] {
  return [...items].sort(
    (a, b) => (a.sortOrder ?? Number.MAX_SAFE_INTEGER) - (b.sortOrder ?? Number.MAX_SAFE_INTEGER),
  );
}

/**
 * Fetches published portfolio projects ordered for public display.
 * Designed as a clean repository boundary ready for database integration.
 */
export async function getPublishedProjects(): Promise<ProjectItem[]> {
  const published = PROJECTS.filter((project) => project.published !== false);
  return sortByDisplayOrder(published);
}

export async function getProjectBySlug(slug: string): Promise<ProjectItem | null> {
  const projects = await getPublishedProjects();
  return projects.find((project) => project.slug === slug) ?? null;
}
