# AI Coding Agent Instructions — Mawliid Portfolio

You are implementing the personal portfolio of **Mawliid Mahamed Abdi**.

## Read before coding
Read in order: `README.md`, `system-design.md`, `design-tokens.json`, `theme-specification.md`, `component-specification.md`, `implementation-plan.md`, `qa-checklist.md` and `agent-start-prompt.md`.

All repository image assets are stored in `assets/`. Use the exact filenames listed in `README.md`; do not assume that a reference image exists unless it appears in the asset inventory.

## Non-negotiable product rule
Build **one website with two coordinated themes**, not two separate designs:
- Dark: near-black + orange.
- Light: soft white + electric blue.

The themes share content, component tree, page order, typography, layout geometry and responsive behavior. Only theme tokens and theme-sensitive visual effects change.

## Before editing
1. Inspect repository, framework, package manager, scripts, components and assets.
2. Do not replace working configuration without a clear reason.
3. Report current stack and a short implementation plan.
4. Identify missing owner-confirmed content: photo, exact skills, project links, contact details, CV, experience dates and domain.
5. Never invent facts.

## Asset path rules
- Repository design/reference assets live in `assets/` at the repository root.
- In Markdown documentation, reference them as `assets/<exact-filename>`.
- If an asset is copied into a website's `public/` directory, use the corresponding public URL path (for example, `/images/<filename>`) only after confirming the copy exists.
- Do not refer to non-existent files such as `light-mode-mobile-reference.png` or `light-mode-reference-combined.png`; they are not currently in the repository.
- Available assets: `Mawliid.png`, `logo.jpg`, `favicon.png`, `original-picture.png`, `mawliid-hero-desktop.jpg`, `mawliid-hero-mobile.jpg`, `dark-mode-desktop-reference.png`, `dark-mode-mobile-reference.png`, `light-mode-desktop-reference.png`, `desktop-reference.png`, and `mobile-reference.png`.
- `desktop-reference.png` duplicates the dark desktop reference; `mobile-reference.png` duplicates the dark mobile reference. Treat the specifically named dark-mode files as canonical.
- Do not assume which personal photo is approved for the live hero. Ask the owner or use only a photo explicitly approved for that purpose.

## Design rules
- `design-tokens.json` is the source of truth.
- Implement CSS custom properties using one root `data-theme` attribute.
- Avoid hard-coded theme hex values in individual components.
- Use the same component tree for both themes.
- Theme switch must be smooth (~320ms) without layout shift.
- Persist explicit user choice; use system preference on first visit if none is saved.
- Prevent flash of the wrong theme on initial load.
- Respect `prefers-reduced-motion`.
- Light primary accent is `#0C24FB`; supporting pale-blue surfaces should keep the design comfortable.
- Dark primary accent is `#FF7900`.
- Do not mix orange as the Light Mode primary accent or electric blue as the Dark Mode primary accent.

## Content integrity
Do not invent biography, years of experience, project counts, technology proficiency, testimonials, awards, client claims, email addresses, URLs or credentials. Mockup text/numbers are illustrative. “3+ years” and “5+ projects” must not be published unless confirmed. Technology icons are examples only. Use an owner-approved real photo, never an AI-generated mockup person as the owner.

## Preferred technical baseline
Use Next.js App Router, React, TypeScript and Tailwind CSS if no suitable stack already exists. Use CSS variables for themes. Supabase is optional and only for a real dynamic requirement. Preserve compatibility with the existing repository.

## Implementation sequence
1. Repository inspection and content audit.
2. Theme tokens and no-flash theme initialization.
3. Global typography, layout and responsive foundations.
4. Shared header, navigation, buttons, cards and headings.
5. Hero and highlights.
6. About, education and skills.
7. Projects and experience.
8. Blog, contact and footer.
9. SEO, metadata, sitemap, robots and verified structured data.
10. Test both themes at required viewport widths; run lint, typecheck and production build.

## Required tests
- Theme toggle works with mouse, keyboard and touch.
- Theme selection persists after refresh.
- Initial theme does not flash incorrectly.
- Both themes have sufficient contrast.
- No horizontal overflow at 320, 360, 375, 390, 768, 1024 and 1440px.
- Mobile navigation opens/closes, supports Escape and announces state.
- All links lead to real destinations.
- Reduced-motion preference is respected.
- No fabricated content remains.
- Lint/type checks/build pass, or report exactly what could not run.

## Final report
Provide implemented sections and theme behavior, changed files, local run commands, lint/type/test/build results, and unresolved owner questions.
