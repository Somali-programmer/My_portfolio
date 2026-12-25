# Mawliid Portfolio — Next.js App Router

A responsive dual-theme personal portfolio for **Mawliid Mahamed Abdi**, **Full-Stack Software Engineer**, built with Next.js App Router, React 19, strict TypeScript and Tailwind CSS v4.

## Stack
- Next.js 16 App Router + React 19
- TypeScript strict mode
- Tailwind CSS v4 via `@tailwindcss/postcss`
- ESLint flat config and npm
- Planned: Supabase (PostgreSQL, Auth, Storage, RLS) and Vercel production deployment

## Current status

**Active branch:** `main` (owner-approved)

### Implemented public experience
- Next.js App Router root layout and home route.
- Shared Dark/Light theme system using canonical design tokens, CSS variables, pre-paint theme initialization and persistent theme selection.
- Responsive navigation, mobile menu and scroll-spy.
- Hero, highlights, About/Education, Skills filtering, Projects with case-study dialog, Experience, Blog preview, Contact preview and Footer.
- Dedicated Blog listing at `/blog` and article route at `/blog/[slug]`.
- Blog search/category filtering and client-side engagement preview. Likes, views and comments currently use browser storage; they are not shared server records.
- Contact form is preview-only and stores drafts locally; it does not deliver messages.
- Next.js Metadata API and Person JSON-LD baseline.

### Not implemented yet
- Supabase database schema/migrations, Auth, Storage and RLS.
- Owner-only Admin Dashboard and Projects/Blog CMS.
- Persistent, shared blog engagement and comments.
- Server-side contact submission, message inbox and delivery.
- Project detail routes, production sitemap/robots/canonical configuration, automated test suite and production deployment verification.

## Repository layout
```text
.
├── assets/                       # Three retained design references + original identity/source images
├── public/images/                # Active website images, logo and favicon
├── src/
│   ├── app/                      # App Router: home, blog, blog/[slug], layout and global CSS
│   ├── assets/images/            # Imported project/blog preview covers
│   ├── components/               # Blog, icons, layout, sections, theme and UI
│   ├── data/portfolio.ts         # Typed local preview content
│   ├── services/                 # Local data access/service layer
│   └── types/portfolio.ts       # Domain types
├── README.md
└── project specification documents
```

## Commands
- `npm run dev` — development server
- `npm run lint` — ESLint
- `npm run typecheck` — strict TypeScript check
- `npm run build` — production build
- `npm run start` — production server

Run these commands in the project environment before claiming the corresponding checks pass. Repository inspection alone does not establish build success.

## Project documentation
- `technical-architecture.md` — target full-stack architecture, data model and security design.
- `implementation-plan.md` — current implementation status and phased roadmap.
- `system-design.md` — product and visual design specification.
- `design-tokens.json` — canonical design tokens.
- `theme-specification.md` — theme behavior.
- `component-specification.md` — component and responsive requirements.
- `AI_AGENT_INSTRUCTIONS.md` — persistent rules for coding agents.
- `google-ai-studio-handoff.md` — current handoff and phase gates.
- `qa-checklist.md` — verification checklist.

## Visual identity
One shared component tree and layout:
- Dark: near-black `#0B0D10`, orange `#FF7900`.
- Light: soft white `#F8FAFC`, electric blue `#0C24FB`.

## Content integrity and owner confirmations
The approved title is **Full-Stack Software Engineer**. GitHub: https://github.com/Somali-programmer

Before public launch, confirm exact education wording, skills, project roles/descriptions/technologies/URLs, experience wording, contact email, social links, production domain, CV and public photo approval. Generated project cover images remain preview artwork until approved.

## Asset policy
- Keep the three canonical references: `assets/dark-mode-desktop-reference.png`, `assets/dark-mode-mobile-reference.png`, and `assets/light-mode-desktop-reference.png`.
- Keep original source/identity assets under `assets/`.
- Use `public/images/` and imported files under `src/assets/images/` for active website imagery.
- Temporary AI Studio screenshots and duplicate reference copies are not part of the website runtime and are not retained in the cleaned repository.
- There is no dedicated light-mode mobile reference; assess mobile layout using the shared responsive design and available references.
