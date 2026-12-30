-- P3.2.1 - Migration 006
-- Public Storage bucket and access policies.
-- Local SQL migration only.
-- Do not execute against hosted Supabase in this phase.

-- Create or configure the public portfolio bucket.
INSERT INTO storage.buckets (
    id,
    name,
    public,
    file_size_limit,
    allowed_mime_types
)
VALUES (
    'portfolio-public',
    'portfolio-public',
    TRUE,
    20971520,
    ARRAY[
        'image/jpeg',
        'image/png',
        'image/webp',
        'application/pdf'
    ]
)
ON CONFLICT (id)
DO UPDATE SET
    public = EXCLUDED.public,
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

-- Public users can read files in this bucket.
CREATE POLICY portfolio_public_read
ON storage.objects
FOR SELECT
TO public
USING (
    bucket_id = 'portfolio-public'
);

-- Only the portfolio owner can upload files.
CREATE POLICY portfolio_owner_upload
ON storage.objects
FOR INSERT
TO authenticated
WITH CHECK (
    bucket_id = 'portfolio-public'
    AND (SELECT private.is_portfolio_owner())
);

-- Only the portfolio owner can update files.
CREATE POLICY portfolio_owner_update
ON storage.objects
FOR UPDATE
TO authenticated
USING (
    bucket_id = 'portfolio-public'
    AND (SELECT private.is_portfolio_owner())
)
WITH CHECK (
    bucket_id = 'portfolio-public'
    AND (SELECT private.is_portfolio_owner())
);

-- Only the portfolio owner can delete files.
CREATE POLICY portfolio_owner_delete
ON storage.objects
FOR DELETE
TO authenticated
USING (
    bucket_id = 'portfolio-public'
    AND (SELECT private.is_portfolio_owner())
);
