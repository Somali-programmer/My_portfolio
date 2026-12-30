-- P3.2.1 — Row Level Security and permissions
-- Local migration file only.
-- Do not execute against hosted Supabase in this phase.

-- Enable RLS on all application tables.
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.credentials ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.blog_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_content_blocks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_tags ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_post_tags ENABLE ROW LEVEL SECURITY;

ALTER TABLE public.blog_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE private.blog_commenter_private ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;


-- Remove inherited/default client privileges before granting the minimum required.
REVOKE ALL ON TABLE
    public.projects,
    public.credentials,
    public.blog_categories,
    public.blog_posts,
    public.blog_content_blocks,
    public.blog_tags,
    public.blog_post_tags,
    public.blog_comments,
    private.blog_commenter_private,
    public.contact_submissions
FROM PUBLIC, anon, authenticated;

-- Anonymous and authenticated readers can select public content only.
GRANT SELECT ON
    public.projects,
    public.credentials,
    public.blog_categories,
    public.blog_posts,
    public.blog_content_blocks,
    public.blog_tags,
    public.blog_post_tags,
    public.blog_comments
TO anon, authenticated;

-- RLS restricts authenticated writes to the portfolio owner.
-- Trusted Next.js server handlers use the server-only service_role key
-- for validated comment/contact writes and private commenter email storage.
-- These grants do not expose the service_role key to browser clients.
GRANT USAGE ON SCHEMA private TO service_role;

GRANT SELECT, INSERT, UPDATE, DELETE ON
    private.blog_commenter_private
TO service_role;

GRANT SELECT, INSERT ON
    public.blog_comments,
    public.contact_submissions
TO service_role;


GRANT SELECT, INSERT, UPDATE, DELETE ON
    public.projects,
    public.credentials,
    public.blog_categories,
    public.blog_posts,
    public.blog_content_blocks,
    public.blog_tags,
    public.blog_post_tags,
    public.blog_comments,
    private.blog_commenter_private,
    public.contact_submissions
TO authenticated;


-- Portfolio Owner policies.
CREATE POLICY projects_owner_all
ON public.projects
FOR ALL TO authenticated
USING ((SELECT private.is_portfolio_owner()))
WITH CHECK ((SELECT private.is_portfolio_owner()));

CREATE POLICY credentials_owner_all
ON public.credentials
FOR ALL TO authenticated
USING ((SELECT private.is_portfolio_owner()))
WITH CHECK ((SELECT private.is_portfolio_owner()));

CREATE POLICY blog_categories_owner_all
ON public.blog_categories
FOR ALL TO authenticated
USING ((SELECT private.is_portfolio_owner()))
WITH CHECK ((SELECT private.is_portfolio_owner()));

CREATE POLICY blog_posts_owner_all
ON public.blog_posts
FOR ALL TO authenticated
USING ((SELECT private.is_portfolio_owner()))
WITH CHECK ((SELECT private.is_portfolio_owner()));

CREATE POLICY blog_content_blocks_owner_all
ON public.blog_content_blocks
FOR ALL TO authenticated
USING ((SELECT private.is_portfolio_owner()))
WITH CHECK ((SELECT private.is_portfolio_owner()));

CREATE POLICY blog_tags_owner_all
ON public.blog_tags
FOR ALL TO authenticated
USING ((SELECT private.is_portfolio_owner()))
WITH CHECK ((SELECT private.is_portfolio_owner()));

CREATE POLICY blog_post_tags_owner_all
ON public.blog_post_tags
FOR ALL TO authenticated
USING ((SELECT private.is_portfolio_owner()))
WITH CHECK ((SELECT private.is_portfolio_owner()));

CREATE POLICY blog_comments_owner_all
ON public.blog_comments
FOR ALL TO authenticated
USING ((SELECT private.is_portfolio_owner()))
WITH CHECK ((SELECT private.is_portfolio_owner()));

CREATE POLICY blog_commenter_private_owner_all
ON private.blog_commenter_private
FOR ALL TO authenticated
USING ((SELECT private.is_portfolio_owner()))
WITH CHECK ((SELECT private.is_portfolio_owner()));

CREATE POLICY contact_submissions_owner_all
ON public.contact_submissions
FOR ALL TO authenticated
USING ((SELECT private.is_portfolio_owner()))
WITH CHECK ((SELECT private.is_portfolio_owner()));


-- Public projects and credentials.
CREATE POLICY projects_public_read
ON public.projects
FOR SELECT TO anon, authenticated
USING (published = TRUE);

CREATE POLICY credentials_public_read
ON public.credentials
FOR SELECT TO anon, authenticated
USING (published = TRUE);


-- Public blog categories.
CREATE POLICY blog_categories_public_read
ON public.blog_categories
FOR SELECT TO anon, authenticated
USING (
    EXISTS (
        SELECT 1
        FROM public.blog_posts p
        WHERE p.category_id = blog_categories.id
          AND p.status = 'published'
          AND p.published_at <= NOW()
    )
);


-- Public published blog posts.
CREATE POLICY blog_posts_public_read
ON public.blog_posts
FOR SELECT TO anon, authenticated
USING (
    status = 'published'
    AND published_at <= NOW()
);


-- Public content blocks belonging to published posts.
CREATE POLICY blog_content_blocks_public_read
ON public.blog_content_blocks
FOR SELECT TO anon, authenticated
USING (
    EXISTS (
        SELECT 1
        FROM public.blog_posts p
        WHERE p.id = blog_content_blocks.post_id
          AND p.status = 'published'
          AND p.published_at <= NOW()
    )
);


-- Public tags associated with published posts.
CREATE POLICY blog_tags_public_read
ON public.blog_tags
FOR SELECT TO anon, authenticated
USING (
    EXISTS (
        SELECT 1
        FROM public.blog_post_tags pt
        JOIN public.blog_posts p ON p.id = pt.post_id
        WHERE pt.tag_id = blog_tags.id
          AND p.status = 'published'
          AND p.published_at <= NOW()
    )
);


-- Public tag relationships for published posts.
CREATE POLICY blog_post_tags_public_read
ON public.blog_post_tags
FOR SELECT TO anon, authenticated
USING (
    EXISTS (
        SELECT 1
        FROM public.blog_posts p
        WHERE p.id = blog_post_tags.post_id
          AND p.status = 'published'
          AND p.published_at <= NOW()
    )
);


-- Public comments only when their associated post is published.
CREATE POLICY blog_comments_public_read
ON public.blog_comments
FOR SELECT TO anon, authenticated
USING (
    EXISTS (
        SELECT 1
        FROM public.blog_posts p
        WHERE p.id = blog_comments.post_id
          AND p.status = 'published'
          AND p.published_at <= NOW()
    )
);

-- No public policies for:
-- blog_commenter_private
-- contact_submissions
--
-- Comment insertion must use a validated server-side Route Handler.
-- Direct anonymous comment INSERT is intentionally not granted.
