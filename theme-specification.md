# Theme Specification

## Principle
Switching theme should visually transform the site while keeping it the same website. Content and layout must not jump, reorder or resize.

## Dark Mode
**Mood:** Bold, powerful, cinematic, technical. Use charcoal surfaces, orange primary actions, warm highlights, white text and cool-gray secondary text. Orange is for buttons, active navigation, small markers, selected icons and restrained glow. Avoid large orange panels, orange paragraphs and excessive effects.

## Light Mode
**Mood:** Clean, premium, elegant, futuristic. Use soft-white page background, white cards, electric-blue primary actions, pale-blue supporting surfaces, deep navy headings, slate body text and subtle cool shadows. Avoid saturated blue page backgrounds, blue paragraphs and heavy shadows.

## Shared elements
Same header content/height, hero content and image crop, section order/spacing, card dimensions, font family/weights, button labels, component hierarchy and breakpoints.

## CSS variable example
```css
:root,
[data-theme="light"] {
  color-scheme: light;
  --color-bg: #F8FAFC;
  --color-surface: #FFFFFF;
  --color-surface-soft: #EEF1FF;
  --color-primary: #0C24FB;
  --color-primary-hover: #081CC7;
  --color-accent: #4260FF;
  --color-text: #111827;
  --color-text-secondary: #475569;
  --color-text-muted: #64748B;
  --color-border: #DCE2F5;
  --color-focus: #4260FF;
}
[data-theme="dark"] {
  color-scheme: dark;
  --color-bg: #0B0D10;
  --color-surface: #15191F;
  --color-surface-soft: #202630;
  --color-primary: #FF7900;
  --color-primary-hover: #E86F00;
  --color-accent: #FF9A32;
  --color-text: #F5F5F5;
  --color-text-secondary: #B8C0CC;
  --color-text-muted: #8993A1;
  --color-border: #2A303A;
  --color-focus: #FF9A32;
}
```
Adapt selectors to the project; do not duplicate existing tokens unnecessarily.

## Theme preference logic
1. Read saved explicit preference.
2. If none exists, use OS `prefers-color-scheme`.
3. Set `data-theme` before paint where possible.
4. On toggle, update root attribute and persist choice.
5. Avoid server/client hydration mismatch and visible theme flash.
6. Expose current state accessibly.

## Motion
Use about 320ms for color/background/border/shadow transitions. Never animate layout dimensions. Respect `prefers-reduced-motion` by disabling nonessential transitions and animations.

## QA
Compare the same viewport in both modes. Confirm no layout shift; readable text; visible cards/borders; distinguishable buttons; visible focus; appropriate image treatment; and reduced-motion support.
