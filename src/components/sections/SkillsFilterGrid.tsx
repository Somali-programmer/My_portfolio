'use client';

import { useState } from 'react';
import { Zap } from 'lucide-react';
import type { SkillCategory, SkillItem } from '@/types/portfolio';
import { TechGlyph } from '../icons/BrandIcons';

const FILTER_BUTTONS: { id: SkillCategory; label: string }[] = [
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
    <div id="skills" className="scroll-mt-20 lg:col-span-5">
      <div className="flex flex-wrap items-center justify-between gap-2.5 sm:gap-3">
        <div className="flex items-center gap-2 sm:gap-3">
          <Zap
            className="h-4 w-4 text-[var(--color-primary)] lg:hidden"
            aria-hidden="true"
          />
          <span
            className="hidden h-0.5 w-8 rounded-full bg-[var(--color-primary)] lg:block"
            aria-hidden="true"
          />
          <h2 className="text-lg font-bold tracking-tight text-[var(--color-text)] sm:text-2xl">
            My Skills
          </h2>
        </div>

        <div
          role="group"
          aria-label="Filter skills by category"
          className="inline-flex flex-wrap items-center gap-0.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-0.5 sm:gap-1 sm:p-1"
        >
          {FILTER_BUTTONS.map((button) => {
            const isActive = activeCategory === button.id;
            return (
              <button
                key={button.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(button.id)}
                className={`theme-transition whitespace-nowrap shrink-0 cursor-pointer rounded-md px-2 py-1 text-[11px] font-medium sm:px-2.5 sm:text-xs ${
                  isActive
                    ? 'bg-[var(--color-primary)] text-white'
                    : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)]'
                }`}
              >
                {button.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 5 skills per row on mobile (compact centered tiles), matching reference; desktop tiles unchanged */}
      <div className="mt-3.5 grid grid-cols-5 gap-1.5 sm:mt-5 sm:gap-2.5 lg:grid-cols-3 xl:grid-cols-5">
        {filteredSkills.map((skill) => (
          <div
            key={skill.id}
            className="theme-transition flex min-w-0 flex-col items-center justify-center gap-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-1 py-2 text-center hover:-translate-y-0.5 hover:border-[var(--color-primary)] sm:gap-1.5 sm:rounded-xl sm:px-2 sm:py-2.5 lg:gap-0 lg:px-2.5 lg:py-4"
          >
            <TechGlyph glyph={skill.glyph} className="h-5 w-5 shrink-0 sm:h-6 sm:w-6 lg:h-7 lg:w-7" />
            <div className="w-full min-w-0">
              <p className="truncate text-[9px] font-semibold leading-tight text-[var(--color-text)] sm:text-[11px] lg:mt-2.5 lg:text-xs">
                {skill.name}
              </p>
              <p className="hidden text-[11px] text-[var(--color-text-muted)] lg:mt-0.5 lg:block">
                {skill.role}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
