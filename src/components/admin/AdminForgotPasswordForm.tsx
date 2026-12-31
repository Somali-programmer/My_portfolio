'use client';

import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { AlertCircle, ArrowLeft, Mail } from 'lucide-react';
import { adminInputClass, adminLabelClass, adminPrimaryButtonClass } from './ui';

export function AdminForgotPasswordForm() {
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);
    setMessage(null);
    setError(null);
    try {
      const response = await fetch('/api/admin/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });
      const payload = (await response.json().catch(() => ({}))) as { error?: string; message?: string };
      if (!response.ok) {
        setError(payload.error ?? 'Could not request a reset link.');
      } else {
        setMessage(payload.message ?? 'Check your email for a password reset link.');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="hero-backdrop-glow flex min-h-screen flex-col bg-[var(--color-bg)] px-4 py-6 sm:px-6">
      <div className="mx-auto flex w-full max-w-5xl items-center">
        <Link href="/admin/login" className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to Admin Sign In
        </Link>
      </div>
      <main className="flex flex-1 items-center justify-center py-10">
        <div className="w-full max-w-md rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
          <h1 className="text-xl font-semibold text-[var(--color-text)]">Reset your password</h1>
          <p className="mt-2 text-sm text-[var(--color-text-secondary)]">Enter the email address associated with your portfolio owner account.</p>
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            {error && <div role="alert" className="flex gap-2 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-700 dark:text-red-300"><AlertCircle className="h-4 w-4 shrink-0" />{error}</div>}
            {message && <p role="status" className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-[var(--color-text)]">{message}</p>}
            <div className="space-y-1.5">
              <label htmlFor="reset-email" className={adminLabelClass}>Email Address</label>
              <input id="reset-email" type="email" autoComplete="email" required value={email} onChange={(event) => setEmail(event.target.value)} className={adminInputClass} placeholder="you@example.com" />
            </div>
            <button type="submit" disabled={submitting || !email.trim()} className={`${adminPrimaryButtonClass} w-full`}>
              <Mail className="h-4 w-4" aria-hidden="true" />{submitting ? 'Sending…' : 'Send reset link'}
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
