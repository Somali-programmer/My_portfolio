# QA Checklist

## Visual references
- [ ] Dark desktop compared with `dark-mode-desktop-reference.png`.
- [ ] Dark mobile compared with `dark-mode-mobile-reference.png`.
- [ ] Light desktop compared with `light-mode-desktop-reference.png`.
- [ ] Light mobile compared with `light-mode-mobile-reference.png`.
- [ ] Header, hero, highlights, About, Skills and Projects align consistently.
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

## Content integrity
- [ ] Name and role approved.
- [ ] Education wording approved.
- [ ] Skills confirmed.
- [ ] Project descriptions/roles/links confirmed.
- [ ] Experience dates/wording confirmed.
- [ ] Email/social links verified.
- [ ] No invented metrics, testimonials, credentials or claims.
- [ ] Real owner-approved photo used.

## Accessibility and quality
- [ ] Semantic headings and landmarks.
- [ ] Keyboard navigation and visible focus work.
- [ ] Contrast checked in both themes.
- [ ] Images have appropriate alt text.
- [ ] Reduced motion respected.
- [ ] Forms have labels and validation.
- [ ] Lint, typecheck, tests and production build pass.
