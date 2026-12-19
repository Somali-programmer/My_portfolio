# Implementation Plan

## Phase 0 — Repository and content audit
Inspect framework, package manager, scripts and assets. Verify public name/role, approved photo, technology list, projects/roles/descriptions/screenshots/URLs, education wording, experience dates, email/social URLs, CV and domain. Never publish mockup-only metrics.

## Phase 1 — Design foundation
Configure fonts and layout. Add tokens from `design-tokens.json`. Implement light/dark CSS variable maps, preference handling and no-flash initialization. Check focus and contrast in both themes.

## Phase 2 — Shared shell
Build header, desktop/mobile navigation, theme toggle, buttons, headings, containers and cards. Confirm the same structure in both themes.

## Phase 3 — Hero and highlights
Implement split desktop hero and stacked mobile hero. Use owner-approved photo. Add verified CTAs, badges and highlights only.

## Phase 4 — Content sections
Build About/education, confirmed skills, featured projects, experience, blog if required, contact and footer.

## Phase 5 — Theme polish
Review every component in both themes. Tune gradients, shadows, borders, icons, active states and image overlays. Use ~320ms transitions and reduced-motion behavior. Confirm no layout shift.

## Phase 6 — SEO and launch
Add metadata, canonical URL, Open Graph, sitemap, robots.txt and verified structured data. Optimize images. Connect Google Search Console and Bing Webmaster Tools after deployment.

## Phase 7 — QA
Test widths 320, 360, 375, 390, 768, 1024, 1280 and 1440px in both themes. Test keyboard, labels, focus, menu, persistence, reduced motion, links/forms. Run lint, typecheck, tests and production build.

## Definition of done
Both themes match references; shared structure; persistent no-flash theme toggle; responsive without overflow; verified facts and links only; accessibility/performance checks complete; production build succeeds.
