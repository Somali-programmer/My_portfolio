import { BLOG_ARTICLES } from '@/data/portfolio';
import type { BlogArticle } from '@/types/portfolio';

function sortByDisplayOrder<T extends { sortOrder?: number }>(items: T[]): T[] {
  return [...items].sort(
    (a, b) => (a.sortOrder ?? Number.MAX_SAFE_INTEGER) - (b.sortOrder ?? Number.MAX_SAFE_INTEGER),
  );
}

/**
 * Fetches published blog articles ordered for public display.
 * Currently backed by local seed data; designed as an async boundary
 * so a database/API implementation can replace it without UI changes.
 */
export async function getPublishedBlogs(): Promise<BlogArticle[]> {
  const published = BLOG_ARTICLES.filter((article) => article.status !== 'Draft Outline');
  return sortByDisplayOrder(published);
}

export async function getBlogBySlug(slug: string): Promise<BlogArticle | null> {
  const articles = await getPublishedBlogs();
  return articles.find((article) => article.slug === slug) ?? null;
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
      return Number(b.category === currentArticle.category) - Number(a.category === currentArticle.category);
    })
    .slice(0, limit);
}

export async function getAllBlogSlugs(): Promise<string[]> {
  const articles = await getPublishedBlogs();
  return articles.map((article) => article.slug);
}
