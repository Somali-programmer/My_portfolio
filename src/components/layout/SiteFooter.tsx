import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { BrandLogoMark, GitHubIcon } from '../icons/BrandIcons';

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="theme-transition border-t border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="portfolio-container flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <BrandLogoMark className="h-6 w-7 shrink-0" />
          <div className="leading-snug">
            <p className="text-sm font-bold text-[var(--color-text)]">
              {PROFILE.fullName}
            </p>
            <p className="text-xs text-[var(--color-text-muted)]">
              {PROFILE.role} · © {year}
            </p>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {PROFILE.navLinks.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="theme-transition text-xs font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="theme-transition inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>
          <a
            href="#home"
            aria-label="Back to top"
            className="theme-transition inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)]"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
