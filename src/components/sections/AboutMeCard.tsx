'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  ArrowRight,
  ChevronUp,
  GraduationCap,
  HeartPulse,
  Monitor,
} from 'lucide-react';
import type { EducationItem } from '@/types/portfolio';

function EducationIcon({ icon }: { icon: EducationItem['icon'] }) {
  const cls = 'h-3.5 w-3.5 text-[var(--color-primary)] sm:h-4 sm:w-4';
  switch (icon) {
    case 'graduation':
      return <GraduationCap className={cls} aria-hidden="true" />;
    case 'heart':
      return <HeartPulse className={cls} aria-hidden="true" />;
    case 'monitor':
      return <Monitor className={cls} aria-hidden="true" />;
  }
}

function SolidUserIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="7.5" r="4.25" />
      <path d="M4.5 19.75c0-3.5 3.36-5.75 7.5-5.75s7.5 2.25 7.5 5.75a.75.75 0 0 1-.75.75H5.25a.75.75 0 0 1-.75-.75Z" />
    </svg>
  );
}

interface AboutMeCardProps {
  aboutParagraph: string;
  education: EducationItem[];
}

function getCollapsedPreview(text: string, maxChars = 122): string {
  if (text.length <= maxChars) return text;
  const sliced = text.slice(0, maxChars);
  const lastSpace = sliced.lastIndexOf(' ');
  const trimmed = lastSpace > 0 ? sliced.slice(0, lastSpace) : sliced;
  return `${trimmed.replace(/[\s,.;:]+$/, '')}…`;
}

export function AboutMeCard({ aboutParagraph, education }: AboutMeCardProps) {
  const [expanded, setExpanded] = useState(false);
  const displayParagraph = expanded
    ? aboutParagraph
    : getCollapsedPreview(aboutParagraph);

  return (
    <div
      className="theme-transition relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 pl-5 sm:p-6 sm:pl-7 lg:col-span-4"
      style={{ boxShadow: 'var(--shadow-card)' }}
    >
      {/* Clean solid accent left vertical line (no glow) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-20 w-[4px] bg-[var(--color-primary)] sm:w-[5px]"
      />

      {/* Theme-matched graduation cap images (orange in dark mode, blue in light mode) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 overflow-hidden transition-opacity duration-300 ${
          expanded
            ? 'w-[75%] opacity-15 sm:w-[65%]'
            : 'w-[58%] opacity-100 sm:w-[56%] lg:w-[58%]'
        }`}
      >
        <Image
          src="/images/orange-graduation-cap.png"
          alt=""
          fill
          sizes="(max-width: 640px) 60vw, (max-width: 1024px) 55vw, 340px"
          className="hidden object-cover object-[58%_50%] dark:block"
        />
        <Image
          src="/images/blue-graduation-cap.png"
          alt=""
          fill
          sizes="(max-width: 640px) 60vw, (max-width: 1024px) 55vw, 340px"
          className="block object-cover object-[58%_50%] dark:hidden"
        />
        {/* Smooth left-edge blend into card surface */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, var(--color-surface) 0%, color-mix(in srgb, var(--color-surface) 88%, transparent) 18%, transparent 58%)',
          }}
        />
      </div>

      {/* Content */}
      <div className={`relative z-10 ${expanded ? 'w-full' : 'max-w-[66%] sm:max-w-[62%] lg:max-w-[62%]'}`}>
        <div className="flex items-center gap-2 sm:gap-2.5">
          <SolidUserIcon className="h-5 w-5 shrink-0 text-[var(--color-primary)] sm:h-6 sm:w-6" />
          <h2
            id="about-heading"
            className="text-lg font-bold tracking-tight text-[var(--color-text)] sm:text-2xl"
          >
            About Me
          </h2>
        </div>

        <p className="mt-2.5 text-xs leading-relaxed text-[var(--color-text-secondary)] sm:mt-3.5 sm:text-sm">
          {displayParagraph}
        </p>

        {/* Education list hidden until Read More is clicked */}
        {expanded && (
          <ul
            id="education-details"
            className="mt-4 space-y-2.5 border-t border-[var(--color-border)] pt-3.5"
            aria-label="Education and training"
          >
            {education.map((item) => (
              <li key={item.id} className="flex items-start gap-2.5">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--color-accent-soft)]">
                  <EducationIcon icon={item.icon} />
                </span>
                <div className="leading-snug">
                  <p className="text-xs font-semibold text-[var(--color-text)] sm:text-[13px]">
                    {item.qualification}
                  </p>
                  <p className="text-[11px] text-[var(--color-text-muted)] sm:text-xs">
                    {item.institution}
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-[var(--color-text-secondary)]">
                    {item.focus}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        )}

        <button
          type="button"
          aria-expanded={expanded}
          aria-controls="education-details"
          onClick={() => setExpanded((prev) => !prev)}
          className="theme-transition mt-4 inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[var(--color-primary)] bg-[var(--color-surface)]/80 px-4 py-1.5 text-xs font-semibold text-[var(--color-primary)] backdrop-blur-sm hover:bg-[var(--color-primary)] hover:text-white sm:mt-5 sm:min-h-[42px] sm:gap-2 sm:px-5 sm:text-sm"
        >
          {expanded ? (
            <>
              Show Less
              <ChevronUp className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            </>
          ) : (
            <>
              Read More
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
