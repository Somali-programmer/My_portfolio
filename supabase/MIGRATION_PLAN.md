# P3.2.2 — Database Migration Plan

**Project:** Somali-programmer/My_portfolio  
**Target branch:** `feat/supabase-database-migrations`  
**Supabase project:** `My_portfolio` (`ynfjveoiilzqtsjtwkgv`, `eu-west-1`)  
**Status:** SQL migration files are present on the feature branch and are under review; 20 MiB Storage limit is configured; no SQL migration has been executed against hosted Supabase.  
**Approved scope:** P3.2.1 Database Schema Design.

## 1. Purpose and execution boundary

This document defines the ordered migration sequence, dependencies, access model, validation strategy and release gates for introducing the approved portfolio database.

This is a planning artifact only. It does not create or alter Supabase objects. No migration SQL is applied to the hosted project, no Auth settings are changed, no Storage buckets are created, and no production data is modified by this plan.

All migration files will be version-controlled in this repository and reviewed before remote execution. Remote execution requires a separate, explicit approval.

## 2. Confirmed design decisions

The migrations must preserve these decisions:

1. Use the existing Supabase project `ynfjveoiilzqtsjtwkgv`; do not create another project.
2. Do not create a `blog_post_metrics` table. Persistent Views and Likes are deferred.
3. Keep commenter email out of `blog_comments` and all public comment queries. Persist it only in the owner-restricted `private.blog_commenter_private` table, linked one-to-one to the comment. It must never be exposed through the public Data API.
4. Do not add pending/approved/rejected comment states. A comment accepted by the trusted server-side submission handler becomes public immediately.
5. Do not permit direct anonymous INSERT into `blog_comments`; comments are inserted through a protected Next.js server route after validation and abuse checks.
6. Keep project `repository_url` and `live_url` independently nullable.
7. Keep credential `issuer_context`, `department` and `role` distinct. Academic records use `department`; company records use `role`.
8. Credential preview images and PDF documents are intended for public access, subject to verifying that each actual file is authorized for public distribution before upload.
9. Preserve the existing Home page and Blog listing design. Lifestyle style changes only the Blog article detail presentation.
10. Do not add a new About page, public sign-up, multi-author workflow, or Admin Dashboard implementation in this migration phase.

## 3. Migration inventory and dependency order

Use timestamped, immutable migration filenames under `supabase/migrations/`. The proposed logical sequence is:

| Order | Proposed migration | Responsibility | Depends on |
|---|---|---|---|
| 001 | `create_private_owner_foundation` | Private schema, owner allowlist table and trusted owner-check function | Supabase Auth schema |
| 002 | `create_portfolio_core` | `projects` and `credentials` tables, checks and indexes | 001 |
| 003 | `create_blog_content` | Categories, posts, ordered content blocks, tags and junction table; seed current categories | 001 |
| 004 | `create_communications` | Public comments and private contact submissions | 001, 003 |
| 005 | `apply_rls_grants_policies` | Enable RLS, revoke broad client privileges, grant minimum access and create per-operation policies | 001–004 |
| 006 | `create_public_storage` | Public bucket and object access policies for approved public portfolio assets | 001, 005 |

Constraints and indexes should be defined with their owning tables where practical; migration 005 is dedicated to access control, not a second place for table definitions.

### 3.1 Migration 001 — private owner foundation

- Create a non-API-exposed `private` schema.
- Create `private.portfolio_owners` with `user_id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE` and a creation timestamp.
- Enable RLS on the owner allowlist table and revoke direct client access.
- Add a narrowly scoped `private.is_portfolio_owner()` security-definer helper. It must use a fixed empty search path and fully qualified object names.
- Grant only the minimum schema/function usage required for authenticated policy evaluation.
- Do not insert an owner UUID in this migration: the owner Auth user has not yet been provisioned. Owner enrollment is a separate controlled operation.

### 3.2 Migration 002 — portfolio core

Create:

**`public.projects`**
- UUID primary key; unique slug; title, subtitle, summary, description, role and category.
- Status constrained to `concept`, `in_progress` or `completed`.
- Cover Storage key, alt text and positive width/height metadata.
- Technologies and highlights as non-null text arrays with safe defaults.
- Independently nullable `repository_url` and `live_url`.
- Featured/published flags, sort order, created/updated timestamps and nullable publication timestamp.
- No constraint requiring either URL to exist.

**`public.credentials`**
- UUID primary key; unique slug; constrained credential type and issuer context.
- Issuer, title, signatory, reference code, issue date, optional start/end dates and descriptive fields.
- `issuer_context` constrained to `academic`, `company` or `other`.
- Academic records require `department` and leave `role` null; company records require `role` and leave `department` null. Other records may leave both null.
- Preview and PDF Storage keys, preview alt text, positive preview dimensions, orientation, publication flag and sort order.
- Date-range check prevents an end date earlier than a start date.

The migration must not copy seed content or upload credential documents. Data migration and asset upload require a separately reviewed mapping and public-distribution verification.

### 3.3 Migration 003 — Blog content

Create:

- `public.blog_categories`: unique name and slug; description, sort order and `content_style` constrained to `technical` or `lifestyle`.
- `public.blog_posts`: UUID primary key, unique slug, category FK, title, excerpt, publication state, publication timestamp, positive read-time minutes, cover metadata, SEO fields and timestamps.
- `public.blog_content_blocks`: post FK with cascade delete, non-negative position (`>= 0`, 0-indexed to match application block arrays), constrained block type and JSONB payload; unique `(post_id, position)`.
- `public.blog_tags` and `public.blog_post_tags`: normalized many-to-many tag relationship with a composite primary key.

**Publication rule:** use only `draft`, `published` and `archived` as post states. A post is public only when `status = 'published'` and `published_at <= now()`. A future `published_at` supports scheduled publication without a separate scheduled status.

**Initial category seed:** derive category records from the current seed data, using stable slugs and upsert-safe inserts:
- UI & Design — technical
- Lifestyle — lifestyle
- Tech Industry — technical
- Engineering — technical

Do not seed article records in this migration. Article content conversion from the current TypeScript seed data is a separate data-migration task.

The database constrains the block type vocabulary (paragraph, heading, quote, image, link, list, code). Detailed payload validation, URL protocol checks and safe rendering remain enforced in the application layer with Zod; arbitrary HTML injection is not supported.

### 3.4 Migration 004 — comments and contact

**`public.blog_comments`**
- UUID primary key, post FK with cascade delete, author name, comment body and creation timestamp.
- No email column and no moderation status. Commenter email, when collected, is stored separately in `private.blog_commenter_private`, outside the exposed API schemas.
- Check constraints enforce trimmed non-empty values and Unicode character bounds aligned with the frontend comment form (`author_name` 2–100 chars, `body` 4–2,000 chars). On the `/blog` listing page, the quick-comment box collects no name or email; submitting forwards the draft to `/blog/[slug]#comments` so the reader completes name and email there.
- Public SELECT is limited to display fields and comments belonging to currently public posts.
- No direct `anon` or ordinary `authenticated` INSERT grant. The Next.js server handler validates the target post, Zod input, honeypot/Turnstile, and rate limit before a server-only privileged insert.
- Owner deletion is controlled through authenticated owner authorization and RLS.

**`private.blog_commenter_private`**
- One-to-one `comment_id` FK to `public.blog_comments`, email (`char_length(btrim(email)) BETWEEN 3 AND 254`) and creation timestamp.
- Located in the non-exposed `private` schema; RLS is enabled and only the portfolio owner (or trusted server-side handler using `service_role` after owner verification) can read or manage records.
- No `anon` privileges or public API exposure. Public comment queries and payloads must never join or select this table.

**`public.contact_submissions`**
- UUID primary key, name (2–120 chars), email (3–254 chars), subject (1–160 chars), message (10–5,000 chars), status and timestamps.
- Status constrained to `new`, `read`, `replied` or `archived`.
- No anonymous or non-owner SELECT. Submission is performed by a protected server route; owner access is authenticated and policy-checked.
- Contact email is private operational data and must never be included in public page props or public query results.

### 3.5 Migration 005 — grants, RLS and policies

- Enable RLS on every table in the exposed `public` schema and on the private owner allowlist.
- Explicitly revoke broad default privileges from `anon` and `authenticated`; policies alone do not remove table grants.
- Grant anonymous/authenticated SELECT only on public content required by the site.
- Public content policies expose published projects, published credentials, categories that have at least one currently public post, tags attached to public posts, published posts, their content blocks and comments on public posts.
- Owner CRUD policies use `(SELECT private.is_portfolio_owner())` so PostgreSQL evaluates the owner check once per statement. Ordinary authenticated users are not owners by default.
- No public direct writes to projects, credentials, categories, posts, content blocks, tags or junction rows.
- No client read access to contact submissions.
- No direct public comment INSERT.
- Keep service-role credentials server-only. Never use a service-role key in browser code or a `NEXT_PUBLIC_` environment variable.
- Review sequence privileges if any identity/serial columns are introduced; UUID defaults are preferred.

### 3.6 Migration 006 — public Storage

Create one bucket for the current approved public asset use case:

**`portfolio-public`**
- Public read access for objects in this bucket.
- Authenticated owner-only insert, update and delete policies.
- Allowed MIME types: JPEG, PNG, WebP and PDF.
- Per-object maximum size: **20 MB (20,971,520 bytes)** via the bucket-level `file_size_limit` setting.
- The local Supabase configuration is aligned to 20 MiB. The hosted project's global Storage upload limit must also be at least 20 MB; a lower global limit overrides the bucket limit. Do not change the hosted global project setting automatically as part of this migration.
- For files above 6 MB, the application should use resumable uploads for reliability; this is an application upload-flow decision, not a reason to increase the bucket limit.
- Use stable object keys such as `projects/<uuid>/cover.webp`, `blogs/<uuid>/cover.webp`, and `credentials/<uuid>/document.pdf`.
- Store object keys in relational rows, not temporary signed URLs.
- Verify each credential PDF and preview image is approved for public distribution before upload.

A separate private Storage bucket is deferred until a concrete private-file requirement exists.

## 4. Index and constraint checklist

The implementation must include:

- Unique indexes/constraints for public slugs and category/tag names.
- Partial ordering index for published projects.
- Partial publication-time index for published posts on `(published_at DESC, sort_order)`.
- Category plus publication-time index for public category pages.
- Comment index on `(post_id, created_at DESC)`.
- Contact inbox index on `(status, created_at DESC)`.
- Positive image dimensions and read-time checks.
- Valid enum-like values and date-range checks.
- Unique content-block position per post.
- Composite primary key for post-tag relationships.
- Explicit FK delete behavior: category deletion is restricted while posts reference it; deleting a post cascades its blocks, tag junctions and comments. Contact submissions remain independent.

## 5. Verification plan

Before remote execution, run migration and policy tests against a disposable/local Supabase database where available. Tests must cover:

1. All expected tables, columns, constraints, indexes and foreign keys exist.
2. Anonymous visitor can read published content and cannot read draft/archived content.
3. Authenticated non-owner receives no owner-only write access.
4. Owner can create/update/delete managed portfolio content.
5. Anonymous and non-owner clients cannot insert comments directly.
6. A trusted server-side comment insert creates a public comment without an email field or moderation status; any collected email is written separately to the owner-only private schema.
7. Public comment reads exclude comments for unpublished posts.
8. Anonymous and non-owner clients cannot read contact submissions.
9. Owner can read and update contact submissions.
10. Category deletion is restricted when referenced; post deletion cascades only the intended child rows.
11. Public Storage objects can be read, while only the owner can upload, replace or delete.
12. No service-role secret is present in client bundles or public environment variables.

RLS tests should verify both allowed and denied operations. A policy test suite is required; a successful migration alone does not prove the access model is correct.

## 6. Rollout and release gates

1. Storage upload limit confirmed at 20 MB for the `portfolio-public` bucket.
2. Generate each timestamped SQL migration using `supabase migration new <descriptive-name>` from the repository's local workspace; do not invent filenames manually.
3. Add the reviewed SQL bodies to those generated files on the feature branch only.
4. Review SQL for least-privilege grants, policy correctness, dependency order and repeatability.
5. Run local/disposable database migrations and RLS tests. Record tool availability and actual test results; do not claim tests passed if they were not run.
6. Review the migration diff and confirm the target Supabase project reference.
7. Obtain explicit approval for applying migrations to the existing hosted Supabase project.
8. Apply migrations in order, then verify remote schema, migration history, RLS, grants and Storage policies.
9. Only after the database foundation is verified should the application data-access implementation begin.

No merge to `main`, production deployment, owner account provisioning, bulk content import or credential asset upload is included in this approval.

## 7. Rollback and recovery

- Treat migrations as forward-only, version-controlled changes. Prefer a corrective migration over editing an already-applied migration.
- Before hosted execution, capture the current migration history and verify a recoverable database backup/restore point.
- Because the current public schema audit reported zero application tables, the initial schema rollout is expected to be additive; nevertheless, confirm the live state immediately before execution.
- Do not automatically drop tables or Storage objects as a rollback. Any destructive recovery requires a separate impact review and explicit approval.

## 8. Confirmed Storage configuration

The user confirmed a **20 MB maximum individual file size** for `portfolio-public`.

- Migration 006 must set `file_size_limit = 20971520` bytes.
- The Supabase project's global Storage upload limit must be at least 20 MB; the global limit takes precedence over a bucket-level limit.
- The migration must not silently change the global project setting.
- The application should use resumable uploads for files larger than 6 MB.

## 9. SQL file generation constraint

The six timestamped SQL migration files are present in this branch and have been reconciled against this plan. They have not been executed against the hosted Supabase project. Local migration and RLS validation remains a release gate; record actual results before requesting hosted execution.

## 10. Acceptance criteria for this planning phase

- Migration order and dependencies are explicit.
- All nine approved tables are accounted for; no metrics table is included.
- Commenter email and moderation status are absent from `public.blog_comments`; commenter email is stored separately in the non-exposed owner-only private table.
- Public/private access boundaries and owner authorization are specified.
- Storage public-read and owner-write behavior is specified.
- Tests, rollout gates and rollback precautions are documented.
- No SQL has been applied to the hosted Supabase project.
