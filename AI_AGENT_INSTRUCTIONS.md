# AI Coding Agent Instructions — Mawliid Portfolio

## Read before coding
Read `README.md`, `technical-architecture.md`, `implementation-plan.md`, `system-design.md`, `design-tokens.json`, `theme-specification.md`, `component-specification.md`, `qa-checklist.md`, `google-ai-studio-handoff.md`, and `GOOGLE_AI_STUDIO_START_PROMPT.md`.

## Approved stack
- **Next.js App Router** (currently `next` 16.x + React 19)
- **TypeScript** with strict mode
- **Tailwind CSS v4** via `@tailwindcss/postcss`
- **ESLint** (`eslint-config-next`) and **npm** (`package-lock.json`)
- **Planned backend/hosting:** Supabase (PostgreSQL, Auth, Storage, RLS) and Vercel

Do not reintroduce Vite or switch frameworks without explicit owner approval.

## Current product state
The repository now contains a working **Next.js App Router** single-page public portfolio (no Supabase, Admin Dashboard, or live Blog backend yet):
- **Implemented:** Dual-theme shell (`data-theme` + `.dark`), Header with scroll-spy & accessible mobile drawer, Split Hero (`next/image`), Verified Highlights Strip, About & Education + Quote, filterable Skills (`aria-pressed` buttons), Featured Projects with focus-trapped modal (`AccessibleDialog`), Experience & Foundation, Technical Writing outline modal, Preview-Mode Contact Form (`localStorage` draft only), Footer, Metadata API SEO, and verified `Person` JSON-LD.
- **Deferred:** Supabase schema/migrations/RLS, Auth, Storage, Owner Admin Dashboard, Project/Blog CMS CRUD, live Blog & project detail routes, server-side `/api/contact` route, `sitemap.ts`, `robots.ts`, and production deployment.

## Working branch & safe changes
- Owner-approved active branch: **`main`**.
- Do not force-push, reset, or rewrite Git history.
- Do not overwrite or delete original reference documents or assets under root `assets/`.
- Keep Server Components as the default; use `'use client'` only for genuine browser interactions.
- Never claim a message was delivered when the contact form is in preview mode (`localStorage`).

## Security (for future backend phases)
- Use `@supabase/ssr` and `@supabase/supabase-js`.
- Verify session and owner authorization server-side on every admin page and mutation.
- Enable and test RLS on every exposed table.
- No public sign-up initially; provision one controlled owner account.
- Never expose or commit service-role credentials.
- Validate server inputs; contact route requires abuse/rate protection.
- Validate media MIME type, size, and authorization.
- `robots.txt` is not an access-control mechanism.

## SEO & content integrity
Use unique metadata, canonical URLs once `NEXT_PUBLIC_SITE_URL` is confirmed, Open Graph/social metadata, sitemap/robots (in the SEO phase), and accurate JSON-LD only. Never invent or silently alter education credentials, project roles, technologies, live URLs, metrics, or achievements — flag unverified items for owner confirmation.

## Design
- Single shared component tree with Dark (`#0B0D10` / `#FF7900`) and Light (`#F8FAFC` / `#0C24FB`) themes.
- `design-tokens.json` is canonical.
- Use CSS custom properties, root `data-theme`, and `@custom-variant dark (&:where(.dark, .dark *));`.
- Preserve reduced motion, keyboard focus management (including modal focus traps and restore), contrast, and responsive widths.

## Validation workflow
Run and report actual results only:
1. `npm run lint`
2. `npm run typecheck`
3. `npm run build` (use `NODE_ENV=production` if shell forces `NODE_ENV=development`)

## Final report
List changed files, bugs fixed, accessibility improvements, documentation synchronized, actual validation outputs, and remaining owner decisions.
