# Technical Architecture — Mawliid Portfolio

**Status:** Approved architecture baseline
**Stack:** Next.js App Router + TypeScript + Tailwind CSS + Supabase + Vercel
**Scope:** Public portfolio + owner-only CMS/Admin Dashboard

## 1. Architecture goals
- Strong technical SEO and crawlable public content.
- High performance, responsive UI and accessible interactions.
- Maintainable TypeScript with clear feature boundaries.
- Supabase-backed content management for projects, blog posts and contact messages.
- Secure owner-only administration using Supabase Auth, server authorization and RLS.
- GitHub source control and Vercel preview/production deployment.
- Avoid unnecessary services, browser JavaScript and backend complexity.

## 2. System overview

```mermaid
flowchart TD
 V[Visitors and Search Engines] --> P[Next.js Public Website]
 O[Owner] --> A[Next.js Admin Dashboard]
 P --> S[Server Components and Metadata]
 A --> AU[Supabase Auth]
 S --> DB[(Supabase PostgreSQL)]
 A --> SA[Server Actions and Route Handlers]
 SA --> DB
 SA --> ST[Supabase Storage]
 CF[Contact Form] --> CR[Validated Contact Route]
 CR --> DB
 GH[GitHub] --> VE[Vercel Build and Deployment]
 VE --> P
 VE --> A
```

### Responsibilities
- Next.js: routing, rendering, metadata, public pages, server data access, admin UI, server actions and route handlers.
- TypeScript: typed domain models, validation contracts and safer refactoring.
- Tailwind CSS: responsive styling; CSS custom properties remain the theme source of truth.
- Supabase: PostgreSQL, Auth, Storage and Row Level Security.
- Vercel: hosting, CDN, preview deployments, production deployments and environment configuration.
- GitHub: source of truth, history, branches, reviews and CI integration.

## 3. Rendering strategy
Use Server Components by default. Add Client Components only for browser interactions.

| Route/content | Rendering | Reason |
|---|---|---|
| Home, About, Skills, Contact | Server-rendered | Crawlable initial HTML and fast first render |
| Project listing/details | Server-rendered with revalidation | SEO and content freshness |
| Blog listing/posts | Server-rendered with metadata and revalidation | Indexing and social previews |
| Admin dashboard | Authenticated dynamic server rendering | Private owner-specific data |
| Theme toggle, mobile menu, editor | Client Components | Interactive browser behavior |
| Contact submission | Client form + server Route Handler | UX plus server validation |

Do not fetch public portfolio content from Supabase inside browser effects. Query it on the server. Keep truly fixed content in source; use Supabase for content managed by the owner.

## 4. Route architecture
```text
src/app/
  layout.tsx
  globals.css
  page.tsx
  about/page.tsx
  skills/page.tsx
  projects/page.tsx
  projects/[slug]/page.tsx
  blog/page.tsx
  blog/[slug]/page.tsx
  contact/page.tsx
  admin/
    layout.tsx
    login/page.tsx
    page.tsx
    projects/page.tsx
    projects/new/page.tsx
    projects/[id]/edit/page.tsx
    blog/page.tsx
    blog/new/page.tsx
    blog/[id]/edit/page.tsx
    messages/page.tsx
    media/page.tsx
  api/contact/route.ts
  sitemap.ts
  robots.ts
  not-found.tsx
src/components/{layout,navigation,sections,projects,blog,admin,forms,ui}/
src/lib/{supabase,data,validation,seo,security}/
src/types/
src/config/
supabase/migrations/
tests/{unit,integration,e2e}/
```

Keep public and admin routes in the same Next.js application. Admin routes must not appear in public navigation or sitemap.

## 5. Supabase integration
### Packages and clients
- Use `@supabase/supabase-js` and `@supabase/ssr`.
- Create browser and server client utilities under `src/lib/supabase/`.
- Server client reads/writes cookies using the supported Next.js cookie API.
- Use browser client only for browser-required Auth flows and explicitly policy-protected direct storage interactions.
- Never expose the service-role key to browser code or commit secrets.

### Environment variables
```dotenv
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
NEXT_PUBLIC_SITE_URL=
```
Only add the service-role key if a specific trusted server-only operation needs elevated access. Prefer user-scoped server clients and RLS. Keep `.env.local` untracked; `.env.example` contains empty placeholders only.

### Authentication and authorization
- One owner/admin account initially; no public registration.
- Admin login uses Supabase Auth.
- Protect every admin page and every mutation with server-side session verification and explicit owner authorization.
- A redirect or route proxy alone is not authorization. Verify the user in each Server Action and Route Handler.
- Provision the owner account through a controlled process; do not expose sign-up.
- Enable RLS on every table exposed through Supabase APIs.
- Policies allow public reads only for published projects/posts; owner-only policies permit CMS mutations and private message access.
- Test policies as anon and authenticated users before launch.

## 6. Initial database model
Use UUID primary keys, UTC timestamps and indexes on frequently queried fields.

### projects
- `id uuid primary key`
- `title text not null`, `slug text unique not null`, `summary text not null`
- `description text`, `cover_image_path text`, `live_url text`, `repository_url text`, `role text`
- `technologies text[]`, `featured boolean default false`
- `status text check in ('draft','published')`, `sort_order integer default 0`
- `published_at timestamptz`, `created_at timestamptz default now()`, `updated_at timestamptz default now()`

### blog_posts
- `id uuid primary key`, `title text not null`, `slug text unique not null`
- `excerpt text not null`, `content text not null`, `cover_image_path text`
- `status text check in ('draft','published')`
- `seo_title text`, `seo_description text`, `published_at timestamptz`
- `created_at timestamptz default now()`, `updated_at timestamptz default now()`

### contact_messages
- `id uuid primary key`, `name text not null`, `email text not null`
- `subject text`, `message text not null`
- `status text default 'unread' check in ('unread','read','archived')`
- `created_at timestamptz default now()`

### Security/data rules
- Enable RLS on all three tables.
- Public SELECT policies expose only rows with `status = 'published'` for projects and blog posts.
- Owner-only policies permit CMS mutations and contact-message reads/updates.
- Never grant public SELECT on `contact_messages`.
- Contact submissions go through a server Route Handler with schema validation, length limits, rate/abuse protection and safe error responses.
- Keep schema changes in `supabase/migrations/`; do not rely only on manual dashboard edits.
- Index project/blog slugs, status, featured and publication ordering as appropriate.

## 7. Storage
- Create a `portfolio-media` bucket.
- Organize objects as `projects/<uuid>/<filename>` and `blog/<uuid>/<filename>`.
- Public read is only for intended public media; uploads, updates and deletes require owner authorization.
- Validate MIME type, extension and file size; generate safe filenames.
- Store object paths in database rows, not temporary signed URLs.
- Use signed URLs for private content. Do not put private CV files in a public bucket.

## 8. Data access and cache invalidation
- Centralize server-side queries in feature modules such as `src/lib/data/projects.ts` and `src/lib/data/blog.ts`.
- Public queries filter to published rows; admin queries require verified owner session.
- After CMS mutations, invalidate relevant project/blog tags or paths using Next.js revalidation.
- Draft changes must never appear publicly.
- If a published slug changes, preserve a redirect or explicitly manage the old URL.
- Use `notFound()` for missing public records.

## 9. SEO and discoverability
- Set canonical production URL from one validated site configuration/environment variable.
- Define root `metadataBase`, title template, default description and social metadata.
- Add unique metadata for every public project and blog post.
- Add Open Graph and Twitter/X metadata using approved real images.
- Implement `sitemap.ts` from public static routes and published project/blog slugs only.
- Implement `robots.ts`; disallow `/admin/` and private endpoints. Robots is not access control.
- Add JSON-LD only when supported by visible page facts: Person, BlogPosting, BreadcrumbList and accurate project-related schema where applicable.
- Never invent ratings, awards, employment or aggregate metrics.
- Use semantic headings, descriptive links, alt text, internal links and server-rendered article content.
- Optimize image dimensions/formats, fonts and layout stability.
- Submit sitemap to Google Search Console after domain verification.

## 10. UI and themes
- One shared component tree with root `data-theme` attribute.
- `design-tokens.json` is canonical for colors, spacing, typography, radii and motion.
- Tailwind theme-dependent utilities reference CSS variables; avoid scattered hard-coded theme colors.
- Use shadcn/ui selectively for accessible primitives, not as a generic template.
- Respect keyboard navigation, visible focus, contrast and reduced motion.

## 11. Security checklist
- RLS enabled and tested on every exposed table.
- No service-role key in client bundles, source control or logs.
- Server-side authorization for every admin mutation.
- Input validation and output escaping/sanitization.
- Contact endpoint rate limiting and anti-spam controls.
- Safe upload type/size checks and storage policies.
- No secrets in GitHub; configure environment variables in Vercel.
- Admin routes excluded from sitemap and blocked from indexing; authorization remains mandatory.
- Generic production errors; detailed errors only in protected server logs.

## 12. Operations
- Use Vercel build/deployment logs for release diagnosis.
- Configure Preview and Production environment variables separately.
- Avoid logging secrets or contact message bodies.
- Maintain Supabase migrations and verify backup/restore procedures.
- Add analytics only when there is a clear, privacy-conscious requirement.

## 13. Definition of done
- Public pages render crawlable content with unique metadata.
- Owner can manage projects and blog posts through the dashboard.
- Draft content is private; published content appears publicly.
- Contact messages are securely submitted and owner-only.
- Uploads obey storage policies and validation.
- RLS and server authorization tests pass.
- Both themes work without content/layout changes.
- Responsive/accessibility checks, lint, typecheck, tests and production build pass.
- Vercel Preview is verified before production release.