# Google AI Studio — Phase 1 Start Prompt

You are the implementation agent for the personal portfolio of Mawliid Mahamed Abdi (professional title: **Full-Stack Software Engineer**).

## Repository target
- Repository: `Somali-programmer/My_portfolio`
- Required branch: `feature/app-foundation`
- Never write to or merge into `main`.
- Follow the existing Git history. Do not force-push, rewrite history, or overwrite unrelated work.

## Mandatory preflight — do this before coding
1. Inspect the repository tree and confirm the current branch is exactly `feature/app-foundation`.
2. Read these files completely:
   - `README.md`
   - `google-ai-studio-handoff.md`
   - `AI_AGENT_INSTRUCTIONS.md`
   - `technical-architecture.md`
   - `system-design.md`
   - `implementation-plan.md`
   - `design-tokens.json`
   - `theme-specification.md`
   - `component-specification.md`
   - `qa-checklist.md`
3. Inspect the actual files under `assets/`. Do not infer filenames or copy unverified assets.
4. Check for an existing package manifest, lockfile, framework files, and source code before creating anything.
5. Before changing files, report: confirmed branch, current repository state, the exact files you intend to create/change, and any requirement conflicts. If the branch cannot be confirmed or a conflict blocks safe work, stop and ask for resolution.

## Scope: Phase 1 — Application Foundation ONLY
Implement only a minimal Next.js App Router foundation with TypeScript strict mode and Tailwind CSS. Include:
- A compatible package manifest and exactly one package-manager lockfile.
- Next.js and TypeScript configuration.
- Tailwind/PostCSS configuration appropriate to the selected compatible versions.
- ESLint configuration compatible with the selected Next.js version.
- `src/app/layout.tsx`, `src/app/page.tsx`, and `src/app/globals.css`.
- A minimal, intentional temporary home screen that confirms rendering; do not build the final portfolio design yet.
- `.gitignore` and a safe `.env.example` with empty variable placeholders only.
- A concise developer setup note in README only if required, preserving all existing documentation.

## Strict constraints
- Use mutually compatible current stable package versions and verify them using the available package manager. Do not invent version numbers.
- Do not add Supabase packages or configure Supabase in this phase.
- Do not build the public portfolio pages, theme switcher, CMS, Admin Dashboard, blog, contact workflow, database schema, or production deployment yet.
- Do not copy or move reference assets.
- Do not fabricate biography, skills, metrics, project details, URLs, social links, email addresses, or testimonials.
- Do not add unnecessary dependencies or client-side JavaScript.
- Preserve all existing docs and assets.
- Keep Server Components as the default.
- Do not commit secrets. Keep real local environment files ignored.
- Make small, descriptive commits on `feature/app-foundation` only.

## Validation
Run the actual available commands for dependency installation, lint, TypeScript typecheck, and production build. Report each command and its real result. Never claim a check passed if it was not run successfully. If Google AI Studio cannot run shell commands or cannot commit directly to the connected GitHub branch, say so clearly and provide complete, path-labelled file contents or a patch for the owner to apply; do not claim changes were pushed.

## Stop condition and report
Stop after Phase 1. Do not start Phase 2 without explicit owner approval.

Report:
1. Branch and latest commit SHA (if a commit was actually created).
2. Exact files created/changed.
3. Node.js and package-manager versions.
4. Commands run and outcomes.
5. Warnings and unresolved issues.
6. Confirmation that existing documentation/assets were preserved.
7. Confirmation that Supabase, CMS, blog, contact workflow, and production deployment were not implemented in this phase.

The repository specifications are the source of truth. If they conflict, stop and report the exact conflict rather than guessing.
