# Mawliid Mahamed Abdi — Portfolio System Design

**Document type:** Product, visual, interaction, responsive and technical specification  
**Status:** Dual-theme implementation specification  
**Primary identity:** Full-Stack Software Engineer  
**Brand concept:** One portfolio, two coordinated visual identities

## 1. Product vision

Build a premium, responsive personal portfolio for **Mawliid Mahamed Abdi** that presents verified professional identity, software-development work, education, technical skills, experience, blogs and contact paths.

The website has two intentionally different but recognizably related themes:
- **Dark Mode:** near-black surfaces with orange accents — bold, powerful, cinematic and technical.
- **Light Mode:** soft-white surfaces with electric-blue accents — clean, premium, modern and futuristic.

These are not two separate websites. They use the **same information architecture, content, component structure, spacing system, typography and layout**. Theme switching changes color tokens, surfaces, borders, shadows, gradients and theme-sensitive effects only. It must not rearrange or replace page content.

Success means a custom premium design, deliberate desktop/mobile layouts, smooth accessible theme switching, verified public claims, and a fast maintainable implementation.

## 2. Brand principles

Professional, confident, thoughtful, modern and technically capable. Use strong hierarchy, generous whitespace, readable typography, purposeful color and restrained depth. Avoid generic templates, excessive glow, decorative clutter and unverified claims.

Use the owner's real approved photograph for the hero. AI-generated mockup people are composition references only and must never be represented as the owner. Use actual project screenshots/logos only after approval. All important text must be real accessible HTML text, not embedded in images.

## 3. Theme palettes

### Dark Mode — Black + Orange
- Page background: `#0B0D10`
- Main surface: `#15191F`
- Elevated surface: `#1B2028`
- Soft surface: `#202630`
- Primary orange: `#FF7900`
- Hover orange: `#E86F00`
- Highlight: `#FF9A32`
- Main text: `#F5F5F5`
- Secondary text: `#B8C0CC`
- Muted text: `#8993A1`
- Border: `#2A303A`
- Strong border: `#414956`

Use orange for primary actions, active navigation, links, small section markers, selected icons and restrained glow. Do not use orange for long body copy or large uninterrupted backgrounds.

### Light Mode — Soft White + Electric Blue
- Page background: `#F8FAFC`
- Main card/surface: `#FFFFFF`
- Soft blue surface: `#EEF1FF`
- Secondary pale surface: `#F1F4FF`
- Primary electric blue: `#0C24FB`
- Hover/active blue: `#081CC7`
- Blue highlight: `#4260FF`
- Main text: `#111827`
- Secondary text: `#475569`
- Muted text: `#64748B`
- Border: `#DCE2F5`
- Strong border: `#BFCBEE`

Use vivid blue for primary actions, active navigation, important links, section markers and selected icons. Use pale blue for soft card backgrounds and selected states. Keep long text dark navy/charcoal for readability. Avoid saturated blue as a large page background.

`design-tokens.json` is the canonical machine-readable source for values. Keep this document and the tokens synchronized.

## 4. Theme switching

- Provide a visible theme toggle in desktop and mobile navigation.
- Support `system`, `light` and `dark` preferences if practical; at minimum support light and dark.
- On first visit, follow OS preference unless the owner specifies a fixed default.
- Persist explicit user selection in `localStorage`.
- Apply the theme before first paint where possible to prevent a flash of the wrong theme.
- Use one root attribute, e.g. `data-theme="dark"` or `data-theme="light"`.
- Use CSS custom properties; do not duplicate the entire page for each theme.
- Theme transition: approximately 250–350ms for colors, backgrounds, borders and shadows. Never animate layout dimensions.
- Respect `prefers-reduced-motion`.
- Toggle must have an accessible name/state and keyboard support.
- Switching theme must not change content, page order, component dimensions, image crop or responsive breakpoints.

## 5. Typography and spacing

Primary font: Inter or metrically similar sans-serif. Optional Playfair Display Italic only for a short approved quote, not core UI labels. Weights: 400, 500, 600, 700, 800. Use responsive `clamp()` headings and body line-height around 1.55–1.75.

Type scale: xs `.75rem`, sm `.875rem`, base `1rem`, lg `1.125rem`, xl `1.25rem`, 2xl `1.5rem`, 3xl `1.875rem`, 4xl `2.25rem`, 5xl `3rem`, 6xl `3.75rem`.

Max content width about `1440px`; page gutter `clamp(1rem, 4vw, 3.5rem)`. Use consistent spacing, card padding and radii. Header target: 4.25rem desktop and 4.5rem mobile. Radius tokens: `.5rem`, `.875rem`, `1.125rem`, `1.5rem`, pill `9999px`.

## 6. Information architecture

Navigation: Home, About, Skills, Projects, Blog, Contact.

Page order:
1. Header/navigation
2. Hero
3. Profile highlights
4. About and education
5. Skills/technology groups
6. Featured projects
7. Experience
8. Blog/technical writing
9. Contact CTA
10. Footer

Single-page anchors are acceptable; blog posts may use separate routes.

## 7. Desktop layout

Use `assets/dark-mode-desktop-reference.png` and `assets/light-mode-desktop-reference.png` as visual guides.

**Header:** horizontal row; brand/name left, navigation center/right, theme toggle and verified social links right. Sticky is optional if it does not obscure content.

**Hero:** two columns on wide screens. Left side contains greeting, full name, role, concise value statement, primary Projects CTA, secondary CV CTA and verified technology badges. Right side uses an owner-approved work photo. Preserve the same crop/composition across themes; adapt overlay treatment for contrast.

**Highlights:** horizontal strip below hero. Show only verified education, specialties or factual metrics. Omit unsupported counts and years.

**About and skills:** balanced two-column row at wide widths. About includes concise biography and verified education. Skills are grouped by confirmed capability.

**Projects:** three-column grid where space permits. Each card has real image, title, factual description and real destination link.

## 8. Mobile layout

Use `assets/dark-mode-mobile-reference.png` and the shared mobile layout and available light desktop reference (there is no dedicated light mobile reference in the repository).

- Mobile-first; support 320px and above without horizontal overflow.
- Compact header with brand/name, theme control and accessible menu button.
- Menu opens as accessible drawer/panel; closes on Escape and after navigation.
- Hero stacks vertically; name and role stay prominent; image remains visible without pushing CTAs too far down.
- Buttons stack/wrap and have minimum 44×44px touch targets.
- Technology badges wrap naturally.
- Highlights use a compact two-column grid.
- About and education stack.
- Skills use two columns on narrow screens, expanding as space allows.
- Projects stack vertically with consistent image ratios.
- Footer remains compact; no fixed controls may cover content.

## 9. Breakpoints

Use existing project conventions if coherent; otherwise: `sm 640px`, `md 768px`, `lg 1024px`, `xl 1280px`, `2xl 1536px`. Adapt navigation, hero, grids, card orientation and spacing intentionally; do not merely scale down desktop.

## 10. Component inventory

`SiteHeader`, `BrandMark`, `DesktopNavigation`, `MobileNavigation`, `ThemeToggle`, `HeroSection`, `SocialLinks`, `PrimaryButton`, `SecondaryButton`, `TechnologyBadge`, `HighlightsStrip`, `SectionHeading`, `AboutSection`, `EducationList`, `SkillsSection`, `SkillCard`, `ProjectGrid`, `ProjectCard`, `ExperienceTimeline`, `BlogPreviewGrid`, `BlogCard`, `ContactSection`, `SiteFooter`.

Keep content separate from presentation. Use typed data for skills, projects, education, experience and posts.

## 11. Content integrity

Known initial content candidates:
- Name: Mawliid Mahamed Abdi.
- Public handle previously used: Somali-programmer.
- Professional target: Full-Stack Developer.
- BSc Computer Science — Haramaya University.
- Public Health — Horn International College.
- Diploma in IT Support Technician Pro — Hurbad Institute of Technology.
- Project examples previously discussed: Shaam Show; Jigjiga Aluminum Co. website; H4H / Hope for the Horn.

Owner must verify exact role wording, education wording, project roles/descriptions/dates/URLs, exact technologies and proficiency, experience duration, contact email, social URLs, CV, domain, and photo approval.

**Never copy mockup-only claims as facts.** Generated references may contain illustrative values such as “3+ years”, “5+ projects”, technology icons or sample copy. Publish only after owner confirmation. Do not invent testimonials, clients, metrics, certifications or URLs.

## 12. Technical architecture

Preferred baseline, subject to existing repository: Next.js App Router, React, TypeScript, Tailwind CSS, CSS custom properties for themes, `next/font`, Vercel if selected, GitHub for version control. Supabase is optional and only justified for dynamic data, authentication, contact submissions or content management. A static portfolio can start with typed local content.

Suggested structure:
```text
src/
  app/ (layout.tsx, page.tsx, globals.css, blog/)
  components/ (layout/, navigation/, theme/, sections/, ui/)
  content/ (profile.ts, education.ts, skills.ts, projects.ts, experience.ts, posts.ts)
  lib/ (metadata.ts, utils.ts)
  types/ (portfolio.ts)
public/ (images/, projects/, icons/)
```

Use one root theme controller/provider and CSS variables. Components must not hard-code theme colors.

## 13. Accessibility, performance and security

Use semantic landmarks and heading order; keyboard-accessible controls; visible focus in both themes; descriptive alt text; no color-only state; contrast checks; reduced motion; labels and validation for forms. Optimize AVIF/WebP images, lazy-load below-fold images and reserve dimensions. Avoid unnecessary icon bundles and client JS. Never expose secrets in client code. Add analytics only with owner approval and suitable privacy notice.

## 14. SEO and discoverability

Use a unique title/description based on verified facts, canonical URL after domain selection, Open Graph metadata, sitemap, robots.txt, and `Person`/`WebSite` structured data only with verified public facts and links. Submit sitemap to Google Search Console and Bing Webmaster Tools after deployment. Indexing does not guarantee AI answers or knowledge-panel inclusion.

## 15. Acceptance criteria

- Both themes match their respective references in hierarchy and mood.
- Same content, page order, component structure and geometry in both themes.
- Theme selection persists and has no visible initial flash.
- Desktop/mobile layouts are intentional and have no horizontal overflow.
- All links work and are real.
- Theme toggle and mobile menu work with keyboard and assistive technology.
- No fake metrics, placeholder claims, invented URLs or unapproved personal imagery.
- Contrast, reduced motion, semantics and forms are checked.
- SEO metadata, sitemap, robots and verified structured data are present.
- Production build and lint/type checks pass.
