import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { requireAdminApiSession } from '@/lib/auth/admin';
import { isSameOriginRequest, parseJsonBody } from '@/lib/security/submissions';
import type { Json } from '@/lib/supabase/database.types';
import { adminBlogSchema, adminIdSchema } from '@/lib/validation/admin';

function formatZodError(issues: Array<{ path: PropertyKey[]; message: string }>) {
  return issues[0]?.message ?? 'Invalid blog post data.';
}

export async function GET() {
  const auth = await requireAdminApiSession();
  if (!auth.ok) return auth.response;

  const [postsResult, categoriesResult] = await Promise.all([
    auth.supabase
      .from('blog_posts')
      .select(
        '*, blog_categories(id, name, slug, content_style), blog_content_blocks(id, position, block_type, payload)',
      )
      .order('sort_order', { ascending: true })
      .order('created_at', { ascending: false }),
    auth.supabase
      .from('blog_categories')
      .select('id, name, slug, content_style, description, sort_order')
      .order('sort_order', { ascending: true }),
  ]);

  if (postsResult.error || categoriesResult.error) {
    console.error(
      '[api/admin/blogs] GET failed:',
      postsResult.error?.code ?? categoriesResult.error?.code,
    );
    return NextResponse.json({ error: 'Failed to load blog posts.' }, { status: 500 });
  }

  const posts = (postsResult.data ?? []).map((post) => {
    const rawBlocks = Array.isArray(post.blog_content_blocks) ? post.blog_content_blocks : [];
    const sortedBlocks = [...rawBlocks].sort((a, b) => a.position - b.position);
    return {
      ...post,
      blog_content_blocks: sortedBlocks,
    };
  });

  return NextResponse.json({
    posts,
    categories: categoriesResult.data ?? [],
  });
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: 'Cross-origin request denied.' }, { status: 403 });
  }

  const auth = await requireAdminApiSession();
  if (!auth.ok) return auth.response;

  const body = await parseJsonBody(request, 262_144);
  if (!body) {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const parsed = adminBlogSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: formatZodError(parsed.error.issues) }, { status: 400 });
  }

  const { id: _ignoredId, blocks, ...payload } = parsed.data;
  void _ignoredId;

  const publishedAt =
    payload.status === 'published'
      ? payload.published_at ?? new Date().toISOString()
      : payload.published_at;

  const { data: post, error: insertError } = await auth.supabase
    .from('blog_posts')
    .insert({
      ...payload,
      published_at: publishedAt,
    })
    .select('*')
    .single();

  if (insertError) {
    if (insertError.code === '23505') {
      return NextResponse.json(
        { error: 'An article with this slug already exists.' },
        { status: 409 },
      );
    }
    if (insertError.code === '23503') {
      return NextResponse.json({ error: 'Selected category was not found.' }, { status: 400 });
    }
    console.error('[api/admin/blogs] POST failed:', insertError.code);
    return NextResponse.json({ error: 'Failed to create article.' }, { status: 500 });
  }

  if (blocks.length > 0) {
    const blockRows = blocks.map((block, index) => ({
      post_id: post.id,
      position: index,
      block_type: block.block_type,
      payload: block.payload as Json,
    }));

    const { error: blocksError } = await auth.supabase
      .from('blog_content_blocks')
      .insert(blockRows);

    if (blocksError) {
      await auth.supabase.from('blog_posts').delete().eq('id', post.id);
      console.error('[api/admin/blogs] POST blocks failed:', blocksError.code);
      return NextResponse.json({ error: 'Failed to save article content blocks.' }, { status: 500 });
    }
  }

  revalidatePath('/');
  revalidatePath('/blog');
  revalidatePath(`/blog/${post.slug}`);

  return NextResponse.json({ post }, { status: 201 });
}

export async function PATCH(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: 'Cross-origin request denied.' }, { status: 403 });
  }

  const auth = await requireAdminApiSession();
  if (!auth.ok) return auth.response;

  const body = await parseJsonBody(request, 262_144);
  if (!body) {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const parsed = adminBlogSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: formatZodError(parsed.error.issues) }, { status: 400 });
  }

  if (!parsed.data.id) {
    return NextResponse.json({ error: 'Article ID is required for updates.' }, { status: 400 });
  }

  const { id, blocks, ...payload } = parsed.data;

  const { data: existing, error: fetchError } = await auth.supabase
    .from('blog_posts')
    .select('id, slug, published_at')
    .eq('id', id)
    .maybeSingle();

  if (fetchError || !existing) {
    return NextResponse.json({ error: 'Article not found.' }, { status: 404 });
  }

  const { data: previousBlocks } = await auth.supabase
    .from('blog_content_blocks')
    .select('position, block_type, payload')
    .eq('post_id', id)
    .order('position', { ascending: true });

  const publishedAt =
    payload.status === 'published'
      ? payload.published_at ?? existing.published_at ?? new Date().toISOString()
      : payload.published_at;

  const { data: post, error: updateError } = await auth.supabase
    .from('blog_posts')
    .update({
      ...payload,
      published_at: publishedAt,
      updated_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select('*')
    .single();

  if (updateError) {
    if (updateError.code === '23505') {
      return NextResponse.json(
        { error: 'Another article already uses this slug.' },
        { status: 409 },
      );
    }
    if (updateError.code === '23503') {
      return NextResponse.json({ error: 'Selected category was not found.' }, { status: 400 });
    }
    console.error('[api/admin/blogs] PATCH failed:', updateError.code);
    return NextResponse.json({ error: 'Failed to update article.' }, { status: 500 });
  }

  const { error: deleteBlocksError } = await auth.supabase
    .from('blog_content_blocks')
    .delete()
    .eq('post_id', id);

  if (deleteBlocksError) {
    console.error('[api/admin/blogs] PATCH clear blocks failed:', deleteBlocksError.code);
    return NextResponse.json({ error: 'Article updated, but failed to sync content blocks.' }, { status: 500 });
  }

  if (blocks.length > 0) {
    const blockRows = blocks.map((block, index) => ({
      post_id: id,
      position: index,
      block_type: block.block_type,
      payload: block.payload as Json,
    }));

    const { error: insertBlocksError } = await auth.supabase
      .from('blog_content_blocks')
      .insert(blockRows);

    if (insertBlocksError) {
      if (previousBlocks && previousBlocks.length > 0) {
        await auth.supabase.from('blog_content_blocks').insert(
          previousBlocks.map((block) => ({
            post_id: id,
            position: block.position,
            block_type: block.block_type,
            payload: block.payload,
          })),
        );
      }
      console.error('[api/admin/blogs] PATCH insert blocks failed:', insertBlocksError.code);
      return NextResponse.json({ error: 'Failed to update content blocks.' }, { status: 500 });
    }
  }

  revalidatePath('/');
  revalidatePath('/blog');
  revalidatePath(`/blog/${existing.slug}`);
  if (post.slug !== existing.slug) {
    revalidatePath(`/blog/${post.slug}`);
  }

  return NextResponse.json({ post });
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
    return NextResponse.json({ error: 'Valid article ID is required.' }, { status: 400 });
  }

  const { data, error } = await auth.supabase
    .from('blog_posts')
    .delete()
    .eq('id', parsedId.data)
    .select('id, slug')
    .maybeSingle();

  if (error) {
    console.error('[api/admin/blogs] DELETE failed:', error.code);
    return NextResponse.json({ error: 'Failed to delete article.' }, { status: 500 });
  }

  if (!data) {
    return NextResponse.json({ error: 'Article not found.' }, { status: 404 });
  }

  revalidatePath('/');
  revalidatePath('/blog');
  revalidatePath(`/blog/${data.slug}`);

  return NextResponse.json({ deletedId: data.id });
}
