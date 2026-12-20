'use client';

import { useState } from 'react';
import type { SkillCategory, SkillItem } from '@/types/portfolio';
import { TechGlyph } from '../icons/BrandIcons';

const FILTER_TABS: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'database', label: 'Database' },
  { id: 'tools', label: 'Tools' },
];

export function SkillsFilterGrid({ skills }: { skills: SkillItem[] }) {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('all');

  const filteredSkills =
    activeCategory === 'all'
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  return (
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
  );
}
