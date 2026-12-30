-- P3.2.1 — Private owner authorization foundation
-- This migration creates local SQL only.
-- No owner account is provisioned here.

CREATE SCHEMA IF NOT EXISTS private;

REVOKE ALL ON SCHEMA private FROM PUBLIC;
REVOKE ALL ON SCHEMA private FROM anon, authenticated;

GRANT USAGE ON SCHEMA private TO authenticated;

CREATE TABLE private.portfolio_owners (
    user_id UUID PRIMARY KEY
        REFERENCES auth.users(id)
        ON DELETE CASCADE,

    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

ALTER TABLE private.portfolio_owners
    ENABLE ROW LEVEL SECURITY;

REVOKE ALL ON TABLE private.portfolio_owners
    FROM PUBLIC, anon, authenticated;

CREATE OR REPLACE FUNCTION private.is_portfolio_owner()
RETURNS BOOLEAN
LANGUAGE SQL
STABLE
SECURITY DEFINER
SET search_path = ''
AS $function$
    SELECT EXISTS (
        SELECT 1
        FROM private.portfolio_owners AS owner_record
        WHERE owner_record.user_id = (SELECT auth.uid())
    );
$function$;

REVOKE ALL ON FUNCTION private.is_portfolio_owner()
    FROM PUBLIC, anon;

GRANT EXECUTE ON FUNCTION private.is_portfolio_owner()
    TO authenticated;
