import Image from 'next/image';
import { ArrowUp } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { GitHubIcon } from '../icons/BrandIcons';

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <>
      <footer className="theme-transition border-t border-[var(--color-border)] bg-[var(--color-surface)]">
        <div className="portfolio-container flex flex-col gap-5 py-6 sm:py-8 md:flex-row md:items-center md:justify-between md:gap-6">
          <div className="flex items-center gap-2.5 sm:gap-3">
            <Image
              src="/images/logo.jpg"
              alt={`${PROFILE.fullName} logo`}
              width={32}
              height={32}
              className="h-8 w-8 shrink-0 rounded-full object-cover object-top ring-1 ring-[var(--color-primary)]/40"
            />
            <div className="leading-snug">
              <p className="text-xs font-bold text-[var(--color-text)] sm:text-sm">
                {PROFILE.fullName}
              </p>
              <p className="text-[11px] text-[var(--color-text-muted)] sm:text-xs">
                {PROFILE.role} · © {year}
              </p>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-5">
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
              className="theme-transition inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] sm:h-10 sm:w-10"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href="#home"
              aria-label="Back to top"
              className="theme-transition inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)] sm:h-10 sm:w-10"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>

      {/* Mobile floating back-to-top button matching reference */}
      <a
        href="#home"
        aria-label="Back to top"
        className="theme-transition fixed right-4 bottom-4 z-30 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-primary)] text-white shadow-lg hover:bg-[var(--color-primary-hover)] lg:hidden"
      >
        <ArrowUp className="h-4 w-4" aria-hidden="true" />
      </a>
    </>
  );
}
