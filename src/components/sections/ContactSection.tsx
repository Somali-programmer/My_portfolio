'use client';

import { useState, type FormEvent } from 'react';
import { AlertCircle, ArrowUpRight, CheckCircle2, Info, Send } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import type { ContactSubmission } from '@/types/portfolio';
import { GitHubIcon } from '../icons/BrandIcons';

const SUBMISSIONS_STORAGE_KEY = 'mawliid-contact-submissions';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

type SaveState = 'idle' | 'sent' | 'saved_preview' | 'error';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [saveState, setSaveState] = useState<SaveState>('idle');
  const [feedbackError, setFeedbackError] = useState<string | null>(null);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please write a short message (at least 10 characters).';
    }
    return next;
  };

  const saveLocalPreview = (entry: ContactSubmission) => {
    try {
      const existingRaw = window.localStorage.getItem(SUBMISSIONS_STORAGE_KEY);
      let existing: ContactSubmission[] = [];
      if (existingRaw) {
        const parsed: unknown = JSON.parse(existingRaw);
        if (Array.isArray(parsed)) {
          existing = parsed as ContactSubmission[];
        }
      }
      window.localStorage.setItem(
        SUBMISSIONS_STORAGE_KEY,
        JSON.stringify([entry, ...existing].slice(0, 20)),
      );
      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setWebsite('');
      setFeedbackError(null);
      setSaveState('saved_preview');
    } catch {
      setSaveState('error');
      setFeedbackError(
        'Unable to save your preview draft because browser storage is unavailable or full. Your text has been kept in the form.',
      );
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) {
      setSaveState('idle');
      setFeedbackError(null);
      return;
    }

    const entry: ContactSubmission = {
      id: `${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim() || 'Portfolio Inquiry',
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };

    setIsSubmitting(true);
    setFeedbackError(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: entry.name,
          email: entry.email,
          subject: entry.subject,
          message: entry.message,
          website,
        }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        code?: string;
        error?: string;
        fieldErrors?: FormErrors;
      };

      if (response.status === 503 && payload.code === 'SERVICE_UNAVAILABLE') {
        saveLocalPreview(entry);
        return;
      }

      if (!response.ok) {
        if (payload.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setSaveState('error');
        setFeedbackError(payload.error ?? 'Unable to send your message right now. Please try again.');
        return;
      }

      setName('');
      setEmail('');
      setSubject('');
      setMessage('');
      setWebsite('');
      setErrors({});
      setFeedbackError(null);
      setSaveState('sent');
    } catch {
      setSaveState('error');
      setFeedbackError('Network error while sending your message. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-20 py-8 lg:py-16"
    >
      <div className="portfolio-container">
        <div
          className="theme-transition grid gap-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:gap-10 sm:rounded-3xl sm:p-10 lg:grid-cols-12 lg:gap-12"
          style={{ boxShadow: 'var(--shadow-card)' }}
        >
          {/* Left Intro */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <div className="flex items-center gap-2.5 sm:gap-3">
                <span
                  className="h-0.5 w-6 rounded-full bg-[var(--color-primary)] sm:w-8"
                  aria-hidden="true"
                />
                <h2
                  id="contact-heading"
                  className="text-lg font-bold tracking-tight text-[var(--color-text)] sm:text-2xl lg:text-3xl"
                >
                  Let’s Talk
                </h2>
              </div>

              <p className="mt-2.5 max-w-[46ch] text-xs leading-relaxed text-[var(--color-text-secondary)] sm:mt-4 sm:text-[15px]">
                Interested in collaborating on a full-stack web application, discussing software architecture, or connecting about engineering opportunities? Reach out on GitHub or test the inquiry form below.
              </p>
            </div>

            <div className="mt-5 border-t border-[var(--color-border)] pt-4 sm:mt-8 sm:pt-6">
              <p className="text-[11px] font-medium text-[var(--color-text-muted)] sm:text-xs">
                Verified profile
              </p>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="theme-transition mt-2.5 inline-flex min-h-[40px] items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2 text-xs font-semibold text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] sm:mt-3 sm:min-h-[44px] sm:gap-2.5 sm:px-4 sm:py-2.5 sm:text-sm"
              >
                <GitHubIcon className="h-4 w-4" />
                github.com/{PROFILE.handle}
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--color-text-muted)] sm:h-4 sm:w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} noValidate className="space-y-3 sm:space-y-4">
              <input
                type="text"
                name="website"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              {saveState === 'sent' && (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex items-start gap-2 rounded-xl border border-[var(--color-primary)] bg-[var(--color-accent-soft)] p-3 text-xs text-[var(--color-text)] sm:gap-2.5 sm:p-4 sm:text-sm"
                >
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-primary)] sm:h-4 sm:w-4"
                    aria-hidden="true"
                  />
                  <span>
                    Thank you! Your message has been sent and saved for Mawliid.
                  </span>
                </div>
              )}

              {saveState === 'saved_preview' && (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex items-start gap-2 rounded-xl border border-[var(--color-primary)] bg-[var(--color-accent-soft)] p-3 text-xs text-[var(--color-text)] sm:gap-2.5 sm:p-4 sm:text-sm"
                >
                  <Info
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-primary)] sm:h-4 sm:w-4"
                    aria-hidden="true"
                  />
                  <span>
                    Saved locally in preview mode only. This inquiry was <strong>not delivered</strong> because the server write key is not yet configured.
                  </span>
                </div>
              )}

              {saveState === 'error' && feedbackError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-[var(--color-primary)] bg-[var(--color-surface-soft)] p-3 text-xs text-[var(--color-text)] sm:gap-2.5 sm:p-4 sm:text-sm"
                >
                  <AlertCircle
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-primary)] sm:h-4 sm:w-4"
                    aria-hidden="true"
                  />
                  <span>{feedbackError}</span>
                </div>
              )}

              <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1 block text-[11px] font-semibold text-[var(--color-text)] sm:mb-1.5 sm:text-xs"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className="theme-transition min-h-[40px] w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-xs text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none sm:min-h-[44px] sm:px-3.5 sm:py-2.5 sm:text-sm"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1 text-[11px] font-medium text-[var(--color-primary)] sm:text-xs"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1 block text-[11px] font-semibold text-[var(--color-text)] sm:mb-1.5 sm:text-xs"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className="theme-transition min-h-[40px] w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-xs text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none sm:min-h-[44px] sm:px-3.5 sm:py-2.5 sm:text-sm"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1 text-[11px] font-medium text-[var(--color-primary)] sm:text-xs"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1 block text-[11px] font-semibold text-[var(--color-text)] sm:mb-1.5 sm:text-xs"
                >
                  Subject <span className="font-normal text-[var(--color-text-muted)]">(optional)</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Project collaboration, inquiry, or question"
                  className="theme-transition min-h-[40px] w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-xs text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none sm:min-h-[44px] sm:px-3.5 sm:py-2.5 sm:text-sm"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-1 block text-[11px] font-semibold text-[var(--color-text)] sm:mb-1.5 sm:text-xs"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share a brief note about your project or question..."
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className="theme-transition w-full resize-y rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-xs text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none sm:px-3.5 sm:py-2.5 sm:text-sm"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-1 text-[11px] font-medium text-[var(--color-primary)] sm:text-xs"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="theme-transition inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-6 py-2 text-xs font-semibold text-white hover:bg-[var(--color-primary-hover)] disabled:cursor-not-allowed disabled:opacity-70 sm:min-h-[46px] sm:px-7 sm:py-2.5 sm:text-sm"
                style={{ boxShadow: 'var(--shadow-button)' }}
              >
                {isSubmitting ? 'Sending…' : 'Send Message'}
                <Send className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
