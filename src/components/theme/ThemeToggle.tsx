'use client';

import { useTheme } from './ThemeProvider';

function FilledSunIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Center disc */}
      <circle cx="12" cy="12" r="4.5" fill="#FF9A32" />
      {/* Orange rays */}
      <g fill="#FF7900">
        <rect x="11" y="2.2" width="2" height="3.2" rx="1" />
        <rect x="11" y="18.6" width="2" height="3.2" rx="1" />
        <rect x="2.2" y="11" width="3.2" height="2" rx="1" />
        <rect x="18.6" y="11" width="3.2" height="2" rx="1" />
        <rect
          x="11"
          y="2.2"
          width="2"
          height="3.2"
          rx="1"
          transform="rotate(45 12 12)"
        />
        <rect
          x="11"
          y="18.6"
          width="2"
          height="3.2"
          rx="1"
          transform="rotate(45 12 12)"
        />
        <rect
          x="11"
          y="2.2"
          width="2"
          height="3.2"
          rx="1"
          transform="rotate(-45 12 12)"
        />
        <rect
          x="11"
          y="18.6"
          width="2"
          height="3.2"
          rx="1"
          transform="rotate(-45 12 12)"
        />
      </g>
    </svg>
  );
}

function FilledMoonIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19.4 14.9A7.8 7.8 0 0 1 9.1 4.6a8.2 8.2 0 1 0 10.3 10.3Z" />
    </svg>
  );
}

export function ThemeToggle() {
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = mounted ? theme === 'dark' : true;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={
        isDark
          ? 'Switch to Light Mode (Electric Blue)'
          : 'Switch to Dark Mode (Orange)'
      }
      className="theme-transition inline-flex h-9 w-[72px] shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-primary)] active:scale-95"
    >
      {/* Sun icon (+1px -> 20px) with orange rays */}
      <span className="flex flex-1 items-center justify-center">
        <FilledSunIcon
          className={`h-5 w-5 transition-opacity duration-200 ${
            !isDark ? 'opacity-100' : 'opacity-90'
          }`}
        />
      </span>

      {/* Subtle hairline center divider */}
      <span
        aria-hidden="true"
        className="h-4 w-px shrink-0 bg-[var(--color-border)]"
      />

      {/* Moon icon (+1px -> 19px) in UI-matched off-white/gray */}
      <span className="flex flex-1 items-center justify-center">
        <FilledMoonIcon
          className={`h-[19px] w-[19px] text-[var(--color-text-secondary)] transition-opacity duration-200 ${
            isDark ? 'opacity-100' : 'opacity-75'
          }`}
        />
      </span>
    </button>
  );
}
