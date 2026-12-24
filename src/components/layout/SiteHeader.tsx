'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Home,
  LayoutGrid,
  Mail,
  Menu,
  User,
  X,
  Zap,
} from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { GitHubIcon } from '../icons/BrandIcons';
import { ThemeToggle } from '../theme/ThemeToggle';

function NavIcon({ id, className }: { id: string; className?: string }) {
  switch (id) {
    case 'home':
      return <Home className={className} aria-hidden="true" />;
    case 'about':
      return <User className={className} aria-hidden="true" />;
    case 'skills':
      return <Zap className={className} aria-hidden="true" />;
    case 'projects':
      return <LayoutGrid className={className} aria-hidden="true" />;
    case 'blog':
      return <BookOpen className={className} aria-hidden="true" />;
    case 'contact':
      return <Mail className={className} aria-hidden="true" />;
    default:
      return null;
  }
}

interface SiteHeaderProps {
  activeSection: string;
  onSelectSection?: (id: string) => void;
  isSubpage?: boolean;
}

export function SiteHeader({
  activeSection,
  onSelectSection,
  isSubpage = false,
}: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const resolveHref = (id: string, hashHref: string) => {
    if (id === 'blog') return '/blog';
    if (!isSubpage) return hashHref;
    return id === 'home' ? '/' : `/${hashHref}`;
  };

  const brandHref = isSubpage ? '/' : '#home';
  const contactHref = isSubpage ? '/#contact' : '#contact';

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleNavClick = (sectionId?: string) => {
    if (sectionId && onSelectSection && sectionId !== 'blog') {
      onSelectSection(sectionId);
    }
    setMenuOpen(false);
  };

  return (
    <header
      className="theme-transition sticky top-0 z-40 border-b border-[var(--color-border)] backdrop-blur-md"
      style={{ backgroundColor: 'var(--header-bg)' }}
    >
      <div className="portfolio-container flex h-[3.75rem] items-center justify-between gap-3 sm:h-[4.25rem] sm:gap-4">
        {/* Brand */}
        <Link
          href={brandHref}
          onClick={() => handleNavClick('home')}
          className="group flex min-w-0 shrink items-center gap-2 rounded-lg focus-visible:outline-offset-4 sm:shrink-0 sm:gap-2.5"
        >
          <Image
            src="/images/logo.jpg"
            alt={`${PROFILE.fullName} logo`}
            width={36}
            height={36}
            priority
            className="h-8 w-8 shrink-0 rounded-full object-cover object-top ring-1 ring-[var(--color-primary)]/40 transition-transform duration-200 group-hover:scale-105 sm:h-9 sm:w-9"
          />
          <div className="min-w-0 leading-tight">
            <span className="block truncate text-[13px] font-bold tracking-tight text-[var(--color-text)] sm:text-[15px]">
              {PROFILE.fullName}
            </span>
            <span className="block truncate text-[10px] font-medium text-[var(--color-text-muted)] sm:text-[11px]">
              {PROFILE.role}
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {PROFILE.navLinks.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <Link
                key={item.id}
                href={resolveHref(item.id, item.href)}
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`theme-transition inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg px-2.5 py-2 text-sm font-medium xl:px-3.5 ${
                  isActive
                    ? 'bg-[var(--color-primary)] text-white shadow-sm'
                    : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-soft)] hover:text-[var(--color-text)]'
                }`}
              >
                <NavIcon id={item.id} className="h-3.5 w-3.5 shrink-0 xl:h-4 xl:w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2.5 sm:gap-3">
          <ThemeToggle />

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Mawliid Mahamed Abdi on GitHub"
            title="GitHub (@Somali-programmer)"
            className="theme-transition hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] sm:inline-flex"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>

          <Link
            href={contactHref}
            onClick={() => handleNavClick('contact')}
            className="theme-transition hidden whitespace-nowrap shrink-0 items-center gap-1.5 rounded-full border border-[var(--color-primary)] bg-transparent px-4 py-2 text-xs font-semibold text-[var(--color-primary)] hover:bg-[var(--color-primary)] hover:text-white xl:inline-flex"
          >
            Let’s Talk
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="theme-transition inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-primary)] lg:hidden"
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div
          id="mobile-nav-drawer"
          className="theme-transition border-t border-[var(--color-border)] bg-[var(--color-surface)] lg:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="portfolio-container flex flex-col gap-1 py-4"
          >
            {PROFILE.navLinks.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={resolveHref(item.id, item.href)}
                  onClick={() => handleNavClick(item.id)}
                  className={`theme-transition flex min-h-[44px] items-center gap-3 rounded-lg px-4 text-sm font-medium ${
                    isActive
                      ? 'bg-[var(--color-primary)] text-white'
                      : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-soft)] hover:text-[var(--color-text)]'
                  }`}
                >
                  <NavIcon
                    id={item.id}
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? 'text-white' : 'text-[var(--color-primary)]'
                    }`}
                  />
                  {item.label}
                </Link>
              );
            })}
            <div className="mt-3 flex items-center gap-3 border-t border-[var(--color-border)] pt-3">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleNavClick()}
                className="theme-transition inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-4 text-sm font-medium text-[var(--color-text)] hover:border-[var(--color-primary)]"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
              </a>
              <Link
                href={contactHref}
                onClick={() => handleNavClick('contact')}
                className="theme-transition inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[var(--color-primary)] px-4 text-sm font-semibold text-white hover:bg-[var(--color-primary-hover)]"
              >
                Let’s Talk
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
