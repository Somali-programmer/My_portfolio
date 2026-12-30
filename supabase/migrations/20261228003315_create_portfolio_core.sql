-- P3.2.1 — Portfolio core tables
-- Projects and credentials only.
-- No seed data or file uploads in this migration.

CREATE TABLE public.projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    subtitle TEXT,
    summary TEXT NOT NULL,
    description TEXT NOT NULL,
    role TEXT NOT NULL,
    category TEXT NOT NULL,

    status_label TEXT NOT NULL
        CHECK (status_label IN ('concept', 'in_progress', 'completed')),

    cover_storage_key TEXT,
    cover_alt TEXT,
    cover_width INTEGER CHECK (cover_width > 0),
    cover_height INTEGER CHECK (cover_height > 0),

    technologies TEXT[] NOT NULL DEFAULT '{}',
    highlights TEXT[] NOT NULL DEFAULT '{}',

    repository_url TEXT,
    live_url TEXT,

    featured BOOLEAN NOT NULL DEFAULT FALSE,
    published BOOLEAN NOT NULL DEFAULT FALSE,
    sort_order INTEGER NOT NULL DEFAULT 0,

    published_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX projects_published_order_idx
    ON public.projects (sort_order, created_at DESC)
    WHERE published = TRUE;


CREATE TABLE public.credentials (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT NOT NULL UNIQUE,

    credential_type TEXT NOT NULL
        CHECK (
            credential_type IN (
                'Experience Letter',
                'Recommendation Letter',
                'Certificate of Appreciation'
            )
        ),

    issuer_context TEXT NOT NULL
        CHECK (issuer_context IN ('academic', 'company', 'other')),

    title TEXT NOT NULL,
    issuer TEXT NOT NULL,
    signatory TEXT,
    reference_code TEXT,

    department TEXT,
    role TEXT,

    issued_at DATE NOT NULL,
    period_label TEXT,
    period_start DATE,
    period_end DATE,

    summary TEXT NOT NULL,
    highlights TEXT[] NOT NULL DEFAULT '{}',

    preview_storage_key TEXT,
    preview_alt TEXT,
    preview_width INTEGER CHECK (preview_width > 0),
    preview_height INTEGER CHECK (preview_height > 0),

    document_storage_key TEXT,

    orientation TEXT NOT NULL
        CHECK (orientation IN ('portrait', 'landscape')),

    published BOOLEAN NOT NULL DEFAULT FALSE,
    sort_order INTEGER NOT NULL DEFAULT 0,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT credentials_context_fields_check CHECK (
        (issuer_context = 'academic'
            AND department IS NOT NULL
            AND role IS NULL)
        OR
        (issuer_context = 'company'
            AND role IS NOT NULL
            AND department IS NULL)
        OR
        (issuer_context = 'other')
    ),

    CONSTRAINT credentials_period_check CHECK (
        period_start IS NULL
        OR period_end IS NULL
        OR period_end >= period_start
    )
);

CREATE INDEX credentials_published_order_idx
    ON public.credentials (sort_order, issued_at DESC)
    WHERE published = TRUE;
