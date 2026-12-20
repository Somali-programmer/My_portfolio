import { ArrowRight, GraduationCap, HeartPulse, Monitor } from 'lucide-react';
import { EDUCATION, PROFILE, SKILLS } from '@/data/portfolio';
import { SkillsFilterGrid } from './SkillsFilterGrid';

function EducationIcon({ icon }: { icon: (typeof EDUCATION)[number]['icon'] }) {
  const cls = 'h-4 w-4 text-[var(--color-primary)]';
  switch (icon) {
    case 'graduation':
      return <GraduationCap className={cls} aria-hidden="true" />;
    case 'heart':
      return <HeartPulse className={cls} aria-hidden="true" />;
    case 'monitor':
      return <Monitor className={cls} aria-hidden="true" />;
  }
}

export function AboutAndSkillsSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-10 lg:py-14"
    >
      <div className="portfolio-container">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Column 1: About Me & Education */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span
                className="h-0.5 w-8 rounded-full bg-[var(--color-primary)]"
                aria-hidden="true"
              />
              <h2
                id="about-heading"
                className="text-2xl font-bold tracking-tight text-[var(--color-text)]"
              >
                About Me
              </h2>
            </div>

            <p className="mt-4 max-w-[52ch] text-[15px] leading-relaxed text-[var(--color-text-secondary)]">
              {PROFILE.aboutParagraph}
            </p>

            <ul className="mt-5 space-y-3" aria-label="Education and training">
              {EDUCATION.map((item) => (
                <li key={item.id} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--color-accent-soft)]">
                    <EducationIcon icon={item.icon} />
                  </span>
                  <div className="leading-snug">
                    <p className="text-sm font-semibold text-[var(--color-text)]">
                      {item.qualification}
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)]">
                      {item.institution}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <a
              href="#experience"
              className="theme-transition mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--color-primary)] px-5 py-2 text-sm font-semibold text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white"
            >
              View Experience
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Column 2: Editorial Quote */}
          <div className="flex items-center lg:col-span-3 lg:h-full lg:px-2">
            <figure className="theme-transition w-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-7 lg:py-10">
              <span
                aria-hidden="true"
                className="block font-editorial-quote text-5xl leading-none text-[var(--color-primary)]"
              >
                “
              </span>
              <blockquote className="font-editorial-quote mt-1 text-2xl font-medium italic leading-snug text-[var(--color-text)]">
                {PROFILE.quote}
              </blockquote>
              <span
                aria-hidden="true"
                className="mt-5 block h-1 w-24 rounded-full bg-[var(--color-primary)]"
              />
            </figure>
          </div>

          {/* Column 3: Interactive Skills Grid */}
          <SkillsFilterGrid skills={SKILLS} />
        </div>
      </div>
    </section>
  );
}
