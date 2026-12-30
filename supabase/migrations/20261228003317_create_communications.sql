-- P3.2.1 — Communications schema
-- Local SQL migration only.
-- No hosted Supabase execution.

-- Public comment content
CREATE TABLE public.blog_comments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    post_id UUID NOT NULL
        REFERENCES public.blog_posts(id)
        ON DELETE CASCADE,

    author_name TEXT NOT NULL
        CHECK (length(btrim(author_name)) > 0),

    body TEXT NOT NULL
        CHECK (length(btrim(body)) > 0),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX blog_comments_post_created_idx
    ON public.blog_comments (post_id, created_at DESC);


-- Private commenter information
CREATE TABLE private.blog_commenter_private (
    comment_id UUID PRIMARY KEY
        REFERENCES public.blog_comments(id)
        ON DELETE CASCADE,

    email TEXT NOT NULL
        CHECK (length(btrim(email)) > 0),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);


-- Private contact form submissions
CREATE TABLE public.contact_submissions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),

    name TEXT NOT NULL
        CHECK (length(btrim(name)) > 0),

    email TEXT NOT NULL
        CHECK (length(btrim(email)) > 0),

    subject TEXT NOT NULL
        CHECK (length(btrim(subject)) > 0),

    message TEXT NOT NULL
        CHECK (length(btrim(message)) > 0),

    status TEXT NOT NULL DEFAULT 'new'
        CHECK (status IN ('new', 'read', 'replied', 'archived')),

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX contact_submissions_status_created_idx
    ON public.contact_submissions (status, created_at DESC);
