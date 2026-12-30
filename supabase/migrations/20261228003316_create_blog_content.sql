-- P3.2.1 — Blog content schema
-- No seed data or database execution in this migration.

CREATE TABLE public.blog_categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,

    content_style TEXT NOT NULL
        CHECK (content_style IN ('technical', 'lifestyle')),

    description TEXT,
    sort_order INTEGER NOT NULL DEFAULT 0,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


CREATE TABLE public.blog_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category_id UUID NOT NULL
        REFERENCES public.blog_categories(id)
        ON DELETE RESTRICT,

    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    excerpt TEXT NOT NULL,

    status_label TEXT NOT NULL DEFAULT 'Draft Outline'
        CHECK (
            status_label IN (
                'Draft Outline',
                'Coming Soon',
                'Published'
            )
        ),

    publication_state TEXT NOT NULL DEFAULT 'draft'
        CHECK (
            publication_state IN ('draft', 'published', 'archived')
        ),

    published_at TIMESTAMPTZ,
    read_time_minutes INTEGER
        CHECK (read_time_minutes > 0),

    overview TEXT,
    key_points TEXT[] NOT NULL DEFAULT '{}',
    takeaways TEXT[] NOT NULL DEFAULT '{}',

    cover_storage_key TEXT,
    cover_alt TEXT,

    seo_title TEXT,
    seo_description TEXT,

    featured BOOLEAN NOT NULL DEFAULT FALSE,
    sort_order INTEGER NOT NULL DEFAULT 0,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT blog_posts_publication_date_check CHECK (
        publication_state <> 'published'
        OR published_at IS NOT NULL
    )
);


CREATE INDEX blog_posts_publication_idx
    ON public.blog_posts (published_at DESC)
    WHERE publication_state = 'published';


CREATE INDEX blog_posts_category_publication_idx
    ON public.blog_posts (category_id, published_at DESC)
    WHERE publication_state = 'published';


CREATE TABLE public.blog_content_blocks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    post_id UUID NOT NULL
        REFERENCES public.blog_posts(id)
        ON DELETE CASCADE,

    position INTEGER NOT NULL CHECK (position >= 0),

    block_type TEXT NOT NULL
        CHECK (
            block_type IN ('paragraph', 'heading', 'quote', 'image', 'link', 'list', 'code')
        ),

    payload JSONB NOT NULL
        CHECK (jsonb_typeof(payload) = 'object'),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    UNIQUE (post_id, position)
);


CREATE TABLE public.blog_tags (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    slug TEXT NOT NULL UNIQUE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


CREATE TABLE public.blog_post_tags (
    post_id UUID NOT NULL
        REFERENCES public.blog_posts(id)
        ON DELETE CASCADE,

    tag_id UUID NOT NULL
        REFERENCES public.blog_tags(id)
        ON DELETE CASCADE,

    PRIMARY KEY (post_id, tag_id)
);


CREATE INDEX blog_post_tags_tag_idx
    ON public.blog_post_tags (tag_id);


-- Seed the four approved categories with stable, upsert-safe slugs.
INSERT INTO public.blog_categories (name, slug, content_style, description, sort_order)
VALUES
    ('UI & Design', 'ui-design', 'technical', 'User interface and product design.', 1),
    ('Lifestyle', 'lifestyle', 'lifestyle', 'Personal and lifestyle writing.', 2),
    ('Tech Industry', 'tech-industry', 'technical', 'Technology industry developments and analysis.', 3),
    ('Engineering', 'engineering', 'technical', 'Software engineering and technical practice.', 4)
ON CONFLICT (slug)
DO UPDATE SET
    name = EXCLUDED.name,
    content_style = EXCLUDED.content_style,
    description = EXCLUDED.description,
    sort_order = EXCLUDED.sort_order,
    updated_at = NOW();
