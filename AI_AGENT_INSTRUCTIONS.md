# AI Coding Agent Instructions — Mawliid Portfolio

You are implementing the portfolio of **Mawliid Mahamed Abdi**, with the approved professional title **Full-Stack Software Engineer**.

## Required source documents
Read in order: `README.md`, `technical-architecture.md`, `system-design.md`, `design-tokens.json`, `theme-specification.md`, `component-specification.md`, `implementation-plan.md`, `qa-checklist.md`, and `agent-start-prompt.md`.

## Approved stack
- Next.js App Router
- TypeScript (strict)
- Tailwind CSS
- Supabase PostgreSQL, Auth, Storage and RLS
- Vercel deployment
- shadcn/ui selectively; Lucide icons

Do not switch frameworks or add a separate backend without explicit approval. Do not assume an app scaffold exists: inspect the repository first.

## Product architecture
One Next.js application contains:
- Public portfolio: Home, About, Skills, Projects, project details, Blog, blog details and Contact.
- Owner-only Admin Dashboard: login, overview, project CRUD, blog CRUD, media management and contact inbox.
- Supabase stores editable projects, blog posts and contact messages.
- Public pages query published content on the server. Drafts and private messages must never be public.
- Use Server Components by default; Client Components only for interactive controls.

## Security requirements
- Use `@supabase/ssr` and `@supabase/supabase-js`.
- Verify authentication and owner authorization on the server for every admin page and mutation.
- Enable and test RLS on every exposed table.
- No public sign-up; one controlled owner account initially.
- Never expose or commit the service-role key.
- Validate all server inputs. Contact submissions need server-side validation and abuse/rate protection.
- Storage uploads require owner authorization and MIME/size validation.
- Robots.txt is not an access-control mechanism.

## SEO requirements
Use unique metadata for every public route and published project/blog post; canonical URLs; Open Graph/social metadata; sitemap and robots; accurate JSON-LD only; semantic HTML; optimized images; crawlable server-rendered content. Include only published content in sitemap. Never invent professional claims, metrics, skills or project details.

## Design requirements
- One component tree with Dark (black/orange) and Light (white/electric-blue) themes.
- `design-tokens.json` is the visual source of truth.
- Use root `data-theme` and CSS custom properties.
- Preserve the visual identity and reference assets in `assets/`.
- Use owner-approved photos only.
- Respect reduced motion, keyboard access, contrast and responsive widths.

## Asset paths
- Design references remain in repository-root `assets/`.
- Markdown references use `assets/<exact-filename>`.
- Copy approved live-site images into `public/images/` only during implementation; then reference them using public URL paths.
- Do not invent or reference missing assets.

## Workflow
1. Inspect tree, package manager, runtime and existing files.
2. State the planned changes before modifying.
3. Work in focused branches and small commits.
4. Never have multiple agents edit the same files simultaneously.
5. Run lint, typecheck, tests and production build; report actual results.
6. Review Vercel Preview before production.
7. Keep documentation synchronized with code and database migrations.

## Final report
List changed files, implemented functionality, tests actually run and their outcomes, deployment status, security considerations and unresolved owner decisions.
