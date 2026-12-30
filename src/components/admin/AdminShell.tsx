'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import {
  Award,
  BookOpen,
  ExternalLink,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  MessageSquare,
  X,
} from 'lucide-react';
import { ThemeToggle } from '@/components/theme/ThemeToggle';

interface AdminShellProps {
  userEmail: string;
  children: ReactNode;
}

const NAV_ITEMS = [
  { href: '/admin', label: 'Overview', shortLabel: 'Home', icon: LayoutDashboard },
  { href: '/admin/projects', label: 'Projects', shortLabel: 'Projects', icon: FolderKanban },
  { href: '/admin/credentials', label: 'Credentials', shortLabel: 'Creds', icon: Award },
  { href: '/admin/blogs', label: 'Blogs', shortLabel: 'Blogs', icon: BookOpen },
  { href: '/admin/comments', label: 'Comments', shortLabel: 'Comments', icon: MessageSquare },
  { href: '/admin/messages', label: 'Messages', shortLabel: 'Inbox', icon: Mail },
] as const;

const MOBILE_BOTTOM_ITEMS = [
  NAV_ITEMS[0],
  NAV_ITEMS[1],
  NAV_ITEMS[2],
  NAV_ITEMS[3],
  NAV_ITEMS[5],
] as const;

function isRouteActive(pathname: string, href: string): boolean {
  if (href === '/admin') return pathname === '/admin';
  return pathname === href || pathname.startsWith(`${href}/`);
}

function getPageTitle(pathname: string): string {
  const match = NAV_ITEMS.find((item) => isRouteActive(pathname, item.href));
  return match?.label ?? 'Admin';
}

export function AdminShell({ userEmail, children }: AdminShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState<string | null>(null);

  const pageTitle = getPageTitle(pathname);

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [drawerOpen]);

  async function handleSignOut() {
    setSigningOut(true);
    setSignOutError(null);
    try {
      const response = await fetch('/api/admin/logout', { method: 'POST' });
      if (!response.ok) {
        setSignOutError('Could not sign out right now.');
        setSigningOut(false);
        return;
      }
      router.replace('/admin/login');
      router.refresh();
    } catch {
      setSignOutError('Network error while signing out.');
      setSigningOut(false);
    }
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      {/* Desktop Left Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-[var(--color-border)] bg-[var(--color-surface)] lg:flex">
        <div className="flex h-16 items-center gap-3 border-b border-[var(--color-border)] px-5">
          <Image
            src="/images/logo.jpg"
            alt="Mawliid Mahamed Abdi"
            width={34}
            height={34}
            className="h-[34px] w-[34px] shrink-0 rounded-full object-cover ring-1 ring-[var(--color-border)]"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold tracking-tight text-[var(--color-text)]">
              Mawliid CMS
            </p>
            <p className="truncate text-[11px] uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
              Portfolio Admin
            </p>
          </div>
        </div>

        <nav aria-label="Admin navigation" className="flex-1 space-y-1 overflow-y-auto px-3 py-5">
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active = isRouteActive(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={`theme-transition flex min-h-[44px] items-center gap-3 rounded-lg px-3.5 text-sm font-medium ${
                  active
                    ? 'bg-[var(--color-accent-soft)] font-semibold text-[var(--color-primary)]'
                    : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-soft)] hover:text-[var(--color-text)]'
                }`}
              >
                <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="space-y-4 border-t border-[var(--color-border)] p-4">
          <div className="flex items-center justify-between gap-2">
            <Link
              href="/"
              className="theme-transition inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>View Site</span>
            </Link>
            <ThemeToggle />
          </div>

          <div className="space-y-2 border-t border-[var(--color-border)] pt-3">
            <p
              className="truncate text-xs text-[var(--color-text-muted)]"
              title={userEmail}
            >
              {userEmail}
            </p>
            {signOutError && (
              <p className="text-xs text-red-600 dark:text-red-400" role="alert">
                {signOutError}
              </p>
            )}
            <button
              type="button"
              onClick={handleSignOut}
              disabled={signingOut}
              className="theme-transition flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 text-sm font-medium text-[var(--color-text-secondary)] hover:border-[var(--color-border-strong)] hover:text-[var(--color-text)] disabled:opacity-60"
            >
              <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{signingOut ? 'Signing out…' : 'Sign Out'}</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Sticky Top Header */}
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-[var(--color-border)] bg-[var(--header-bg)] px-4 backdrop-blur-md lg:hidden">
        <div className="flex min-w-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            className="theme-transition inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text)] hover:border-[var(--color-primary)]"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-[var(--color-text)]">
              {pageTitle}
            </p>
            <p className="truncate text-[11px] uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
              Mawliid CMS
            </p>
          </div>
        </div>

        <ThemeToggle />
      </header>

      {/* Mobile Slide-Over Drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Admin menu"
        >
          <div
            className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative z-10 flex h-full w-72 max-w-[85vw] flex-col border-r border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl">
            <div className="flex h-16 items-center justify-between border-b border-[var(--color-border)] px-4">
              <div className="flex min-w-0 items-center gap-2.5">
                <Image
                  src="/images/logo.jpg"
                  alt="Mawliid Mahamed Abdi"
                  width={32}
                  height={32}
                  className="h-8 w-8 shrink-0 rounded-full object-cover ring-1 ring-[var(--color-border)]"
                />
                <span className="truncate text-sm font-semibold">Mawliid CMS</span>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-soft)] hover:text-[var(--color-text)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile admin navigation" className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
              {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
                const active = isRouteActive(pathname, href);
                return (
                  <Link
                    key={href}
                    href={href}
                    onClick={() => setDrawerOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={`theme-transition flex min-h-[44px] items-center gap-3 rounded-lg px-3.5 text-sm font-medium ${
                      active
                        ? 'bg-[var(--color-accent-soft)] font-semibold text-[var(--color-primary)]'
                        : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-soft)] hover:text-[var(--color-text)]'
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                    <span>{label}</span>
                  </Link>
                );
              })}

              <div className="mt-4 border-t border-[var(--color-border)] pt-4">
                <Link
                  href="/"
                  onClick={() => setDrawerOpen(false)}
                  className="theme-transition flex min-h-[44px] items-center gap-3 rounded-lg px-3.5 text-sm font-medium text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-soft)] hover:text-[var(--color-text)]"
                >
                  <ExternalLink className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                  <span>View Portfolio</span>
                </Link>
              </div>
            </nav>

            <div className="space-y-3 border-t border-[var(--color-border)] p-4">
              <p className="truncate text-xs text-[var(--color-text-muted)]" title={userEmail}>
                {userEmail}
              </p>
              {signOutError && (
                <p className="text-xs text-red-600 dark:text-red-400" role="alert">
                  {signOutError}
                </p>
              )}
              <button
                type="button"
                onClick={handleSignOut}
                disabled={signingOut}
                className="theme-transition flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text)] disabled:opacity-60"
              >
                <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{signingOut ? 'Signing out…' : 'Sign Out'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="lg:pl-64">
        <main className="mx-auto w-full max-w-6xl px-4 py-6 pb-24 sm:px-6 lg:px-10 lg:py-10 lg:pb-12">
          {children}
        </main>
      </div>

      {/* Mobile Fixed Bottom Navigation (5 primary thumb-friendly tabs) */}
      <nav
        aria-label="Quick navigation"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--color-border)] bg-[var(--header-bg)] backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto grid max-w-xl grid-cols-5">
          {MOBILE_BOTTOM_ITEMS.map(({ href, shortLabel, icon: Icon }) => {
            const active = isRouteActive(pathname, href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={`theme-transition flex min-h-[60px] flex-col items-center justify-center gap-1 px-1 py-2 text-[11px] font-medium ${
                  active
                    ? 'text-[var(--color-primary)]'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="truncate">{shortLabel}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
