import { PROJECTS } from '@/data/portfolio';
import { createSupabasePublicClient } from '@/lib/supabase/public';
import { mapProjectRow } from '@/lib/supabase/mappers';
import type { ProjectItem } from '@/types/portfolio';
import { sortByDisplayOrder } from './shared';

function getSeedProjects(): ProjectItem[] {
  const published = PROJECTS.filter((project) => project.published !== false);
  return sortByDisplayOrder(published);
}

/**
 * Fetches published portfolio projects ordered for public display.
 * Uses Supabase when configured and falls back to local seed data only when
 * unconfigured or if the database schema is not yet available.
 */
export async function getPublishedProjects(): Promise<ProjectItem[]> {
  const supabase = createSupabasePublicClient();
  if (!supabase) {
    return getSeedProjects();
  }

  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('published', true)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  if (error) {
    console.error('[projects.service] Failed to load projects from Supabase:', error.message);
    return getSeedProjects();
  }

  return data.map(mapProjectRow);
}

export async function getProjectBySlug(slug: string): Promise<ProjectItem | null> {
  const supabase = createSupabasePublicClient();
  if (!supabase) {
    return getSeedProjects().find((project) => project.slug === slug) ?? null;
  }

  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('published', true)
    .eq('slug', slug)
    .maybeSingle();

  if (error) {
    console.error('[projects.service] Failed to load project by slug from Supabase:', error.message);
    return getSeedProjects().find((project) => project.slug === slug) ?? null;
  }

  return data ? mapProjectRow(data) : null;
}
