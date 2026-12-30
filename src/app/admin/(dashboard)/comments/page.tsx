import { redirect } from 'next/navigation';
import {
  CommentsManager,
  type AdminCommentItem,
} from '@/components/admin/CommentsManager';
import { getAdminSessionStatus } from '@/lib/auth/admin';
import { createSupabaseAdminClient } from '@/lib/supabase/admin';

export const dynamic = 'force-dynamic';

export default async function AdminCommentsPage() {
  const session = await getAdminSessionStatus();
  if (session.status !== 'authorized') {
    redirect('/admin/login');
  }

  const { data: comments } = await session.supabase
    .from('blog_comments')
    .select('id, post_id, author_name, body, created_at, blog_posts(title, slug)')
    .order('created_at', { ascending: false })
    .limit(200);

  const ids = (comments ?? []).map((item) => item.id);
  const emailMap = new Map<string, string>();

  if (ids.length > 0) {
    try {
      const admin = createSupabaseAdminClient();
      const { data: privateRows } = await admin
        .schema('private')
        .from('blog_commenter_private')
        .select('comment_id, email')
        .in('comment_id', ids);

      for (const row of privateRows ?? []) {
        emailMap.set(row.comment_id, row.email);
      }
    } catch {
      // Leave email blank if private lookup fails; never break moderation view.
    }
  }

  const enriched: AdminCommentItem[] = (comments ?? []).map((comment) => ({
    ...comment,
    email: emailMap.get(comment.id) ?? null,
  }));

  return <CommentsManager initialComments={enriched} />;
}
