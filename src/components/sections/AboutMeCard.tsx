'use client';

import { useState } from 'react';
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

function GraduationBooksArtwork() {
  return (
    <svg
      viewBox="0 0 220 190"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full select-none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="aboutCapGlow" cx="56%" cy="62%" r="48%">
          <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0.65" />
          <stop offset="50%" stopColor="var(--color-primary)" stopOpacity="0.18" />
          <stop offset="100%" stopColor="var(--color-primary)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="streakGrad" x1="0%" y1="100%" x2="88%" y2="30%">
          <stop offset="0%" stopColor="var(--color-primary)" stopOpacity="0" />
          <stop offset="55%" stopColor="var(--color-primary)" stopOpacity="0.7" />
          <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="capTopGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#3B3D45" />
          <stop offset="100%" stopColor="#121317" />
        </linearGradient>
        <linearGradient id="capBaseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#262830" />
          <stop offset="65%" stopColor="#14151A" />
          <stop offset="100%" stopColor="#2E2622" />
        </linearGradient>
        <linearGradient id="bookCoverTop" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--color-primary)" />
          <stop offset="60%" stopColor="var(--color-accent)" />
          <stop offset="100%" stopColor="#1B1C22" />
        </linearGradient>
        <linearGradient id="bookCoverBottom" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#18191E" />
          <stop offset="70%" stopColor="var(--color-primary)" />
          <stop offset="100%" stopColor="var(--color-accent)" />
        </linearGradient>
        <linearGradient id="bookPages" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F1F5F9" />
          <stop offset="50%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
        <filter id="glowBlur" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Ambient orange/blue glow */}
      <ellipse cx="132" cy="116" rx="84" ry="64" fill="url(#aboutCapGlow)" />

      {/* Sweeping light trail */}
      <path
        d="M8 176 C 48 164, 78 134, 114 96"
        stroke="url(#streakGrad)"
        strokeWidth="3"
        strokeLinecap="round"
        filter="url(#glowBlur)"
      />
      <path
        d="M16 174 C 54 162, 82 134, 114 96"
        stroke="var(--color-accent)"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.9"
      />

      {/* Spark dots */}
      <circle cx="94" cy="78" r="1.6" fill="var(--color-accent)" opacity="0.8" />
      <circle cx="102" cy="106" r="1.2" fill="var(--color-accent)" opacity="0.7" />
      <circle cx="80" cy="128" r="1.5" fill="var(--color-primary)" opacity="0.65" />

      {/* Bottom Book */}
      <g>
        {/* Spine & lower cover */}
        <path
          d="M106 138 L162 162 L212 140 L212 150 L162 174 L106 148 Z"
          fill="url(#bookCoverBottom)"
          stroke="var(--color-accent)"
          strokeWidth="0.8"
          strokeOpacity="0.6"
        />
        {/* Pages */}
        <path
          d="M110 132 L162 154 L208 134 L208 144 L162 165 L110 142 Z"
          fill="url(#bookPages)"
        />
        <path
          d="M110 136 L162 158 L208 138"
          stroke="#64748B"
          strokeWidth="0.6"
          opacity="0.55"
        />
        <path
          d="M110 140 L162 162 L208 142"
          stroke="#64748B"
          strokeWidth="0.6"
          opacity="0.45"
        />
        {/* Top cover */}
        <path
          d="M106 128 L158 106 L212 128 L162 152 Z"
          fill="#1B1D24"
          stroke="var(--color-primary)"
          strokeWidth="1"
          strokeOpacity="0.75"
        />
      </g>

      {/* Top Book */}
      <g>
        {/* Left glowing spine */}
        <path
          d="M102 108 L158 134 L158 148 L102 120 Z"
          fill="var(--color-primary)"
          stroke="var(--color-accent)"
          strokeWidth="0.9"
        />
        {/* Right pages */}
        <path
          d="M158 134 L214 110 L214 122 L158 146 Z"
          fill="url(#bookPages)"
        />
        <path
          d="M158 138 L214 114"
          stroke="#64748B"
          strokeWidth="0.6"
          opacity="0.55"
        />
        <path
          d="M158 142 L214 118"
          stroke="#64748B"
          strokeWidth="0.6"
          opacity="0.45"
        />
        {/* Book rim bottom */}
        <path
          d="M158 145 L215 121 L215 125 L158 149 L102 121 L102 117 Z"
          fill="url(#bookCoverBottom)"
        />
        {/* Top cover */}
        <path
          d="M102 106 L158 84 L214 108 L158 132 Z"
          fill="url(#bookCoverTop)"
          stroke="var(--color-accent)"
          strokeWidth="1"
        />
        {/* Dark diagonal accent on cover */}
        <path
          d="M158 84 L214 108 L184 121 Z"
          fill="#15171D"
          opacity="0.88"
        />
      </g>

      {/* Graduation Cap Base */}
      <path
        d="M132 58 L182 58 L182 88 C182 96 132 96 132 88 Z"
        fill="url(#capBaseGrad)"
        stroke="var(--color-accent)"
        strokeWidth="0.85"
        strokeOpacity="0.65"
      />
      <ellipse
        cx="157"
        cy="88"
        rx="25"
        ry="7"
        fill="none"
        stroke="var(--color-primary)"
        strokeWidth="0.8"
        opacity="0.55"
      />

      {/* Graduation Cap Mortarboard */}
      <path
        d="M100 48 L158 26 L216 48 L158 70 Z"
        fill="url(#capTopGrad)"
        stroke="var(--color-accent)"
        strokeWidth="1.25"
      />
      {/* Highlight edge on front mortarboard */}
      <path
        d="M100 48 L158 70 L216 48"
        stroke="var(--color-accent)"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.95"
      />

      {/* Center button */}
      <ellipse cx="158" cy="47" rx="4.5" ry="2.2" fill="#2A2D36" stroke="var(--color-accent)" strokeWidth="0.8" />

      {/* Tassel cord & drop */}
      <path
        d="M158 47 L193 60 L193 84"
        stroke="var(--color-accent)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="193" cy="84" r="2.2" fill="var(--color-accent)" />
      <path
        d="M190.5 85 L195.5 85 L197 101 L189 101 Z"
        fill="var(--color-primary)"
        stroke="var(--color-accent)"
        strokeWidth="0.6"
      />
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
      {/* Clean solid orange left vertical line (no glow) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[4px] bg-[var(--color-primary)] sm:w-[5px]"
      />

      {/* Right-side graduation cap & books illustration, slightly elevated */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute right-0.5 transition-opacity duration-300 sm:right-2 ${
          expanded
            ? 'top-3 h-24 w-28 opacity-15 sm:h-28 sm:w-32'
            : 'bottom-6 h-[126px] w-[142px] opacity-95 sm:bottom-8 sm:h-[152px] sm:w-[172px] lg:bottom-7 lg:h-[124px] lg:w-[138px]'
        }`}
      >
        <GraduationBooksArtwork />
      </div>

      {/* Content */}
      <div className={`relative z-10 ${expanded ? 'w-full' : 'max-w-[70%] sm:max-w-[68%] lg:max-w-[72%]'}`}>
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
          className="theme-transition mt-4 inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-[var(--color-primary)] bg-transparent px-4 py-1.5 text-xs font-semibold text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white sm:mt-5 sm:min-h-[42px] sm:gap-2 sm:px-5 sm:text-sm"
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
