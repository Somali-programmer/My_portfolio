# Mawliid Portfolio — Next.js App Router Project

A responsive dual-theme personal portfolio for **Mawliid Mahamed Abdi** (**Full-Stack Software Engineer**), implemented with Next.js App Router, React 19, TypeScript strict mode, and Tailwind CSS v4.

## Approved technology stack
- **Next.js 16 App Router** + **React 19** (Server Components by default, minimal Client Components)
- **TypeScript** (strict mode, `@/*` path alias)
- **Tailwind CSS v4** via `@tailwindcss/postcss`
- **ESLint** (`eslint-config-next` flat config) and **npm** (`package-lock.json`)
- **Planned / Deferred:** Supabase (PostgreSQL, Auth, Storage, RLS) and Vercel production deployment

## Current implementation status
**Working branch:** `main` (owner-approved)

### Completed
- Next.js App Router foundation (`output: 'standalone'`, default `next/image` optimization, `next/font/google` for Inter and Playfair Display).
- Dual-theme system using canonical tokens from `design-tokens.json`, root `data-theme` + `.dark` class, `@custom-variant dark`, pre-paint `beforeInteractive` init script, and persistent `ThemeToggle`.
- Public single-page portfolio sections: Header (scroll-spy + accessible mobile drawer), Split Hero, Highlights Strip, About & Education + Editorial Quote, filterable Skills (`aria-pressed` toggle buttons), Featured Projects with focus-trapped case-study modal, Experience & Foundation, Technical Writing outline preview modal, Preview-Mode Contact Form (`localStorage` draft only, never claims delivery), and Footer.
- Metadata API SEO tags and verified `Person` JSON-LD.

### Deferred (not implemented yet)
- Supabase PostgreSQL schema, Auth, Storage, and Row Level Security (RLS).
- Owner-only Admin Dashboard, Project/Blog CRUD CMS, and media uploads.
- Live Blog backend and dedicated `/projects/[slug]` / `/blog/[slug]` sub-routes.
- Server-side `/api/contact` delivery route with rate limiting and abuse protection.
- `sitemap.ts`, `robots.ts`, canonical production `NEXT_PUBLIC_SITE_URL`, and real CV / additional social links.

## Actual project structure
```text
.
├── assets/                          # Original design references & identity imagery (preserved)
├── public/images/                   # Active favicon, logo, and hero portrait (/images/mawliid-hero.png)
├── src/
│   ├── app/
│   │   ├── globals.css              # Tailwind v4 + canonical dual-theme CSS variables
│   │   ├── layout.tsx               # Root layout, Metadata API, next/font, ThemeProvider, JSON-LD
│   │   └── page.tsx                 # Server Component home route
│   ├── assets/images/               # Generated preview covers imported via next/image
│   ├── components/
│   │   ├── icons/BrandIcons.tsx     # Brand mark, social icons, technology glyphs
│   │   ├── layout/                  # PortfolioNavShell, SiteHeader, SiteFooter
│   │   ├── sections/                # Hero, HeroPortrait, Highlights, AboutAndSkills, SkillsFilterGrid, Projects, Experience, Blog, Contact
│   │   ├── theme/                   # ThemeProvider, ThemeToggle
│   │   └── ui/AccessibleDialog.tsx  # Focus-trapped modal with Escape/backdrop close & focus restore
│   ├── data/portfolio.ts            # Typed local preview content
│   └── types/portfolio.ts           # Domain interfaces
├── .env.example                     # Empty variable placeholder (NEXT_PUBLIC_SITE_URL)
├── eslint.config.mjs                # Next.js + TypeScript ESLint flat config
├── next.config.ts                   # Next.js configuration
├── package.json / package-lock.json # npm scripts and lockfile
├── postcss.config.mjs               # Tailwind CSS v4 PostCSS plugin
└── tsconfig.json                    # Strict TypeScript configuration
```

## Scripts
- `npm run dev` — Start Next.js dev server on `0.0.0.0:3000`
- `npm run lint` — Run ESLint (`eslint .`)
- `npm run typecheck` — Run strict TypeScript check (`tsc --noEmit`)
- `npm run build` — Run production Next.js build (set `NODE_ENV=production` if your shell overrides it)
- `npm run start` — Start production Next.js server on `0.0.0.0:3000`

## Source documents
- `technical-architecture.md` — target full-stack system, routes, database, security, SEO and storage architecture.
- `implementation-plan.md` — phased delivery plan and acceptance gates.
- `system-design.md` — product and visual specification.
- `design-tokens.json` — canonical design tokens.
- `theme-specification.md` — theme behavior.
- `component-specification.md` — UI and responsive requirements.
- `AI_AGENT_INSTRUCTIONS.md` — rules for coding agents.
- `google-ai-studio-handoff.md` — active handoff status and phase gates.
- `GOOGLE_AI_STUDIO_START_PROMPT.md` — updated implementation context on `main`.
- `qa-checklist.md` — verification criteria.

## Visual identity
One shared component tree and layout geometry with:
- **Dark:** near-black surfaces (`#0B0D10`) and orange accents (`#FF7900`).
- **Light:** soft-white surfaces (`#F8FAFC`) and electric-blue accents (`#0C24FB`).

## Content integrity & pending owner confirmations
The approved professional title is **Full-Stack Software Engineer**, and GitHub is verified as `https://github.com/Somali-programmer`. Before public launch, the owner must confirm:
- Exact wording of education credentials (Haramaya University, Horn International College, Hurbad Institute of Technology).
- Final project descriptions, roles, technologies, live URLs, and approval/replacement of the 3 generated preview cover images (**Shaam Show**, **Jigjiga Aluminum Co.**, **H4H Solutions**).
- Confirmed skills list and proficiency categories.
- Contact email, LinkedIn/YouTube URLs, production domain, and real CV file (if a Download CV button is desired).
- Public launch approval for the hero photograph (`assets/Mawliid.png` copied to `public/images/mawliid-hero.png`).

Original reference assets remain preserved under root `assets/`. No dedicated light-mode mobile reference exists in the repository.
