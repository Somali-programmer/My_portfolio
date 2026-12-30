import { redirect } from 'next/navigation';
import {
  BlogsManager,
  type AdminBlogRow,
} from '@/components/admin/BlogsManager';
import { getAdminSessionStatus } from '@/lib/auth/admin';

export const dynamic = 'force-dynamic';

export default async function AdminBlogsPage() {
  const session = await getAdminSessionStatus();
  if (session.status !== 'authorized') {
    redirect('/admin/login');
  }

  const [postsResult, categoriesResult] = await Promise.all([
    session.supabase
      .from('blog_posts')
      .select(
        '*, blog_categories(id, name, slug, content_style), blog_content_blocks(id, position, block_type, payload)',
      )
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false }),
    session.supabase
      .from('blog_categories')
      .select('id, name, slug, content_style')
      .order('sort_order', { ascending: true }),
  ]);

  const posts: AdminBlogRow[] = (postsResult.data ?? []).map((post) => ({
    ...post,
    blog_content_blocks: Array.isArray(post.blog_content_blocks)
      ? [...post.blog_content_blocks].sort((a, b) => a.position - b.position)
      : [],
  }));

  return (
    <BlogsManager
      initialPosts={posts}
      categories={categoriesResult.data ?? []}
    />
  );
}
