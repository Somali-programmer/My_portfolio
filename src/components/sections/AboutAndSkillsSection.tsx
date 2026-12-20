import { useState } from 'react';
import { ArrowRight, GraduationCap, HeartPulse, Monitor } from 'lucide-react';
import { EDUCATION, PROFILE, SKILLS } from '../../data/portfolio';
import type { SkillCategory } from '../../types/portfolio';
import { TechGlyph } from '../icons/BrandIcons';

const FILTER_TABS: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Database' },
  { id: 'tools', label: 'Tools' },
];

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
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('all');

  const filteredSkills =
    activeCategory === 'all'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === activeCategory);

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

          {/* Column 3: Skills Grid */}
          <div id="skills" className="scroll-mt-24 lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span
                  className="h-0.5 w-8 rounded-full bg-[var(--color-primary)]"
                  aria-hidden="true"
                />
                <h2 className="text-2xl font-bold tracking-tight text-[var(--color-text)]">
                  My Skills
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Filter skills by category"
                className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-1"
              >
                {FILTER_TABS.map((tab) => {
                  const isActive = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(tab.id)}
                      className={`theme-transition whitespace-nowrap shrink-0 cursor-pointer rounded-md px-2.5 py-1 text-xs font-medium ${
                        isActive
                          ? 'bg-[var(--color-primary)] text-white'
                          : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-3 xl:grid-cols-5">
              {filteredSkills.map((skill) => (
                <div
                  key={skill.id}
                  className="theme-transition flex flex-col items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-4 text-center hover:-translate-y-0.5 hover:border-[var(--color-primary)]"
                >
                  <TechGlyph glyph={skill.glyph} className="h-7 w-7" />
                  <p className="mt-2.5 text-xs font-semibold text-[var(--color-text)]">
                    {skill.name}
                  </p>
                  <p className="mt-0.5 text-[11px] text-[var(--color-text-muted)]">
                    {skill.role}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
