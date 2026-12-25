# AI Coding Agent Instructions — Mawliid Portfolio

## Read before coding
Read `README.md`, `google-ai-studio-handoff.md`, `implementation-plan.md`, `technical-architecture.md`, `system-design.md`, `design-tokens.json`, `theme-specification.md`, `component-specification.md` and `qa-checklist.md`.

## Approved stack
- Next.js App Router (Next.js 16.x) + React 19
- TypeScript strict mode
- Tailwind CSS v4 via `@tailwindcss/postcss`
- ESLint flat config and npm
- Planned backend/hosting: Supabase (PostgreSQL, Auth, Storage, RLS) and Vercel

Do not reintroduce Vite or switch frameworks without explicit owner approval.

## Current product state
The repository contains a public Next.js portfolio and a local-data Blog experience:
- Implemented: dual-theme shell, navigation/mobile drawer, Hero, highlights, About/Education, Skills filtering, Projects case-study dialog, Experience, Blog listing (`/blog`), article route (`/blog/[slug]`), Blog search/category filtering, client-side engagement preview, preview-mode Contact form and Footer.
- Blog content is local typed data. Likes/views/comments are browser-local preview interactions, not shared server-side engagement.
- Contact submissions are local preview drafts only; never imply delivery.
- Deferred: Supabase, Auth, RLS, Storage, owner Admin Dashboard, Projects/Blog CMS, persistent engagement, server-side contact workflow and production deployment verification.

## Working branch and safe changes
- Owner-approved working branch: `main`.
- Do not force-push, reset or rewrite Git history.
- Preserve canonical reference images and original source/identity assets under root `assets/`.
- Do not delete active assets under `public/images/` or `src/assets/images/` without a verified dependency audit.
- Keep Server Components by default; use `'use client'` only for genuine browser interactions.
- Never claim localStorage preview data is delivered or shared.

## Security rules for backend phases
- Use `@supabase/ssr` and `@supabase/supabase-js`.
- Verify session and owner authorization server-side on every Admin page and mutation.
- Enable and test RLS on every exposed table.
- No public sign-up initially; provision one controlled owner account.
- Never expose or commit service-role credentials.
- Validate server inputs; protect contact submission against abuse/rate spikes.
- Validate media MIME type, size and authorization.
- `robots.txt` is not access control.

## SEO and content integrity
Use unique metadata, canonical URLs only after `NEXT_PUBLIC_SITE_URL` is confirmed, Open Graph/social metadata, sitemap/robots in the SEO phase and accurate JSON-LD. Never invent or silently alter education credentials, project roles, technologies, URLs, metrics or achievements; flag unverified items for owner confirmation.

## Design
- One shared component tree: Dark (`#0B0D10` / `#FF7900`) and Light (`#F8FAFC` / `#0C24FB`).
- `design-tokens.json` is canonical.
- Use CSS variables, root `data-theme` and the existing Tailwind dark custom variant.
- Preserve reduced motion, keyboard focus management, contrast and responsive widths.

## Validation workflow
Run and report actual results only:
1. `npm run lint`
2. `npm run typecheck`
3. `npm run build`

Also run relevant tests when a test suite is added. Do not claim checks passed unless commands completed cleanly.

## Final report
List changed files, behavior changes, documentation synchronized, actual validation outputs and remaining owner decisions.
