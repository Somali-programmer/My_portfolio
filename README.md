# Mawliid Portfolio — Dual-Theme AI Specification Pack

This package guides an AI coding agent to build Mawliid Mahamed Abdi's portfolio as **one responsive website with two coordinated themes**:
- **Dark Mode:** Black + Orange — bold, powerful, cinematic.
- **Light Mode:** Soft White + Electric Blue — clean, premium, futuristic.

## Files
- `system-design.md` — complete product and system specification.
- `design-tokens.json` — canonical machine-readable tokens for both themes.
- `AI_AGENT_INSTRUCTIONS.md` — direct coding-agent rules.
- `theme-specification.md` — theme behavior, palette, CSS variables and persistence.
- `component-specification.md` — layout/component requirements.
- `implementation-plan.md` — phased build plan.
- `qa-checklist.md` — visual, responsive, accessibility and content QA.
- `agent-start-prompt.md` — ready-to-use prompt for the coding agent.
- `assets/` — desktop/mobile references for both themes.

## References
- `assets/dark-mode-desktop-reference.png`
- `assets/dark-mode-mobile-reference.png`
- `assets/light-mode-desktop-reference.png`
- `assets/light-mode-mobile-reference.png`
- `assets/light-mode-reference-combined.png`
- Original compatibility references `desktop-reference.png` and `mobile-reference.png` are retained.

## How to use
1. Extract this package.
2. Copy the folder into the root of your website repository or keep it beside the project.
3. Give your coding agent access to the repository and the complete specification folder.
4. Ask it to read `AI_AGENT_INSTRUCTIONS.md` and `agent-start-prompt.md` before coding.
5. Require it to inspect the current codebase before editing.
6. Answer owner-verification questions about skills, projects, links, photo and CV.
7. Ask for phased implementation and visual comparison against all four references.
8. Review factual content before publishing.

## Important
Reference images are visual mockups, not verified content sources. Any sample statistics (for example “3+ years” or “5+ projects”), technology icons, sample copy or mockup people are illustrative. Publish only owner-confirmed facts and use a real owner-approved photo.

## Suggested stack
Next.js App Router, React, TypeScript and Tailwind CSS are preferred if the current repository has no suitable stack. Use CSS variables for theme switching. Supabase is optional and only needed for a genuine dynamic feature.
