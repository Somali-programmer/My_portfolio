import { PROJECTS } from '@/data/portfolio';
import type { ProjectItem } from '@/types/portfolio';
import { sortByDisplayOrder } from './shared';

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
