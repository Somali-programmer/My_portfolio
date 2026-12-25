import { Briefcase } from 'lucide-react';
import type { ExperienceItem } from '@/types/portfolio';

interface ExperienceSectionProps {
  items: ExperienceItem[];
}

export function ExperienceSection({ items }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-20 py-7 lg:py-14"
    >
      <div className="portfolio-container">
        <div className="flex items-center gap-2 sm:gap-2.5">
          <Briefcase
            className="h-4 w-4 shrink-0 text-[var(--color-primary)] sm:h-5 sm:w-5 lg:h-6 lg:w-6"
            aria-hidden="true"
          />
          <h2
            id="experience-heading"
            className="text-lg font-bold tracking-tight text-[var(--color-text)] sm:text-2xl lg:text-3xl"
          >
            My Experience &amp; Recommendations
          </h2>
        </div>
        <p className="mt-1.5 max-w-[62ch] text-xs leading-relaxed text-[var(--color-text-secondary)] sm:mt-2 sm:text-sm">
          Practical engineering workflows paired with formal computer science education and hands-on IT systems training.
        </p>

        {items.length > 0 ? (
          <div className="mt-5 grid gap-3.5 sm:mt-7 sm:gap-5 md:grid-cols-3">
            {items.map((item, idx) => (
              <article
                key={item.id}
                className="theme-transition flex flex-col rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 hover:border-[var(--color-primary)] sm:p-6"
              >
                <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[var(--color-text-muted)] sm:text-xs">
                  <span className="tabular-nums text-[var(--color-primary)]">
                    0{idx + 1}.
                  </span>
                  <span>{item.typeLabel}</span>
                </div>

                <h3 className="mt-2.5 text-sm font-bold leading-snug text-[var(--color-text)] sm:mt-3 sm:text-base">
                  {item.title}
                </h3>
                <p className="mt-0.5 text-[11px] font-medium text-[var(--color-text-muted)] sm:mt-1 sm:text-xs">
                  {item.organization}
                </p>

                <p className="mt-2.5 flex-1 text-xs leading-relaxed text-[var(--color-text-secondary)] sm:mt-3.5 sm:text-sm">
                  {item.summary}
                </p>

                <p className="mt-3 border-t border-[var(--color-border)] pt-2.5 text-[11px] text-[var(--color-text-muted)] sm:mt-4 sm:pt-3.5 sm:text-xs">
                  {item.focusAreas.join(' · ')}
                </p>
              </article>
            ))}
          </div>
        ) : (
          <p className="mt-5 rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-10 text-center text-xs text-[var(--color-text-muted)] sm:mt-7 sm:text-sm">
            No experience entries published yet.
          </p>
        )}
      </div>
    </section>
  );
}
