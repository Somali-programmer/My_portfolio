# P3.1 — Database Architecture

**Project:** Mawliid Mahamed Abdi Portfolio  
**Status:** P3.1 and P3.2.1 approved; P3.2.2 migration plan prepared; SQL migration files present on feature branch and not executed against hosted Supabase  
**Target stack:** Next.js App Router, TypeScript, Supabase PostgreSQL, Auth, Storage and Vercel  
**Scope:** Public portfolio content, Blogs, comments, engagement, contact inbox and owner-only CMS foundation.

## 1. Approved design constraints

1. PostgreSQL is the source of truth for content managed through the future CMS. Fixed identity/design configuration may remain in source code.
2. UUID primary keys are stable identifiers. Slugs are unique public URL identifiers and may change independently; comments and engagement reference post_id, never a slug.
3. Public visitors can read published content only. They cannot write directly to content tables or read private contact data.
4. One owner account is supported initially. Public sign-up, multi-author workflows and public user profiles are out of scope.
5. No new About page is part of this project. Preserve the existing portfolio/home structure.
6. Project repository_url and live_url are independently nullable. Neither is inferred from the owner's GitHub profile.
7. Academic credential records use department; company experience records use role. They are distinct fields with an explicit issuer context.
8. Blog categories are database-managed. Lifestyle has a Lifestyle reading style; this changes the article detail renderer only. The current Blog listing page and its visual design remain unchanged.
9. Lifestyle articles are personal/editorial writing. They do not render technical-guide modules such as “On This Page”, “Core Topics” or “Key Takeaways”.
10. Comments have no pending/approved/rejected lifecycle. A comment that passes server-side abuse checks is inserted and becomes publicly visible immediately. The owner can remove abusive content; this is not a pre-publication approval workflow.
11. A commenter's email is private and is never included in public comment queries. Store it separately in `private.blog_commenter_private`, linked to the public comment by `comment_id`. The table is in a non-exposed schema, protected by RLS, and readable/writable only by the portfolio owner. Do not persist email in `public.blog_comments`.
12. All database schema changes must be represented by versioned SQL migrations. No production database changes are part of P3.1.

## 2. Core entities and relationships

- Projects have optional media assets and independent optional repository/live URLs.
- Credentials represent Experience Letters, Recommendation Letters and Certificates of Appreciation.
- Blog Categories classify Blog Posts and define the detail-page content style (technical or lifestyle).
- Blog Posts own ordered Content Blocks, Comments and Tag relationships. Persistent Views/Likes metrics are deferred.
- Contact Submissions are private records and are independent of Blog/Project content. The contact inbox status values are `new`, `read`, `replied` and `archived`.
- Supabase Auth identifies the single owner; authorization is enforced server-side and by RLS.

## 3. Proposed tables

### 3.1 projects

Fields: id UUID primary key; slug unique; title; subtitle; summary; description; role; category; status (concept, in_progress, completed); cover_storage_key; cover_alt; cover_width; cover_height; technologies text[]; highlights text[]; repository_url nullable; live_url nullable; featured; published; sort_order; created_at; updated_at; published_at nullable.

Constraint: at least one URL is not required. Both may be null, or either/both may be present. Validate supplied URLs as HTTPS URLs at the application boundary.

### 3.2 credentials

Fields: id UUID; slug unique; type; title; issuer_name; issuer_context (academic, company, other); department nullable; role nullable; signatory; reference_code; issued_at DATE; period_start DATE nullable; period_end DATE nullable; summary; highlights text[]; orientation; preview_storage_key; preview_width; preview_height; preview_alt; document_storage_key; published; sort_order; created_at; updated_at.

A database CHECK constraint must enforce the context rule: academic records use department (not role); company records use role (not department); other records may leave both empty. Do not rename both fields to a generic issuer_unit.

### 3.3 blog_categories

Fields: id UUID; name unique; slug unique; description; sort_order; content_style (technical or lifestyle); created_at; updated_at.

Seed the existing categories, including Lifestyle with content_style = lifestyle. Categories remain data-driven; do not hardcode the category list in the UI. Category style controls article detail presentation. The current listing page design remains untouched.

### 3.4 blog_posts

Fields: id UUID; slug unique; category_id FK; title; excerpt; status (draft, published, archived); published_at nullable; read_time_minutes; cover_storage_key; cover_alt; featured; sort_order; seo_title; seo_description; created_at; updated_at.

Use status = published and published_at <= now() as the single public visibility rule. Remove the legacy Coming Soon vs published boolean ambiguity. “Coming Soon” can be a presentation label later, not a competing publication state.

### 3.5 blog_content_blocks

One ordered row per article block: id UUID; post_id FK with ON DELETE CASCADE; position integer (`>= 0`, 0-indexed); block_type; payload JSONB; unique(post_id, position).

Initial supported block types: paragraph, heading, quote, image, link, list and code. Each block type gets a Zod discriminated-union schema in the application. Validate payload shape, maximum text length, allowed link protocols and media storage keys before save/render. Render text as text; never inject arbitrary HTML. Technical and Lifestyle articles use the same safe content primitives but different page composition.

### 3.6 blog_tags and blog_post_tags

Optional supplementary taxonomy: blog_tags(id, name unique, slug unique) and blog_post_tags(post_id, tag_id) with a composite primary key. Categories remain the primary listing filter. Tags must not change the current listing UI unless separately approved.

### 3.7 blog_comments and private commenter data

`public.blog_comments` contains public fields only: id UUID; post_id FK with ON DELETE CASCADE; author_name; body; created_at.

`private.blog_commenter_private` stores commenter email separately: comment_id UUID primary key/FK to `public.blog_comments` with ON DELETE CASCADE; email; created_at. The `private` schema is not exposed through the Supabase Data API. Enable RLS and grant authenticated access only for owner-authorized operations; no anonymous privileges or public policies.

No pending, approved or rejected status column. Valid comments are immediately visible. Add DB checks using `char_length(btrim(...))` aligned with the UI forms (`author_name` 2–100 chars, `body` 4–2,000 chars, private `email` 3–254 chars; contact submissions: `name` 2–120, `email` 3–254, `subject` 1–160, `message` 10–5,000). On the `/blog` listing page, quick comments collect text only and forward the draft to `/blog/[slug]#comments` to complete name and email. Email is not stored in this public table and must never be selected by public readers.

Anonymous comment submission goes through a Next.js server Route Handler, not a direct anon INSERT policy. The handler validates that the post is published, validates input with Zod, checks the honeypot and Turnstile token, applies rate limits and then inserts the comment. Use a server-only privileged client only inside this trusted handler; never expose its secret key to the browser. Public SELECT returns only comment display fields. Owner-only deletion is protected separately.

Email handling: the email is stored only in `private.blog_commenter_private` and is never selected or returned in public comment queries, public page props or client-facing payloads. Email ownership is not verified; verification is a separate future decision.

### 3.8 Persistent engagement metrics (deferred)

Do not create a database table for Views or Likes in the initial schema. The current local preview behavior remains until a separate design defines durable visitor identity, deduplication, abuse controls and aggregation.

### 3.9 contact_submissions

Private owner inbox fields: id UUID; name; email; subject; message; status (new, read, replied, archived); created_at; updated_at.

No public SELECT. Submission occurs through a server Route Handler with validation, spam challenge and rate limiting. Owner reads/updates are authenticated and authorized. Email delivery is a separate integration and must not be claimed until configured.

### 3.10 Owner authorization

Use Supabase Auth for one owner account initially; do not enable public sign-up. Provision the owner through a controlled process. Authorization must be checked server-side for every Admin page and mutation, and reinforced by RLS. Do not use user-editable user_metadata as an authorization source. Prefer trusted app_metadata or a private owner allowlist. Account role changes require token refresh and server-side checks.

## 4. Relationships and deletion rules

- A category cannot be deleted while posts reference it (ON DELETE RESTRICT); reassign posts first.
- Deleting a Blog Post cascades its content blocks, tag junctions, comments and metrics.
- Project/credential media records are owned by their parent record; deleting a database row does not automatically delete Storage objects. Implement explicit owner-only media cleanup.
- Contact submissions are retained independently of Blog/Project content.
- Never cascade-delete a contact message because a related profile or auth account was removed.

## 5. Indexes and constraints

Create indexes for:
- unique slugs on projects, credentials, categories and posts;
- published project ordering: (sort_order, created_at DESC) WHERE published;
- published Blog listing: (published_at DESC, sort_order) WHERE status = published;
- category listing: (category_id, published_at DESC) WHERE status = published;
- comments: (post_id, created_at DESC);
- contact inbox: (status, created_at DESC).

Add CHECK constraints for positive image dimensions, positive read time, valid date ranges, allowed enum-like values, non-empty required text, and the academic/company credential field rule. Keep validation in both Zod and PostgreSQL; neither replaces the other.

## 6. RLS and access matrix

Enable RLS on every table in exposed schemas. Keep private data in a non-exposed schema where possible. Policies must follow the real access model, not a generic authenticated-user policy.

| Resource | Anonymous visitor | Authenticated non-owner | Owner |
|---|---|---|---|
| Published projects/credentials/posts/active categories/tags | SELECT published (categories/tags attached to published posts only) | SELECT published (categories/tags attached to published posts only) | CRUD |
| Draft/unpublished content | No access | No access | CRUD |
| Blog content blocks | SELECT blocks of published posts | SELECT blocks of published posts | CRUD |
| Comments | SELECT public fields only | SELECT public fields only | SELECT + DELETE |
| Private commenter email | No access | No access | SELECT/UPDATE/DELETE |
| Comment INSERT | Server handler only | Server handler only | Owner tools |
| Contact submissions | No access | No access | SELECT/UPDATE |
| Public media | Read approved public objects | Read approved public objects | Upload/update/delete |
| Private documents | No access | No access | Owner only |

For Next.js server routes, validate input and abuse controls before privileged writes. Prefer user-scoped clients + RLS for owner operations where feasible. Never ship service-role/secret keys in client bundles or NEXT_PUBLIC variables. If a view is used, account for Postgres view RLS behavior and use security_invoker = true where supported.

## 7. Storage model

Use storage object keys, not expiring signed URLs, in database rows. Proposed buckets:
- portfolio-public: approved project covers, Blog covers and public credential previews.
- A private Storage bucket is deferred; the current migration creates only `portfolio-public`.

Paths should be scoped, e.g. projects/<project-uuid>/cover.webp, blogs/<post-uuid>/cover.webp, credentials/<credential-uuid>/preview.webp. Public access is granted only to approved objects. The owner controls uploads, replacement and deletion. Validate MIME type, extension, file size and image dimensions. Confirm that credential PDFs are approved for public access before moving them into the public bucket.

## 8. Next.js data-access boundaries

- Keep Server Components as the default. Fetch public published content on the server.
- Implement feature repositories/services that return existing domain types; UI components must not know whether data came from seed data or Supabase.
- Keep Supabase server/browser clients in src/lib/supabase/; server secrets remain server-only.
- Use Zod schemas shared by Route Handlers and CMS forms.
- Revalidate affected public routes/tags after owner mutations.
- Keep public and admin queries separate. Never pass private contact or commenter email fields into public props.
- Keep the existing Home/portfolio presentation and Blog listing design unchanged unless separately approved.

## 9. Migration and delivery sequence

P3.1 (this document): approve the model and security/access rules. Owner decisions recorded; no database changes.
P3.2: reconcile TypeScript types and seed records with the approved model. Credential issuer context is explicit in the TypeScript model and seed records.
P3.2.1: approve the database schema design (approved).
P3.2.2: prepare and review the migration plan (documented in supabase/MIGRATION_PLAN.md); no remote SQL execution is included.
P3.3: validate the timestamped SQL migrations against a local/disposable database and run RLS tests, then request separate explicit approval before hosted Supabase execution.
P3.4: implement server-side data repositories and move content reads from local seed data to Supabase.
P3.5: implement comments/contact handlers, spam controls and private inbox. Persistent Views/Likes remain deferred.
P4: owner authentication and Admin Dashboard/CMS.

## 10. Owner decisions required before migrations

1. **Confirmed — credential documents:** preview images and PDF documents are public. Store both in the public portfolio bucket only after verifying that every uploaded file is approved for public distribution; use stable Storage object keys in the database.
2. **Confirmed — commenter email:** store commenter email in the owner-only `private.blog_commenter_private` table, separate from public comment data. Never include it in public comment payloads. This is not proof of identity or email verification.
3. **Confirmed — engagement metrics:** defer persistent Views and Likes. Keep the existing local preview behavior for now; do not create a production metrics table or migrate local counts in this phase.
4. **Confirmed — Supabase project:** use the user's existing project. The existing Supabase project My_portfolio (ref: ynfjveoiilzqtsjtwkgv) is connected and was inspected read-only. Do not create a replacement project.

## 11. P3.1 acceptance criteria

- All portfolio domains have an explicit data model.
- Project links remain independently optional.
- Academic department and company role are represented separately.
- Lifestyle is a category presentation style; only article detail rendering changes.
- Comment publishing has no moderation status workflow and valid comments appear immediately.
- Private email/contact data is not exposed through public queries.
- RLS, Storage visibility, server-side validation and owner authorization are documented.
- No hosted database migration, Auth setting or Storage bucket was changed during P3.1/P3.2.2 planning. Local configuration and SQL files on the feature branch do not alter hosted Supabase.


## 12. Owner decisions recorded (P3.1)

- Credential documents: public preview images and PDF documents.
- Commenter email: stored in `private.blog_commenter_private`; never stored in the public comments table or returned to public readers.
- Views and Likes: persistent database-backed metrics deferred.
- Supabase: use the existing project; no new project creation authorized.
