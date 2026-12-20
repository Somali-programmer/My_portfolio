# Google AI Studio — Active Portfolio Context

You are working on the personal portfolio of **Mawliid Mahamed Abdi** (approved professional title: **Full-Stack Software Engineer**).

## Repository & branch
- Repository: `Somali-programmer/My_portfolio`
- Owner-approved active branch: **`main`**
- Do not force-push, reset, or rewrite Git history.

## Current state (Next.js App Router implemented)
The project has already been migrated from the earlier Vite SPA into **Next.js App Router** (`next` 16.5.3, React 19, TypeScript strict mode, Tailwind CSS v4 via `@tailwindcss/postcss`, ESLint flat config, npm + `package-lock.json`).

### Currently implemented
- Root App Router shell (`src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`) with `next/font/google` (Inter + Playfair Display; no local font files in repo), Metadata API, verified `Person` JSON-LD, and pre-paint no-flash theme initialization.
- Dual-theme system matching `design-tokens.json`: **Dark (`#0B0D10` / `#FF7900`)** and **Light (`#F8FAFC` / `#0C24FB`)**, `@custom-variant dark`, and accessible `ThemeToggle`.
- Public single-page portfolio sections with Server Components by default and minimal `'use client'` islands:
  - Header with scroll-spy and accessible mobile drawer
  - Split Hero using `next/image` with fallback container
  - Verified Highlights Strip (no fabricated numeric metrics)
  - About, Education & Editorial Quote
  - Filterable Skills (`role="group"` + `aria-pressed` toggle buttons)
  - Featured Projects with focus-trapped case-study modal (`AccessibleDialog`)
  - Experience & Foundation
  - Technical Writing outline modal (`Coming Soon` topics)
  - Preview-Mode Contact Form (`localStorage` draft only, truthful error/preview feedback, never claims delivery)
  - Footer
- All original reference docs and imagery under root `assets/` are preserved untouched.

### Deferred phases (do not add without owner approval)
- Supabase PostgreSQL, Auth, Storage, and Row Level Security (RLS).
- Owner-only Admin Dashboard, Project/Blog CMS CRUD, and media uploads.
- Live Blog backend and dedicated `/projects/[slug]` / `/blog/[slug]` routes.
- Server-side `/api/contact` endpoint with validation and rate limiting.
- `sitemap.ts`, `robots.ts`, canonical `NEXT_PUBLIC_SITE_URL`, Vercel production setup, real CV, and additional social/email links.

## Working rules
1. Read `README.md`, `AI_AGENT_INSTRUCTIONS.md`, `google-ai-studio-handoff.md`, `technical-architecture.md`, and `design-tokens.json` before modifying code.
2. Do not reintroduce Vite, `bun.lock`, or a separate backend.
3. Preserve both visual themes, canonical design tokens, accessibility (keyboard focus management, contrast, reduced motion), and responsive layouts.
4. Never invent or silently alter education credentials, project roles, technologies, URLs, metrics, testimonials, or achievements — flag unverified items for owner confirmation.
5. Keep preview-only behaviors clearly labeled (never imply localStorage drafts are delivered).
6. Run and report actual results for:
   - `npm run lint`
   - `npm run typecheck`
   - `npm run build` (with `NODE_ENV=production` if the container shell overrides `NODE_ENV`)
7. Do not claim any check passed unless its command completed cleanly.
