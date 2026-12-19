# AI Coding Agent Instructions — Mawliid Portfolio

## Read before coding
Read `README.md`, `technical-architecture.md`, `implementation-plan.md`, `system-design.md`, `design-tokens.json`, `theme-specification.md`, `component-specification.md`, `qa-checklist.md` and `agent-start-prompt.md`.

## Approved stack
Next.js App Router, TypeScript strict, Tailwind CSS, Supabase (PostgreSQL, Auth, Storage, RLS), Vercel. Use shadcn/ui selectively and Lucide icons. Do not change the stack or add a separate backend without owner approval.

## Product
One Next.js application:
- Public: Home, About, Skills, Projects, project detail, Blog, blog detail, Contact.
- Private owner dashboard: login, overview, project CRUD, blog CRUD, media and contact inbox.
- Supabase stores editable projects, blog posts and contact messages.
- Public pages show published content only and render it server-side.
- Server Components by default; Client Components only for genuine interactions.

## Preflight and safe changes
The repository has no detected package manifest or Next.js app scaffold. Inspect current tree and assets before changes. Work on `feature/app-foundation`; do not overwrite or delete existing reference assets/docs. State planned file changes before implementation.

## Security
- Use `@supabase/ssr` and `@supabase/supabase-js`.
- Verify session and owner authorization on every admin page and mutation, server-side.
- Enable and test RLS on every exposed table.
- No public sign-up initially; provision one owner account through a controlled process.
- Never expose or commit service-role credentials.
- Validate server inputs; contact route requires abuse/rate protection.
- Validate media MIME type, size and authorization.
- Robots rules are not access control.

## SEO
Unique metadata for public routes and published content; canonical URLs; Open Graph/social metadata; sitemap and robots; accurate JSON-LD only; semantic HTML; optimized images; crawlable server-rendered content. Include only published content in sitemap. Never fabricate professional claims or structured-data properties.

## Design
- Single shared component tree with Dark (black/orange) and Light (white/electric-blue) themes.
- `design-tokens.json` is canonical.
- Use CSS custom properties and root `data-theme`.
- Preserve existing visual identity and reference assets in `assets/`.
- Use owner-approved photos only.
- Respect reduced motion, keyboard access, contrast and responsive widths.

## Workflow
1. Inspect repository, runtime and available assets.
2. Scaffold in small, reviewable phases on the feature branch.
3. Do not let multiple AI agents edit the same files concurrently.
4. Keep migrations in version control.
5. Run lint, typecheck, tests and production build; report only actual results.
6. Review Vercel Preview before production.
7. Keep docs synchronized with code.

## Final report
List changed files, delivered functionality, commands/tests actually run and outcomes, deployment state, security considerations and unresolved owner decisions.
