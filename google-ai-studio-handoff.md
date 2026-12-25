# Google AI Studio Implementation Handoff — Mawliid Portfolio

**Repository:** `Somali-programmer/My_portfolio`  
**Active branch:** `main` (owner-approved)  
**Current architecture:** Next.js 16 App Router + React 19 + strict TypeScript + Tailwind CSS v4 + ESLint + npm  
**Current phase:** Public portfolio and local-data Blog experience implemented; backend/CMS remain deferred.

## 1. Source of truth
Keep these current:
- `README.md`
- `AI_AGENT_INSTRUCTIONS.md`
- `implementation-plan.md`
- `technical-architecture.md`
- `system-design.md`
- `design-tokens.json`
- `theme-specification.md`
- `component-specification.md`
- `qa-checklist.md`

Do not rely on retired one-time start prompts. Read the persistent instructions and current repository state before editing.

## 2. Current implemented scope
- Next.js App Router home route and shared root layout.
- Dual-theme design system using canonical tokens, CSS variables and persistent theme preference.
- Responsive navigation, mobile drawer and scroll-spy.
- Hero, highlights, About/Education, filterable Skills, Projects case-study dialog, Experience, Blog preview, Contact preview and Footer.
- Blog listing route `/blog`, article route `/blog/[slug]`, search and category filtering.
- Blog engagement interactions currently use browser-local storage; they are not globally persistent.
- Contact form is preview-only and stores local drafts; no message delivery is implemented.
- Next.js Metadata API and Person JSON-LD baseline.

## 3. Approved architecture
- Next.js App Router; Server Components by default.
- Strict TypeScript.
- Tailwind CSS v4 via `@tailwindcss/postcss`.
- ESLint flat config and npm.
- Future backend: Supabase PostgreSQL, Auth, Storage and RLS.
- Future hosting: Vercel.

## 4. Deferred work
1. Supabase schema, migrations, server/browser clients and RLS.
2. Owner-only authentication and authorization.
3. Admin Dashboard.
4. Projects CMS.
5. Blog CMS and persistent engagement.
6. Contact submission, private inbox and server-side delivery.
7. Storage/media management.
8. SEO completion, automated tests, CI/CD and production deployment.

## 5. Asset rules
- Canonical design references retained: `assets/dark-mode-desktop-reference.png`, `assets/dark-mode-mobile-reference.png`, `assets/light-mode-desktop-reference.png`.
- Original owner/source identity images under root `assets/` are retained.
- Active website assets are under `public/images/` and `src/assets/images/`.
- Do not recreate temporary AI Studio screenshots or duplicate reference copies in the repository.
- No dedicated light-mode mobile reference exists.

## 6. Git and safety
- Work on owner-approved `main` using the connected repository workflow.
- Never force-push, reset or rewrite history.
- Do not delete active website assets or canonical references.
- Do not commit secrets. `.env.example` must contain placeholders only.
- Do not let multiple agents edit the same files concurrently.

## 7. Validation
Run `npm run lint`, `npm run typecheck` and `npm run build` in the actual project runtime. Report exact outputs; repository inspection is not a substitute for executing checks.

## 8. Owner confirmations before production
Verify education wording, project roles/descriptions/technologies/URLs, skills, experience wording, contact email, social URLs, production domain, CV and hero-photo approval.
