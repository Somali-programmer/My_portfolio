# Google AI Studio Implementation Handoff — Mawliid Portfolio

**Repository:** `Somali-programmer/My_portfolio`  
**Working branch:** `feature/app-foundation`  
**Default branch:** `main`  
**Purpose:** Give Google AI Studio an explicit, controlled implementation contract.  
**Rule:** Implement one phase at a time. Do not merge to `main` without owner review.

## 1. Required reading before any code change

Read these files completely:
- `README.md`
- `technical-architecture.md`
- `implementation-plan.md`
- `system-design.md`
- `design-tokens.json`
- `theme-specification.md`
- `component-specification.md`
- `qa-checklist.md`
- `AI_AGENT_INSTRUCTIONS.md`
- `agent-start-prompt.md`

Inspect the actual contents of `assets/`. Do not assume an asset exists based on a mockup or a previous prompt. Existing reference images and documents are source material; do not delete, rename, overwrite, or move them.

## 2. Source-of-truth rules

When requirements appear to conflict, stop and report the conflict instead of silently choosing:
1. Approved architecture and security requirements in `technical-architecture.md`.
2. Product and visual requirements in `system-design.md`, `theme-specification.md`, and `component-specification.md`.
3. Exact design values in `design-tokens.json`.
4. Phase sequence in `implementation-plan.md`.
5. QA gates in `qa-checklist.md`.

Do not invent personal facts, employment, dates, project outcomes, testimonials, metrics, URLs, email addresses, credentials, skills, or proficiency levels. Use clearly marked TODO placeholders only where a decision is genuinely missing.

## 3. Approved technology

- Next.js App Router
- TypeScript with strict mode
- Tailwind CSS
- Supabase: PostgreSQL, Auth, Storage, Row Level Security
- Vercel hosting and deployment
- Lucide icons; use shadcn/ui selectively, not as a replacement for the approved design

Do not add a separate backend, ORM, state-management framework, UI framework, analytics service, or other major dependency without explaining why and obtaining owner approval.

## 4. Git and collaboration contract

- Confirm the active branch is exactly `feature/app-foundation` before writing.
- Never commit implementation changes to `main`.
- Do not force-push, rewrite history, or merge a PR.
- Make small, logically grouped commits with descriptive messages.
- Before editing, list the files you intend to create/change and why.
- Do not overwrite any existing documentation or assets.
- If a file already exists, inspect it and preserve its valid content.
- Do not let another AI agent edit the same files concurrently.
- After each phase, report changed files, commit SHA, checks actually run, and unresolved issues.

## 5. Current phase: Phase 1 — Application Foundation ONLY

Do not build the complete portfolio UI, CMS, database schema, authentication flow, contact form, or blog in this phase.

### Required outcomes

1. Inspect the repository tree and existing package manager indicators.
2. Scaffold a minimal, maintainable Next.js App Router application using TypeScript and Tailwind CSS.
3. Establish strict TypeScript and lint configuration compatible with the installed Next.js version.
4. Create the root application layout and global stylesheet.
5. Add a minimal home route that proves the application renders. It must be an intentional temporary foundation screen, not a fabricated finished portfolio.
6. Add route-group or folder placeholders only where they are genuinely useful; avoid empty speculative folders.
7. Add a safe `.env.example` containing variable names only, never real secrets. Do not require Supabase credentials for the foundation to boot.
8. Configure `.gitignore` correctly so `.env*` secrets, build output, dependency folders and local artifacts are not committed. Keep `.env.example` tracked.
9. Add a short developer setup section to README only if needed, preserving existing project documentation.
10. Confirm the app can install dependencies, pass lint, pass typecheck, and build for production.

### Implementation constraints

- Use the current stable, mutually compatible versions at implementation time. Do not guess package versions; use the package manager's supported installation workflow and inspect the generated manifest/lockfile.
- Choose one package manager and commit its lockfile. Do not create multiple lockfiles.
- Keep the initial dependency set small.
- Use Server Components by default.
- Do not add Supabase packages until the Supabase phase unless an agreed foundation dependency is required.
- Do not implement theme switching yet. Preserve the design token and theme specifications for Phase 2.
- Do not copy all reference images into `public/` yet. Only add an asset when a specific implemented route needs it and the exact source file is verified.
- Do not use placeholder external links or fabricated portfolio content.
- Do not introduce client-side JavaScript without a real interaction requirement.

### Suggested initial structure

Adapt only when justified by the installed Next.js conventions:

```text
src/
  app/
    layout.tsx
    page.tsx
    globals.css
public/
.env.example
.gitignore
package.json
tsconfig.json
next.config.ts
eslint.config.mjs
postcss.config.mjs
```

### Phase 1 acceptance criteria

- [ ] Correct working branch confirmed.
- [ ] Existing docs and assets preserved.
- [ ] Next.js App Router starts successfully.
- [ ] TypeScript strict mode enabled.
- [ ] Tailwind CSS compiles and is connected.
- [ ] Root layout and global CSS render.
- [ ] Home route loads without runtime errors.
- [ ] No secrets or real credentials committed.
- [ ] Exactly one package-manager lockfile exists.
- [ ] Lint passes.
- [ ] Typecheck passes.
- [ ] Production build passes.
- [ ] Commit exists on `feature/app-foundation`.
- [ ] No merge to `main`.

If the environment does not permit a command to run, state that explicitly. Never report a check as passed unless its command completed successfully.

## 6. Later phases — do not start until Phase 1 is reviewed

- **Phase 2 — Design system:** implement canonical CSS variables, both themes, accessible theme persistence, typography, shared components and responsive foundations.
- **Phase 3 — Public website:** build public pages and factual portfolio content using verified assets and owner-confirmed information.
- **Phase 4 — Supabase foundation:** schema, migrations, generated/maintained types, Auth, RLS, Storage policies and secure server access.
- **Phase 5 — Projects CMS:** owner-only dashboard and project CRUD.
- **Phase 6 — Blog CMS:** draft/publish workflow, editor, metadata and public article routes.
- **Phase 7 — Contact workflow:** validated server endpoint, abuse/rate protection, inbox and status handling.
- **Phase 8 — SEO/performance:** metadata, canonical URLs, Open Graph, sitemap, robots, accurate structured data, image and performance optimization.
- **Phase 9 — QA/deployment:** full accessibility, responsive, security and production checks; Vercel Preview review before production.

## 7. Security contract for future phases

- Use `@supabase/ssr` and `@supabase/supabase-js` as appropriate.
- Verify authentication and owner authorization server-side on every admin page and every mutation.
- Enable and test RLS on every exposed table.
- No public sign-up initially; provision the single owner account through a controlled process.
- Never expose service-role keys in browser code or commit secrets.
- Validate all server inputs.
- Contact submissions require abuse/rate protection.
- Validate media MIME type, size and authorization.
- Robots rules are not access control.
- Keep database migrations in version control.

## 8. Required report after Phase 1

Return:
1. Branch name and latest commit SHA.
2. Exact files created or changed.
3. Node.js and package-manager versions used.
4. Commands run and their actual outcomes: install, lint, typecheck, build.
5. Any warnings or unresolved errors.
6. Confirmation that existing documentation/assets remain intact.
7. Explicit statement that no Supabase, CMS, blog, contact workflow, or production deployment was added in Phase 1.

**Stop after Phase 1 and wait for owner review. Do not continue to Phase 2 automatically.**
