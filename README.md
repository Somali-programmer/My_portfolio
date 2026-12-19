# Mawliid Portfolio — Full-Stack Project

A professional, responsive portfolio for Mawliid Mahamed Abdi. The product is one Next.js application with a public website and a private owner-only CMS dashboard.

## Approved technology stack
- Next.js App Router + React
- TypeScript (strict)
- Tailwind CSS
- Supabase: PostgreSQL, Auth, Storage and Row Level Security (RLS)
- Vercel: Preview and Production hosting
- GitHub: source control, pull requests and deployment integration

## Product scope
**Public:** Home, About, Skills, Projects, project details, Blog, blog details and Contact.

**Admin:** secure login, dashboard overview, project CRUD, blog CRUD, draft/publish, media management and private contact inbox.

Public pages render published content on the server for crawlability. Drafts and contact messages remain private. The initial admin model is one controlled owner account; no public signup.

## Source documents
- `technical-architecture.md` — system, routes, rendering, database, security, SEO and storage architecture.
- `implementation-plan.md` — phased delivery plan and acceptance gates.
- `system-design.md` — product and visual specification.
- `design-tokens.json` — canonical design tokens.
- `theme-specification.md` — theme behavior.
- `component-specification.md` — UI and responsive requirements.
- `AI_AGENT_INSTRUCTIONS.md` — rules for coding agents.
- `agent-start-prompt.md` — implementation kickoff prompt.
- `qa-checklist.md` — verification criteria.
- `assets/` — existing visual references and identity assets.

## Visual identity
One component tree and shared layout with:
- Dark: near-black surfaces and orange accents.
- Light: soft-white surfaces and electric-blue accents.

Theme switching must not alter content, layout geometry or responsive behavior. Use `design-tokens.json` as the visual source of truth.

## Asset inventory
- `assets/Mawliid.png`
- `assets/logo.jpg`
- `assets/favicon.png`
- `assets/original-picture.png`
- `assets/mawliid-hero-desktop.jpg`
- `assets/mawliid-hero-mobile.jpg`
- `assets/dark-mode-desktop-reference.png`
- `assets/dark-mode-mobile-reference.png`
- `assets/light-mode-desktop-reference.png`
- `assets/desktop-reference.png` (duplicate dark desktop reference)
- `assets/mobile-reference.png` (duplicate dark mobile reference)

No dedicated light-mode mobile reference is currently listed. Do not reference missing assets.

## Repository status
The repository is currently documentation/reference-first: no `package.json`, Next.js application entry point or Supabase migration scaffold was found during preflight. The implementation must start by scaffolding the app in `feature/app-foundation`, not by overwriting existing application code.

## Content integrity
Use only owner-confirmed biography, education, skills, project details, roles, dates, links and images. Never invent metrics, testimonials, credentials or employment claims. The approved professional title is **Full-Stack Software Engineer**.
