import { EDUCATION, PROFILE, SKILLS } from '@/data/portfolio';
import { AboutMeCard } from './AboutMeCard';
import { SkillsFilterGrid } from './SkillsFilterGrid';

export function AboutAndSkillsSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-6 sm:py-10 lg:py-14"
    >
      <div className="portfolio-container">
        <div className="grid gap-6 sm:gap-10 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Column 1: About Me Card with glowing edge, illustration & expandable education */}
          <AboutMeCard
            aboutParagraph={PROFILE.aboutParagraph}
            education={EDUCATION}
          />

          {/* Column 2: Editorial Quote */}
          <div className="flex items-center lg:col-span-3 lg:h-full lg:px-2">
            <figure className="theme-transition w-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-7 lg:py-10">
              <span
                aria-hidden="true"
                className="block font-editorial-quote text-4xl leading-none text-[var(--color-primary)] sm:text-5xl"
              >
                “
              </span>
              <blockquote className="font-editorial-quote mt-1 text-lg font-medium italic leading-snug text-[var(--color-text)] sm:text-2xl">
                {PROFILE.quote}
              </blockquote>
              <span
                aria-hidden="true"
                className="mt-4 block h-1 w-20 rounded-full bg-[var(--color-primary)] sm:mt-5 sm:w-24"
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
