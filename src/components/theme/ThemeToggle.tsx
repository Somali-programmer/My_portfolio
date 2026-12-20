'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from './ThemeProvider';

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
      title={isDark ? 'Switch to Light Mode (Electric Blue)' : 'Switch to Dark Mode (Orange)'}
      className="theme-transition relative inline-flex h-9 w-[66px] shrink-0 cursor-pointer items-center justify-between rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-2 text-[var(--color-text-muted)] hover:border-[var(--color-primary)]"
    >
      <Sun
        className={`h-3.5 w-3.5 transition-colors duration-200 ${
          !isDark ? 'text-[var(--color-primary)]' : 'text-[var(--color-text-muted)]'
        }`}
        aria-hidden="true"
      />
      <Moon
        className={`h-3.5 w-3.5 transition-colors duration-200 ${
          isDark ? 'text-[var(--color-accent)]' : 'text-[var(--color-text-muted)]'
        }`}
        aria-hidden="true"
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-1 left-1 h-7 w-7 rounded-full border border-[var(--color-border)] bg-[var(--color-surface-soft)] shadow-sm transition-transform duration-300 ease-out ${
          isDark ? 'translate-x-[29px]' : 'translate-x-0'
        }`}
      />
    </button>
  );
}
