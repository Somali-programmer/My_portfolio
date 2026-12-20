import { EXPERIENCE } from '../../data/portfolio';

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-20 py-10 lg:py-14"
    >
      <div className="portfolio-container">
        <div className="flex items-center gap-3">
          <span
            className="h-0.5 w-8 rounded-full bg-[var(--color-primary)]"
            aria-hidden="true"
          />
          <h2
            id="experience-heading"
            className="text-2xl font-bold tracking-tight text-[var(--color-text)] sm:text-3xl"
          >
            Experience & Foundation
          </h2>
        </div>
        <p className="mt-2 max-w-[62ch] text-sm text-[var(--color-text-secondary)]">
          Practical engineering workflows paired with formal computer science education and hands-on IT systems training.
        </p>

        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {EXPERIENCE.map((item, idx) => (
            <article
              key={item.id}
              className="theme-transition flex flex-col rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 hover:border-[var(--color-primary)]"
            >
              <div className="flex items-center justify-between gap-2 text-xs font-medium text-[var(--color-text-muted)]">
                <span className="tabular-nums text-[var(--color-primary)]">
                  0{idx + 1}.
                </span>
                <span>{item.typeLabel}</span>
              </div>

              <h3 className="mt-3 text-base font-bold leading-snug text-[var(--color-text)]">
                {item.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-[var(--color-text-muted)]">
                {item.organization}
              </p>

              <p className="mt-3.5 flex-1 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {item.summary}
              </p>

              <p className="mt-4 border-t border-[var(--color-border)] pt-3.5 text-xs text-[var(--color-text-muted)]">
                {item.focusAreas.join(' · ')}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
