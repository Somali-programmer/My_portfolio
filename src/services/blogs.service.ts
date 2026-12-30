import { BLOG_ARTICLES } from '@/data/portfolio';
import { createSupabasePublicClient } from '@/lib/supabase/public';
import { mapBlogRow, type BlogPostWithRelations } from '@/lib/supabase/mappers';
import type { BlogArticle } from '@/types/portfolio';
import { sortByDisplayOrder } from './shared';

const BLOG_SELECT_QUERY = `
  *,
  blog_categories ( name, slug, content_style ),
  blog_content_blocks ( position, block_type, payload )
`;

function getSeedBlogs(): BlogArticle[] {
  const published = BLOG_ARTICLES.filter((article) => article.status !== 'Draft Outline');
  return sortByDisplayOrder(published);
}

/**
 * Fetches published blog articles ordered for public display.
 * Uses Supabase when configured and falls back to local seed data only when
 * unconfigured or if the database schema is not yet available.
 */
export async function getPublishedBlogs(): Promise<BlogArticle[]> {
  const supabase = createSupabasePublicClient();
  if (!supabase) {
    return getSeedBlogs();
  }

  const { data, error } = await supabase
    .from('blog_posts')
    .select(BLOG_SELECT_QUERY)
    .eq('status', 'published')
    .lte('published_at', new Date().toISOString())
    .order('published_at', { ascending: false })
    .order('sort_order', { ascending: true });

  if (error) {
    console.error('[blogs.service] Failed to load blog posts from Supabase:', error.message);
    return getSeedBlogs();
  }

  return (data as unknown as BlogPostWithRelations[]).map(mapBlogRow);
}

export async function getBlogBySlug(slug: string): Promise<BlogArticle | null> {
  const supabase = createSupabasePublicClient();
  if (!supabase) {
    return getSeedBlogs().find((article) => article.slug === slug) ?? null;
  }

  const { data, error } = await supabase
    .from('blog_posts')
    .select(BLOG_SELECT_QUERY)
    .eq('status', 'published')
    .lte('published_at', new Date().toISOString())
    .eq('slug', slug)
    .maybeSingle();

  if (error) {
    console.error('[blogs.service] Failed to load blog post by slug from Supabase:', error.message);
    return getSeedBlogs().find((article) => article.slug === slug) ?? null;
  }

  return data ? mapBlogRow(data as unknown as BlogPostWithRelations) : null;
}

export async function getRelatedBlogs(
  excludeId: string,
  limit = 4,
): Promise<BlogArticle[]> {
  const articles = await getPublishedBlogs();
  const currentArticle = articles.find((article) => article.id === excludeId);
  return articles
    .filter((article) => article.id !== excludeId)
    .sort((a, b) => {
      if (!currentArticle) return 0;
      return (
        Number(b.category === currentArticle.category) -
        Number(a.category === currentArticle.category)
      );
    })
    .slice(0, limit);
}

export async function getAllBlogSlugs(): Promise<string[]> {
  const supabase = createSupabasePublicClient();
  if (!supabase) {
    return getSeedBlogs().map((article) => article.slug);
  }

  const { data, error } = await supabase
    .from('blog_posts')
    .select('slug')
    .eq('status', 'published')
    .lte('published_at', new Date().toISOString())
    .order('published_at', { ascending: false });

  if (error) {
    console.error('[blogs.service] Failed to load blog slugs from Supabase:', error.message);
    return getSeedBlogs().map((article) => article.slug);
  }

  return data.map((row) => row.slug);
}
