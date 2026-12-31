'use client';

import Link from 'next/link';
import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, Lock } from 'lucide-react';
import { createSupabaseBrowserClient } from '@/lib/supabase/client';
import { adminInputClass, adminLabelClass, adminPrimaryButtonClass } from '@/components/admin/ui';

export default function AdminResetPasswordPage() {
  const [ready, setReady] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      void Promise.resolve().then(() => {
        if (active) {
          setError('Password recovery is not configured. Please contact the site owner.');
        }
      });
      return () => { active = false; };
    }

    const { data: listener } = supabase.auth.onAuthStateChange((event, session) => {
      if (!active) return;
      if (event === 'PASSWORD_RECOVERY' || session) {
        setError(null);
        setReady(true);
      }
    });

    void supabase.auth.getSession().then(({ data, error: sessionError }) => {
      if (!active) return;
      if (sessionError || !data.session) {
        setError('This reset link is invalid or has expired. Request a new password reset email.');
      } else {
        setReady(true);
      }
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setMessage(null);
    if (password.length < 8) {
      setError('Use a password with at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('The passwords do not match.');
      return;
    }
    const supabase = createSupabaseBrowserClient();
    if (!supabase) {
      setError('Password recovery is not configured.');
      return;
    }
    setSubmitting(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setSubmitting(false);
    if (updateError) {
      setError('The password could not be updated. Request a new reset link and try again.');
      return;
    }
    await supabase.auth.signOut();
    setMessage('Your password has been updated. You can now sign in with your new password.');
  }

  return (
    <main className="hero-backdrop-glow flex min-h-screen items-center justify-center bg-[var(--color-bg)] px-4 py-10">
      <section className="w-full max-w-md rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-[var(--shadow-card)] sm:p-8">
        <h1 className="text-xl font-semibold text-[var(--color-text)]">Choose a new password</h1>
        <p className="mt-2 text-sm text-[var(--color-text-secondary)]">Set a new password for your portfolio owner account.</p>
        {error && <div role="alert" className="mt-5 flex gap-2 rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-700 dark:text-red-300"><AlertCircle className="h-4 w-4 shrink-0" />{error}</div>}
        {message ? (
          <div className="mt-5 space-y-4"><p role="status" className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-[var(--color-text)]">{message}</p><Link href="/admin/login" className="text-sm font-semibold text-[var(--color-primary)]">Go to Admin Sign In</Link></div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div className="space-y-1.5"><label htmlFor="new-password" className={adminLabelClass}>New Password</label><input id="new-password" type="password" autoComplete="new-password" required minLength={8} value={password} onChange={(event) => setPassword(event.target.value)} className={adminInputClass} /></div>
            <div className="space-y-1.5"><label htmlFor="confirm-password" className={adminLabelClass}>Confirm Password</label><input id="confirm-password" type="password" autoComplete="new-password" required minLength={8} value={confirmPassword} onChange={(event) => setConfirmPassword(event.target.value)} className={adminInputClass} /></div>
            <button type="submit" disabled={!ready || submitting || !password || !confirmPassword} className={`${adminPrimaryButtonClass} w-full`}><Lock className="h-4 w-4" aria-hidden="true" />{submitting ? 'Updating…' : 'Update Password'}</button>
          </form>
        )}
      </section>
    </main>
  );
}
