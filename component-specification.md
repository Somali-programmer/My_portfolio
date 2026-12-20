# Component and Layout Specification

## Global shell
Use semantic `header`, `nav`, `main`, `section` and `footer`. Center content in a max-width container around 1440px with consistent responsive gutters and section spacing.

## Header
**Desktop:** brand/name left; Home, About, Skills, Projects, Blog and Contact navigation; theme toggle and verified social links right. Active/hover states must be clear.

**Mobile:** brand/name, theme toggle and menu button with `aria-expanded` and `aria-controls`. Navigation panel must be keyboard accessible, close on Escape and after choosing a link.

## Hero
**Desktop:** two-column split. Left: greeting, name, role, concise description, Projects CTA, CV CTA and verified technology badges. Right: owner-approved photo, ideally the supplied server/networking photo if approved.

**Mobile:** intentional vertical stack. Keep name and role prominent, photo visible but not overwhelming, and CTAs easy to reach. Buttons must be at least 44px high.

Suggested hierarchy: welcome eyebrow; short greeting; Mawliid Mahamed Abdi; Full-Stack Software Engineer; concise verified value statement; View Projects (primary); Download CV (secondary, only if a real CV exists).

## Highlights
Desktop horizontal strip; mobile compact two-column grid. Only verified facts. If metrics are not confirmed, use verified education/specialty labels instead of counts.

## About and education
Short professional summary and exact owner-approved qualification/institution wording.

## Skills
Group by confirmed categories (frontend, backend, database, tools). Only display owner-confirmed technologies and proficiency. Mockup icons are examples, not proof of skills.

## Projects
Each card: real screenshot/logo, project name, factual short description, owner's role, confirmed technology tags, and real live/repository link. Candidate projects requiring owner confirmation: Shaam Show, Jigjiga Aluminum Co. website, H4H / Hope for the Horn.

## Experience
Chronological entries with exact title, organization, dates and responsibilities. Do not imply employment if it was freelance/independent project work.

## Blog
Only published articles with real titles/URLs. If none exist, hide the section or show an owner-approved “Coming soon” state.

## Contact
Use verified email/social links only. A real form needs labels, validation, success/error feedback, spam protection and server-side handling. Do not create fake mailto links.

## Footer
Name, professional role, small navigation, verified social links and appropriate copyright year.
