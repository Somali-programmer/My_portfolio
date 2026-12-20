# Google AI Studio Implementation Handoff — Mawliid Portfolio

**Repository:** `Somali-programmer/My_portfolio`  
**Active branch:** `main` (owner-approved)  
**Current architecture:** Next.js App Router (`next` 16.5.3) + React 19 + TypeScript (strict) + Tailwind CSS v4 (PostCSS) + ESLint + npm  
**Status:** Public dual-theme portfolio migrated and polished; backend/CMS deferred.

## 1. Source-of-truth documents
Keep these aligned when making changes:
- `README.md`
- `technical-architecture.md`
- `implementation-plan.md`
- `system-design.md`
- `design-tokens.json`
- `theme-specification.md`
- `component-specification.md`
- `qa-checklist.md`
- `AI_AGENT_INSTRUCTIONS.md`
- `GOOGLE_AI_STUDIO_START_PROMPT.md`

Original reference imagery under root `assets/` is preserved intact and must not be deleted or overwritten.

## 2. Approved technology & architecture rules
- Next.js App Router with Server Components by default and minimal `'use client'` islands.
- TypeScript with strict mode (`tsconfig.json`, `@/*` path alias).
- Tailwind CSS v4 via `@tailwindcss/postcss` and `postcss.config.mjs`.
- ESLint flat config (`eslint.config.mjs`) with `eslint-config-next`.
- Single npm lockfile (`package-lock.json`). Do not reintroduce Vite or `bun.lock`.
- Default Next.js Image optimization (`next/image`) enabled — disable only if a verified runtime incompatibility requires it.
- Planned backend/hosting: Supabase (PostgreSQL, Auth, Storage, RLS) and Vercel.

## 3. Completed vs. deferred phases

### Completed
- **Next.js App Router migration:** Replaced the previous Vite + React SPA with Next.js App Router (`src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`).
- **Dual-theme design system:** Exact `design-tokens.json` tokens (Dark `#0B0D10`/`#FF7900`, Light `#F8FAFC`/`#0C24FB`), `@custom-variant dark`, pre-paint `beforeInteractive` script, `suppressHydrationWarning`, and SSR-safe `ThemeProvider` + `ThemeToggle`.
- **Public single-page portfolio UI:** Header with scroll-spy & accessible mobile drawer, Split Hero (`HeroPortrait` with `next/image`), Verified Highlights Strip, About & Education + Quote, filterable Skills (`role="group"` + `aria-pressed`), Featured Projects + focus-trapped modal (`AccessibleDialog`), Experience & Foundation, Technical Writing outline modal, Preview-Mode Contact Form (`localStorage` draft only with explicit error handling and never implying delivery), and Footer.
- **Metadata & baseline SEO:** Next.js Metadata API tags and verified `Person` JSON-LD.

### Deferred (do not start without owner approval)
- **Supabase foundation:** Database schema, migrations, types, Auth, Storage, RLS, and server data helpers.
- **Owner Admin Dashboard & CMS:** Login, overview, project CRUD, blog CRUD, media uploads, and contact inbox.
- **Multi-route expansion & live Blog:** `/projects/[slug]`, `/blog/[slug]`, published article publishing workflow.
- **Live Contact endpoint:** `/api/contact` with server-side validation, spam/rate protection, and persistence.
- **Production SEO & Deployment:** `sitemap.ts`, `robots.ts`, `NEXT_PUBLIC_SITE_URL`, Vercel preview/production setup.

## 4. Actual current project layout
```text
src/
  app/                layout.tsx, page.tsx, globals.css
  assets/images/      Three generated preview project cover images
  components/
    icons/            BrandIcons.tsx
    layout/           PortfolioNavShell.tsx, SiteHeader.tsx, SiteFooter.tsx
    sections/         HeroSection.tsx, HeroPortrait.tsx, HighlightsStrip.tsx,
                      AboutAndSkillsSection.tsx, SkillsFilterGrid.tsx,
                      ProjectsSection.tsx, ExperienceSection.tsx,
                      BlogSection.tsx, ContactSection.tsx
    theme/            ThemeProvider.tsx, ThemeToggle.tsx
    ui/               AccessibleDialog.tsx
  data/portfolio.ts   Typed local preview data
  types/portfolio.ts  TypeScript domain models
public/images/        favicon.png, logo.jpg, mawliid-hero.png
assets/               Original reference images (preserved)
```

## 5. Git and safety contract
- Work directly on the owner-approved connected **`main`** branch (note: sandbox containers without `.git` sync externally).
- Do not force-push, reset, or rewrite Git history.
- Do not delete original docs or reference assets.
- Do not commit secrets; keep `.env.example` placeholder-only (`NEXT_PUBLIC_SITE_URL=`).

## 6. Pending owner confirmations (content integrity)
Before public production launch, verify:
- Education qualification wording and institutions.
- Skills list, roles, and category assignments.
- Project descriptions, roles, technologies, real URLs, and approval/replacement of the three preview cover visuals (**Shaam Show**, **Jigjiga Aluminum Co.**, **H4H Solutions**).
- Experience entries (independent practice and academic/technical training wording).
- Verified contact email, social links (LinkedIn/YouTube), real CV PDF, and production domain.
- Public use of `public/images/mawliid-hero.png` (copied from `assets/Mawliid.png`).

## 7. Security rules for upcoming backend phases
- Use `@supabase/ssr` and `@supabase/supabase-js`.
- Enforce server-side session & owner authorization on every admin page and mutation.
- Enable and test RLS on every exposed table; no public sign-up initially.
- Never expose service-role keys to browser bundles.
- Validate server inputs, rate-limit contact submissions, and enforce upload MIME/size checks.
