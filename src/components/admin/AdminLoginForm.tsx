'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { AlertCircle, ArrowLeft, Eye, EyeOff, Lock, LogOut } from 'lucide-react';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import {
  adminInputClass,
  adminLabelClass,
  adminPrimaryButtonClass,
  adminSecondaryButtonClass,
} from './ui';

interface AdminLoginFormProps {
  mode: 'unconfigured' | 'unauthenticated' | 'forbidden';
  signedInEmail?: string;
}

export function AdminLoginForm({ mode, signedInEmail }: AdminLoginFormProps) {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      const payload = (await response.json().catch(() => ({}))) as { error?: string };

      if (!response.ok) {
        setError(payload.error ?? 'Sign-in failed. Please check your credentials.');
        setSubmitting(false);
        return;
      }

      router.replace('/admin');
      router.refresh();
    } catch {
      setError('Network error. Please try again.');
      setSubmitting(false);
    }
  }

  async function handleSignOut() {
    setSigningOut(true);
    setError(null);
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
      router.refresh();
    } catch {
      setError('Could not sign out right now.');
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <div className="hero-backdrop-glow flex min-h-screen flex-col bg-[var(--color-bg)] px-4 py-6 sm:px-6">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-4">
        <Link
          href="/"
          className="theme-transition inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]"
        >
          <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>
        <ThemeToggle />
      </div>

      <main className="flex flex-1 items-center justify-center py-10">
        <div className="w-full max-w-md rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
          <div className="mb-7 flex items-center gap-3.5">
            <Image
              src="/images/logo.jpg"
              alt="Mawliid Mahamed Abdi"
              width={44}
              height={44}
              className="h-11 w-11 shrink-0 rounded-full object-cover ring-1 ring-[var(--color-border)]"
            />
            <div>
              <h1 className="text-xl font-semibold tracking-tight text-[var(--color-text)]">
                Admin Sign In
              </h1>
              <p className="text-xs text-[var(--color-text-muted)]">
                Private workspace for portfolio management
              </p>
            </div>
          </div>

          {mode === 'unconfigured' && (
            <div
              role="status"
              className="space-y-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-soft)] p-4 text-sm text-[var(--color-text-secondary)]"
            >
              <div className="flex items-start gap-2.5">
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]"
                  aria-hidden="true"
                />
                <div className="space-y-1.5">
                  <p className="font-semibold text-[var(--color-text)]">
                    Admin authentication is not connected yet
                  </p>
                  <p className="leading-relaxed">
                    Add your Supabase connection settings including the server-side{' '}
                    <code className="rounded bg-[var(--color-bg)] px-1.5 py-0.5 text-xs text-[var(--color-text)]">
                      SUPABASE_SERVICE_ROLE_KEY
                    </code>{' '}
                    in environment secrets, then reload this page.
                  </p>
                </div>
              </div>
            </div>
          )}

          {mode === 'forbidden' && (
            <div className="space-y-5">
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-[var(--color-text)]"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" aria-hidden="true" />
                <div className="space-y-1">
                  <p className="font-semibold">Access denied</p>
                  <p className="text-[var(--color-text-secondary)]">
                    {signedInEmail ? `${signedInEmail} is` : 'This account is'} signed in,
                    but not listed as a portfolio owner.
                  </p>
                </div>
              </div>

              {error && (
                <p className="text-sm text-red-600 dark:text-red-400" role="alert">
                  {error}
                </p>
              )}

              <button
                type="button"
                onClick={handleSignOut}
                disabled={signingOut}
                className={`${adminSecondaryButtonClass} w-full`}
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>{signingOut ? 'Signing out…' : 'Sign Out & Switch Account'}</span>
              </button>
            </div>
          )}

          {mode === 'unauthenticated' && (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-3 text-sm text-red-700 dark:text-red-300"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              <div className="space-y-1.5">
                <label htmlFor="admin-email" className={adminLabelClass}>
                  Email Address
                </label>
                <input
                  id="admin-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="mawliid.dev@gmail.com"
                  className={adminInputClass}
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="admin-password" className={adminLabelClass}>
                  Password
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder="Enter your password"
                    className={`${adminInputClass} pr-12`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    className="absolute inset-y-0 right-0 flex w-11 cursor-pointer items-center justify-center text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex justify-end">
                <Link
                  href="/admin/forgot-password"
                  className="text-sm font-medium text-[var(--color-primary)] hover:underline"
                >
                  Forgot password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={submitting || !email.trim() || password.length < 6}
                className={`${adminPrimaryButtonClass} w-full`}
              >
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span>{submitting ? 'Signing in…' : 'Sign In'}</span>
              </button>

              <p className="border-t border-[var(--color-border)] pt-4 text-center text-xs text-[var(--color-text-muted)]">
                Owner accounts are verified on the server. Public sign-up is disabled.
              </p>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
