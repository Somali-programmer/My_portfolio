# Mawliid Portfolio — Dual-Theme AI Specification Pack

This package guides an AI coding agent to build Mawliid Mahamed Abdi's portfolio as **one responsive website with two coordinated themes**:
- **Dark Mode:** Black + Orange — bold, powerful, cinematic.
- **Light Mode:** Soft White + Electric Blue — clean, premium, futuristic.

## Files
- `system-design.md` — product, visual, interaction, responsive and technical specification.
- `design-tokens.json` — canonical machine-readable tokens for both themes.
- `AI_AGENT_INSTRUCTIONS.md` — direct coding-agent rules.
- `theme-specification.md` — theme behavior, palette, CSS variables and persistence.
- `component-specification.md` — layout/component requirements.
- `implementation-plan.md` — phased build plan.
- `qa-checklist.md` — visual, responsive, accessibility and content QA.
- `agent-start-prompt.md` — ready-to-use prompt for the coding agent.
- `assets/` — image references, identity images and visual assets.

## Asset inventory
All image files are stored in the repository-root `assets/` directory:
- `assets/Mawliid.png`
- `assets/logo.jpg`
- `assets/favicon.png`
- `assets/original-picture.png`
- `assets/mawliid-hero-desktop.jpg`
- `assets/mawliid-hero-mobile.jpg`
- `assets/dark-mode-desktop-reference.png`
- `assets/dark-mode-mobile-reference.png`
- `assets/light-mode-desktop-reference.png`
- `assets/desktop-reference.png` — duplicate of the dark desktop reference.
- `assets/mobile-reference.png` — duplicate of the dark mobile reference.

The repository currently does **not** contain `light-mode-mobile-reference.png` or `light-mode-reference-combined.png`. Do not reference those missing files or assume they exist.

## How to use
1. Read `AI_AGENT_INSTRUCTIONS.md` and `agent-start-prompt.md`.
2. Inspect the repository, framework, package manager, scripts and current source files before editing.
3. Study the available references in `assets/`.
4. Confirm owner-approved content, photo, links, skills, project descriptions, CV and domain.
5. Implement in phases and compare both themes at desktop and mobile widths.
6. Run lint, type checks, tests and production build; report results accurately.

## Important
Reference images are visual mockups, not verified content sources. Sample statistics, technology icons, sample copy and mockup people are illustrative. Publish only owner-confirmed facts and use a real owner-approved photo.

## Suggested stack
Next.js App Router, React, TypeScript and Tailwind CSS are preferred only if the current repository has no suitable stack. Use CSS variables for theme switching. Supabase is optional and only needed for a genuine dynamic feature.
