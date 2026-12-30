import { NextResponse } from 'next/server';
import { requireAdminApiSession } from '@/lib/auth/admin';

export async function GET() {
  const auth = await requireAdminApiSession();
  if (!auth.ok) return auth.response;

  const { supabase } = auth;

  const [
    projectsTotal,
    projectsPublished,
    credentialsTotal,
    blogsTotal,
    blogsPublished,
    commentsTotal,
    messagesNew,
    recentMessages,
    recentComments,
  ] = await Promise.all([
    supabase.from('projects').select('id', { count: 'exact', head: true }),
    supabase
      .from('projects')
      .select('id', { count: 'exact', head: true })
      .eq('published', true),
    supabase.from('credentials').select('id', { count: 'exact', head: true }),
    supabase.from('blog_posts').select('id', { count: 'exact', head: true }),
    supabase
      .from('blog_posts')
      .select('id', { count: 'exact', head: true })
      .eq('status', 'published'),
    supabase.from('blog_comments').select('id', { count: 'exact', head: true }),
    supabase
      .from('contact_submissions')
      .select('id', { count: 'exact', head: true })
      .eq('status', 'new'),
    supabase
      .from('contact_submissions')
      .select('id, name, subject, status, created_at')
      .order('created_at', { ascending: false })
      .limit(5),
    supabase
      .from('blog_comments')
      .select('id, author_name, body, created_at, blog_posts(title, slug)')
      .order('created_at', { ascending: false })
      .limit(5),
  ]);

  return NextResponse.json({
    counts: {
      projectsTotal: projectsTotal.count ?? 0,
      projectsPublished: projectsPublished.count ?? 0,
      credentialsTotal: credentialsTotal.count ?? 0,
      blogsTotal: blogsTotal.count ?? 0,
      blogsPublished: blogsPublished.count ?? 0,
      commentsTotal: commentsTotal.count ?? 0,
      messagesNew: messagesNew.count ?? 0,
    },
    recentMessages: recentMessages.data ?? [],
    recentComments: recentComments.data ?? [],
  });
}
