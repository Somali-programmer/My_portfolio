# Mawliid Portfolio — Implementation Plan

**Repository:** `Somali-programmer/My_portfolio`  
**Active branch:** `main` (owner-approved)  
**Approved stack:** Next.js App Router, React 19, TypeScript strict, Tailwind CSS v4, Supabase and Vercel  
**Goal:** Evolve the implemented public portfolio into a secure, maintainable full-stack portfolio with an owner-only Admin Dashboard and CMS.

## 0. Current repository baseline

The repository contains a Next.js App Router application; it is no longer documentation-only.

### Implemented
- Next.js root layout and public home route.
- Dark/Light theme system and responsive navigation.
- Hero, highlights, About/Education, Skills, Projects, Experience, Blog preview, Contact preview and Footer.
- Blog listing at `/blog` and article route at `/blog/[slug]`.
- Blog search/category filtering and browser-local engagement preview.
- Metadata API and Person JSON-LD baseline.
- Typed local portfolio data and service modules.

### Known preview limitations
- Portfolio and Blog content are currently local source data, not CMS-managed.
- Blog likes, views and comments use browser storage and are not shared across visitors.
- Contact form stores preview drafts locally; it does not deliver or persist messages on a server.
- Supabase, Admin Dashboard, CMS, server-side contact delivery and production deployment verification are not implemented.
- Automated test suite and CI workflow still need to be established/verified.

## 1. Development rules
- Work on owner-approved `main` unless the owner changes the branch workflow.
- Never force-push, reset or rewrite Git history.
- Use focused commits and inspect diffs before each change.
- Do not let multiple AI agents edit the same files concurrently.
- Keep Server Components as default and add client boundaries only for browser interactions.
- Do not invent personal facts, project metrics, credentials, URLs or achievements.
- Preserve active assets and the three canonical references.

## 2. Actual application structure

```text
assets/                    # Canonical visual references + original identity/source images
public/images/             # Active logo, favicon and hero imagery
src/
  app/                     # Home, Blog listing, Blog article, root layout and CSS
  assets/images/           # Imported project and Blog preview covers
  components/               # Blog, icons, layout, sections, theme and UI
  data/portfolio.ts        # Typed local preview content
  services/                # Local data access modules
  types/portfolio.ts       # Domain types
```

## 3. Phased roadmap and gates

### Phase 1 — Public portfolio and Blog UI
**Status: Implemented; feature-by-feature review remains.**
- Home and portfolio sections.
- Both themes and responsive navigation.
- Projects presentation and case-study modal.
- Blog listing, article route, search and category filtering.
- Contact preview form.
**Gate:** feature-specific visual, functional, responsive and accessibility review.

### Phase 2 — Repository quality baseline
**Status: Documentation and repository cleanup baseline refreshed.**
- Remove verified duplicate references and obsolete one-time prompts.
- Remove temporary AI Studio screenshots only after checking repository references.
- Keep original source assets, canonical design references and active website images.
- Run lint, typecheck and production build in the project runtime.
- Add unit/integration/E2E testing strategy and CI workflow.
**Gate:** clean repository, synchronized docs and recorded real validation results.

### Phase 3 — Supabase foundation
- Create Supabase project and environment configuration.
- Add `@supabase/supabase-js` and `@supabase/ssr`.
- Implement browser/server clients and cookie-based session handling.
- Create SQL migrations for projects, blog posts, contact messages and any required engagement model.
- Enable and test RLS.
**Gate:** anonymous users can read only public published content; private records and mutations are protected.

### Phase 4 — Authentication and authorization
- Provision one owner account; disable public registration.
- Implement login/logout and session refresh.
- Enforce owner authorization on every protected page, Server Action and Route Handler.
**Gate:** unauthenticated and non-owner users cannot access admin data or mutations.

### Phase 5 — Admin Dashboard foundation
- Protected Admin layout and navigation.
- Overview page and operational states.
- Accessible forms, loading, empty and error states.
**Gate:** owner-only dashboard works securely on mobile and desktop.

### Phase 6 — Projects CMS
- Project CRUD, draft/publish, slug validation, featured ordering and image association.
- Public pages query only published projects.
- Revalidate affected routes after mutations.
**Gate:** owner manages projects end-to-end; public visitors cannot mutate or read drafts.

### Phase 7 — Blog CMS
- Article CRUD, draft/publish, categories, slug, excerpt, content, cover and SEO fields.
- Safe Markdown/editor rendering.
- Public Blog routes read published content only.
- Replace browser-local engagement preview with a deliberate, abuse-protected persistence design only if the owner approves likes/comments/views as product features.
**Gate:** owner can publish and edit articles; drafts remain private; public metadata is accurate.

### Phase 8 — Contact workflow
- Server-side validation and abuse/rate protection.
- Persist messages in a private table.
- Owner-only inbox with unread/read/archive states.
- Add delivery provider only after provider and sender identity are confirmed.
**Gate:** messages persist privately and the UI reports truthful submission status.

### Phase 9 — Storage and media management
- Supabase Storage bucket and access policies.
- MIME/size validation, safe filenames and owner-only upload/delete.
- Associate media with projects and Blog posts.
**Gate:** only authorized owner can mutate media; public reads are limited to intended published assets.

### Phase 10 — SEO, QA, CI/CD and deployment
- Canonical URL, metadataBase, Open Graph/Twitter, sitemap and robots.
- Accurate Article/BlogPosting structured data.
- Unit, integration and E2E coverage.
- GitHub Actions checks and Vercel Preview validation.
- Accessibility, responsive, performance and security audits.
**Gate:** checks pass in CI; preview verified; production launch approved by owner.

## 4. Required checks
Run in the real project environment:
- `npm run lint`
- `npm run typecheck`
- `npm run build`
- Relevant automated tests once configured.

Never report a command as passed unless it actually ran and completed successfully.

## 5. Environment and secrets
- Keep local secrets in ignored `.env.local`.
- `.env.example` contains variable names with empty placeholders only.
- Configure Preview and Production environment variables separately.
- Never commit service-role credentials or expose them to client bundles.
- Prefer user-scoped server clients and RLS.

## 6. Explicitly out of scope until approved
Public user accounts, multi-author workflows, payments, newsletter provider, third-party analytics, complex rich-text editing and a separate backend service.
