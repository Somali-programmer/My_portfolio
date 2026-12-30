import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { requireAdminApiSession } from '@/lib/auth/admin';
import { isSameOriginRequest } from '@/lib/security/submissions';
import { createSupabaseAdminClient } from '@/lib/supabase/admin';
import { adminIdSchema } from '@/lib/validation/admin';

export async function GET() {
  const auth = await requireAdminApiSession();
  if (!auth.ok) return auth.response;

  const { data: comments, error } = await auth.supabase
    .from('blog_comments')
    .select('id, post_id, author_name, body, created_at, blog_posts(title, slug)')
    .order('created_at', { ascending: false })
    .limit(200);

  if (error) {
    console.error('[api/admin/comments] GET failed:', error.code);
    return NextResponse.json({ error: 'Failed to load comments.' }, { status: 500 });
  }

  const commentIds = (comments ?? []).map((item) => item.id);
  const emailByCommentId = new Map<string, string>();

  if (commentIds.length > 0) {
    try {
      const admin = createSupabaseAdminClient();
      const { data: privateRows } = await admin
        .schema('private')
        .from('blog_commenter_private')
        .select('comment_id, email')
        .in('comment_id', commentIds);

      for (const row of privateRows ?? []) {
        emailByCommentId.set(row.comment_id, row.email);
      }
    } catch {
      console.error('[api/admin/comments] Unable to attach private commenter emails.');
    }
  }

  const enriched = (comments ?? []).map((comment) => ({
    ...comment,
    email: emailByCommentId.get(comment.id) ?? null,
  }));

  return NextResponse.json({ comments: enriched });
}

export async function DELETE(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: 'Cross-origin request denied.' }, { status: 403 });
  }

  const auth = await requireAdminApiSession();
  if (!auth.ok) return auth.response;

  const idParam = new URL(request.url).searchParams.get('id');
  const parsedId = adminIdSchema.safeParse(idParam);
  if (!parsedId.success) {
    return NextResponse.json({ error: 'Valid comment ID is required.' }, { status: 400 });
  }

  const { data: existing, error: fetchError } = await auth.supabase
    .from('blog_comments')
    .select('id, blog_posts(slug)')
    .eq('id', parsedId.data)
    .maybeSingle();

  if (fetchError) {
    console.error('[api/admin/comments] DELETE lookup failed:', fetchError.code);
    return NextResponse.json({ error: 'Failed to look up comment.' }, { status: 500 });
  }

  if (!existing) {
    return NextResponse.json({ error: 'Comment not found.' }, { status: 404 });
  }

  const { error } = await auth.supabase
    .from('blog_comments')
    .delete()
    .eq('id', parsedId.data);

  if (error) {
    console.error('[api/admin/comments] DELETE failed:', error.code);
    return NextResponse.json({ error: 'Failed to delete comment.' }, { status: 500 });
  }

  const postRelation = Array.isArray(existing.blog_posts)
    ? existing.blog_posts[0]
    : existing.blog_posts;
  if (postRelation?.slug) {
    revalidatePath(`/blog/${postRelation.slug}`);
  }

  return NextResponse.json({ deletedId: parsedId.data });
}
