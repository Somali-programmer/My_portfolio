# Repository Implementation Plan

**Repository:** `Somali-programmer/My_portfolio`  
**Branch:** `main` (documentation baseline only)  
**Approved stack:** Next.js App Router, TypeScript, Tailwind CSS, Supabase, Vercel  
**Scope:** Public portfolio + full Supabase CMS/Admin Dashboard + Blog

## 0. Current repository status
The repository currently contains the design/specification pack and `assets/` references. It does not yet have an established application scaffold or package manifest. Do not assume an existing framework or overwrite application code. First inspect the repository tree, then scaffold the application in a reviewed feature branch.

## 1. Branch and commit workflow
- Keep `main` production-ready.
- Create `feature/app-foundation`, then focused branches such as `feature/theme-system`, `feature/public-pages`, `feature/supabase-auth`, `feature/cms-projects`, `feature/cms-blog`, `feature/contact-form` and `feature/seo`.
- Use small commits with descriptive messages.
- Open PRs to `main`; review build, lint, typecheck, tests, security and Vercel preview before merge.
- Do not let multiple AI tools edit the same files concurrently.
- Keep these documents as shared source of truth for ChatGPT, Claude and Google AI Studio.

## 2. Planned repository structure

```text
my_portfolio/
├── assets/                         # Existing design/reference assets
├── public/
│   ├── images/                     # Approved production images only
│   ├── fonts/
│   └── favicon.ico
├── src/
│   ├── app/
│   │   ├── (public)/
│   │   │   ├── page.tsx
│   │   │   ├── about/page.tsx
│   │   │   ├── skills/page.tsx
│   │   │   ├── projects/page.tsx
│   │   │   ├── projects/[slug]/page.tsx
│   │   │   ├── blog/page.tsx
│   │   │   ├── blog/[slug]/page.tsx
│   │   │   └── contact/page.tsx
│   │   ├── admin/
│   │   │   ├── login/page.tsx
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── projects/
│   │   │   ├── blog/
│   │   │   ├── messages/
│   │   │   └── media/
│   │   ├── api/contact/route.ts
│   │   ├── sitemap.ts
│   │   ├── robots.ts
│   │   ├── layout.tsx
│   │   └── globals.css
│   ├── components/{ui,layout,sections,projects,blog,admin}/
│   ├── lib/{supabase,data,validation,seo,security}/
│   ├── hooks/
│   ├── types/
│   └── config/
├── supabase/migrations/
├── tests/{unit,integration,e2e}/
├── .env.example
├── .gitignore
├── package.json
└── README.md
```

## 3. Phased implementation

### Phase 0 — Preflight and content audit
- Confirm repository is documentation-first; inspect GitHub tree before scaffolding.
- Confirm package manager and supported Node.js runtime.
- Confirm public domain, owner-approved hero photo, CV, email, social URLs and exact biography.
- Confirm factual project details and links for JAC, AllaaHub, Shaam Show and other approved projects.
- Create issues and acceptance criteria.
**Gate:** no invented content; scaffold plan approved.

### Phase 1 — Application foundation
- Scaffold current stable Next.js App Router with TypeScript and Tailwind CSS.
- Configure strict TypeScript, linting and formatting.
- Configure path aliases, fonts, global layout and error/not-found boundaries.
- Add scripts: dev, build, start, lint, typecheck and test.
- Copy only approved production images from root `assets/` into `public/images/`; keep design reference mockups in `assets/`.
**Gate:** clean install, lint, typecheck and production build.

### Phase 2 — Design system and themes
- Translate `design-tokens.json` into CSS custom properties.
- Implement shared design primitives and responsive container.
- Add accessible system/light/dark theme preference and no-flash initialization.
- Implement shared header, mobile navigation, footer, buttons, cards and typography.
- Compare both themes against available reference images.
**Gate:** both themes coherent, same content/layout, no flash or layout shift.

### Phase 3 — Public website
- Implement Home, About, Skills, Projects and Contact.
- Build project listing and detail routes with stable slugs.
- Use Server Components and server-side data access.
- Use verified facts, images, skills and links only.
- Add loading, empty, error and not-found states.
**Gate:** responsive public pages with crawlable content and functional links.

### Phase 4 — Supabase foundation and security
- Create Supabase project and configure local, preview and production environment variables.
- Install `@supabase/supabase-js` and `@supabase/ssr`.
- Implement browser/server clients and cookie-based session handling.
- Add SQL migrations for `projects`, `blog_posts` and `contact_messages`.
- Enable and test RLS policies.
- Create media storage bucket and policies.
- Provision one owner account; disable public sign-up.
**Gate:** anon cannot read drafts/private messages or mutate CMS; owner can perform authorized operations.

### Phase 5 — Admin dashboard and Projects CMS
- Build login/logout and protected admin layout.
- Add dashboard overview.
- Implement project create/read/update/delete, draft/publish, featured ordering, slug validation and image upload.
- Revalidate project routes after successful changes.
- Add confirmation for destructive actions and useful form errors.
**Gate:** owner manages projects end-to-end; public sees published projects only.

### Phase 6 — Blog CMS
- Implement blog post CRUD, draft/publish, slug, excerpt, body, cover image and SEO fields.
- Add public blog index and post detail pages.
- Generate per-post metadata and accurate BlogPosting JSON-LD.
- Revalidate listing/detail pages after publish or edit.
- Ensure drafts are not accessible publicly.
**Gate:** owner publishes and updates articles; public pages have stable URLs and metadata.

### Phase 7 — Contact workflow
- Build accessible contact form with server-side schema validation.
- Add abuse/rate protection, safe response messages and spam controls.
- Store messages in `contact_messages`.
- Show messages in owner-only admin with unread/read/archive status.
- Ensure messages are never exposed through public queries.
**Gate:** valid messages persist; invalid/spam requests are rejected; messages remain private.

### Phase 8 — SEO and performance
- Add metadataBase, title template, canonical metadata and Open Graph/Twitter cards.
- Implement sitemap and robots routes; include published content only.
- Add truthful Person, BlogPosting and BreadcrumbList JSON-LD where appropriate.
- Optimize images, fonts, caching and client bundle size.
- Validate semantic HTML, headings, internal links and alt text.
- Connect Google Search Console after production domain verification.
**Gate:** metadata and sitemap verified; private/draft URLs excluded; performance issues addressed.

### Phase 9 — QA, security and deployment
- Unit tests for validation, slug helpers and content utilities.
- Integration tests for data access, authorization and RLS.
- E2E tests for navigation, theme, contact, login, project CRUD and blog publishing.
- Test widths 320, 360, 375, 390, 768, 1024, 1280 and 1440px.
- Test keyboard, focus, contrast and reduced motion.
- Connect GitHub to Vercel; configure Preview and Production environment variables separately.
- Verify preview deployment before production release.
- Confirm HTTPS, domain, redirects, sitemap, robots and production logs.
**Gate:** no critical security or functional bugs; CI checks and production build pass.

## 4. Quality gates and CI
For every PR: install dependencies using the committed lockfile; run lint, TypeScript typecheck, unit/integration tests and production build; review Vercel Preview; inspect changed files and security-sensitive code. Never mark a test as passed unless it actually ran and passed.

## 5. Environment management
- `.env.local` is local-only and ignored by Git.
- `.env.example` contains variable names and empty placeholders only.
- Configure Preview and Production secrets independently in Vercel.
- Never paste secrets into prompts, commits, screenshots or logs.
- Prefer anon/public key with RLS for normal user-scoped requests.
- Service-role credentials are server-only and should be avoided unless a specific trusted operation requires them.

## 6. Out of scope unless separately approved
- Public user accounts or multi-author roles.
- Payments, newsletter provider, analytics platform and comments.
- Complex rich-text editor beyond a safe Markdown/content editor.
- Separate backend service.
- Framer as a second editor for the same codebase.

## 7. Definition of done
The public website is fast, accessible, responsive and SEO-ready; both themes work consistently; the owner can securely manage projects and blog posts; contact messages are private; media upload policies are enforced; RLS and server authorization are tested; GitHub PR checks pass; Vercel preview and production deployments are verified.
