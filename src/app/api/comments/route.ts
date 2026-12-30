import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createSupabaseAdminClient } from '@/lib/supabase/admin';
import { isSupabaseConfigured } from '@/lib/supabase/config';
import { createSupabasePublicClient } from '@/lib/supabase/public';
import { commentSubmissionSchema } from '@/lib/validation/portfolio';
import {
  checkRateLimit,
  getClientIp,
  isSameOriginRequest,
  parseJsonBody,
  verifyTurnstileIfConfigured,
} from '@/lib/security/submissions';

const postIdSchema = z.string().uuid();

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawPostId = searchParams.get('postId') ?? '';
  const parsedPostId = postIdSchema.safeParse(rawPostId);

  if (!parsedPostId.success) {
    return NextResponse.json(
      { error: 'Invalid article identifier.' },
      { status: 400 },
    );
  }

  const supabase = createSupabasePublicClient();
  if (!supabase) {
    return NextResponse.json({ comments: [], configured: false });
  }

  const { data, error } = await supabase
    .from('blog_comments')
    .select('id, post_id, author_name, body, created_at')
    .eq('post_id', parsedPostId.data)
    .order('created_at', { ascending: false })
    .limit(100);

  if (error) {
    console.error('[api/comments GET] Failed to load comments:', error.code);
    return NextResponse.json(
      { error: 'Unable to load comments right now.' },
      { status: 500 },
    );
  }

  const comments = data.map((row) => ({
    id: row.id,
    articleId: row.post_id,
    name: row.author_name,
    message: row.body,
    createdAt: row.created_at,
  }));

  return NextResponse.json({ comments, configured: true });
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 });
  }

  const clientIp = getClientIp(request);
  const limit = checkRateLimit(`comments:${clientIp}`, 5, 60_000);
  if (!limit.allowed) {
    return NextResponse.json(
      { error: 'Too many comments submitted. Please wait a moment and try again.' },
      {
        status: 429,
        headers: { 'Retry-After': String(limit.retryAfterSeconds) },
      },
    );
  }

  const body = await parseJsonBody(request, 16_384);
  if (!body) {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  // Honeypot trap for automated spam bots.
  if (typeof body.website === 'string' && body.website.trim().length > 0) {
    return NextResponse.json({ comment: null, filtered: true }, { status: 201 });
  }

  const parsed = commentSubmissionSchema.safeParse({
    postId: body.postId,
    name: body.name,
    email: body.email,
    message: body.message,
  });

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === 'string' && !fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        error: parsed.error.issues[0]?.message ?? 'Please check your comment details.',
        fieldErrors,
      },
      { status: 400 },
    );
  }

  const turnstileOk = await verifyTurnstileIfConfigured(body.turnstileToken, clientIp);
  if (!turnstileOk) {
    return NextResponse.json(
      { error: 'Spam verification failed. Please try again.' },
      { status: 400 },
    );
  }

  if (!isSupabaseConfigured() || !process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()) {
    return NextResponse.json(
      {
        error: 'Comment submission backend is not configured yet.',
        code: 'SERVICE_UNAVAILABLE',
      },
      { status: 503 },
    );
  }

  try {
    const supabaseAdmin = createSupabaseAdminClient();

    // Verify target article exists and is currently published.
    const { data: post, error: postError } = await supabaseAdmin
      .from('blog_posts')
      .select('id')
      .eq('id', parsed.data.postId)
      .eq('status', 'published')
      .lte('published_at', new Date().toISOString())
      .maybeSingle();

    if (postError) {
      console.error('[api/comments POST] Post lookup error:', postError.code);
      return NextResponse.json(
        { error: 'Unable to verify article right now.' },
        { status: 500 },
      );
    }

    if (!post) {
      return NextResponse.json(
        { error: 'Article not found or not published.' },
        { status: 404 },
      );
    }

    const { data: insertedComment, error: commentError } = await supabaseAdmin
      .from('blog_comments')
      .insert({
        post_id: parsed.data.postId,
        author_name: parsed.data.name,
        body: parsed.data.message,
      })
      .select('id, post_id, author_name, body, created_at')
      .single();

    if (commentError || !insertedComment) {
      console.error('[api/comments POST] Comment insert error:', commentError?.code);
      return NextResponse.json(
        { error: 'Unable to post your comment right now.' },
        { status: 500 },
      );
    }

    const { error: privateError } = await supabaseAdmin
      .schema('private')
      .from('blog_commenter_private')
      .insert({
        comment_id: insertedComment.id,
        email: parsed.data.email,
      });

    if (privateError) {
      console.error('[api/comments POST] Private email insert error:', privateError.code);
      // Roll back the public row so comment + private email stay consistent.
      await supabaseAdmin.from('blog_comments').delete().eq('id', insertedComment.id);
      return NextResponse.json(
        { error: 'Unable to save your comment right now.' },
        { status: 500 },
      );
    }

    return NextResponse.json(
      {
        comment: {
          id: insertedComment.id,
          articleId: insertedComment.post_id,
          name: insertedComment.author_name,
          message: insertedComment.body,
          createdAt: insertedComment.created_at,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error('[api/comments POST] Unexpected error:', error instanceof Error ? error.name : 'unknown');
    return NextResponse.json(
      { error: 'Unable to post your comment right now.' },
      { status: 500 },
    );
  }
}
