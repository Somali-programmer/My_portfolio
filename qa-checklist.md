# QA Checklist

## Visual references
- [ ] Dark desktop compared with `assets/dark-mode-desktop-reference.png`.
- [ ] Dark mobile compared with `assets/dark-mode-mobile-reference.png`.
- [ ] Light desktop compared with `assets/light-mode-desktop-reference.png`.
- [ ] Light mobile reviewed against the shared responsive layout; no dedicated light mobile reference exists.
- [ ] Header, Hero, highlights, About, Skills, Projects and Blog align consistently.
- [ ] No excessive glow, gradients or decorative clutter.

## Theme behavior
- [ ] Same content/layout in both themes.
- [ ] Dark primary accent is orange; Light primary accent is electric blue.
- [ ] Surfaces, borders, shadows and focus states update correctly.
- [ ] Transition is smooth without resizing elements.
- [ ] Theme persists after refresh and follows system preference initially.
- [ ] No flash of incorrect theme.

## Responsive widths
- [ ] 320px  [ ] 360px  [ ] 375px  [ ] 390px
- [ ] 768px  [ ] 1024px  [ ] 1280px  [ ] 1440px
- [ ] No horizontal overflow.
- [ ] Mobile menu works; touch targets are at least 44×44px.

## Asset integrity
- [ ] Three canonical references exist under root `assets/`.
- [ ] Original source/identity assets under root `assets/` remain intact.
- [ ] Active website images under `public/images/` and `src/assets/images/` resolve correctly.
- [ ] No temporary AI Studio screenshots are imported or referenced by application code.
- [ ] Website uses public URL paths for files in `public/` and imports files from `src/assets/` correctly.

## Content integrity
- [ ] Name and professional title approved.
- [ ] Education wording approved.
- [ ] Skills confirmed.
- [ ] Project descriptions, roles and links confirmed.
- [ ] Experience wording/dates confirmed.
- [ ] Email/social links verified.
- [ ] No invented metrics, testimonials, credentials or claims.
- [ ] Real owner-approved photo used.

## Blog and contact preview behavior
- [ ] Blog listing and article routes render.
- [ ] Search and category filters work.
- [ ] Browser-local engagement is clearly understood as preview-only, not globally persistent.
- [ ] Contact preview does not claim messages are delivered.

## Accessibility and quality
- [ ] Semantic headings and landmarks.
- [ ] Keyboard navigation and visible focus work.
- [ ] Dialog focus trap, Escape close and focus restoration work.
- [ ] Contrast checked in both themes.
- [ ] Images have appropriate alt text.
- [ ] Reduced motion respected.
- [ ] Forms have labels and validation.
- [ ] Lint, typecheck, tests and production build pass in the project runtime.
