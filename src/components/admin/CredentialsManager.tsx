'use client';

import { useMemo, useRef, useState, type FormEvent } from 'react';
import { Pencil, Plus, Trash2, X } from 'lucide-react';
import { AccessibleDialog } from '@/components/ui/AccessibleDialog';
import type { Database } from '@/lib/supabase/database.types';
import {
  adminGhostDangerButtonClass,
  adminInputClass,
  adminLabelClass,
  adminPrimaryButtonClass,
  adminSecondaryButtonClass,
  adminSelectClass,
  adminTextareaClass,
  formatShortDate,
  slugify,
  splitLines,
  statusTextColor,
  toDateInputValue,
} from './ui';

type CredentialRow = Database['public']['Tables']['credentials']['Row'];
type FilterMode = 'all' | 'academic' | 'company' | 'published';

interface CredentialFormState {
  id?: string;
  title: string;
  slug: string;
  credential_type: CredentialRow['credential_type'];
  issuer_context: CredentialRow['issuer_context'];
  issuer: string;
  signatory: string;
  reference_code: string;
  department: string;
  role: string;
  issued_at: string;
  period_label: string;
  period_start: string;
  period_end: string;
  summary: string;
  highlightsText: string;
  preview_storage_key: string;
  preview_alt: string;
  document_storage_key: string;
  orientation: 'portrait' | 'landscape';
  published: boolean;
  sort_order: number;
}

const EMPTY_FORM: CredentialFormState = {
  title: '',
  slug: '',
  credential_type: 'Recommendation Letter',
  issuer_context: 'academic',
  issuer: '',
  signatory: '',
  reference_code: '',
  department: '',
  role: '',
  issued_at: '',
  period_label: '',
  period_start: '',
  period_end: '',
  summary: '',
  highlightsText: '',
  preview_storage_key: '',
  preview_alt: '',
  document_storage_key: '',
  orientation: 'portrait',
  published: true,
  sort_order: 0,
};

function rowToForm(row: CredentialRow): CredentialFormState {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    credential_type: row.credential_type,
    issuer_context: row.issuer_context,
    issuer: row.issuer,
    signatory: row.signatory ?? '',
    reference_code: row.reference_code ?? '',
    department: row.department ?? '',
    role: row.role ?? '',
    issued_at: toDateInputValue(row.issued_at),
    period_label: row.period_label ?? '',
    period_start: toDateInputValue(row.period_start),
    period_end: toDateInputValue(row.period_end),
    summary: row.summary,
    highlightsText: row.highlights.join('\n'),
    preview_storage_key: row.preview_storage_key ?? '',
    preview_alt: row.preview_alt ?? '',
    document_storage_key: row.document_storage_key ?? '',
    orientation: row.orientation,
    published: row.published,
    sort_order: row.sort_order,
  };
}

export function CredentialsManager({
  initialCredentials,
}: {
  initialCredentials: CredentialRow[];
}) {
  const [credentials, setCredentials] = useState<CredentialRow[]>(initialCredentials);
  const [filter, setFilter] = useState<FilterMode>('all');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState<CredentialFormState>(EMPTY_FORM);
  const [slugTouched, setSlugTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [pageFeedback, setPageFeedback] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const filtered = useMemo(() => {
    return credentials.filter((item) => {
      if (filter === 'academic') return item.issuer_context === 'academic';
      if (filter === 'company') return item.issuer_context === 'company';
      if (filter === 'published') return item.published;
      return true;
    });
  }, [credentials, filter]);

  function openCreate(button: HTMLElement | null) {
    triggerRef.current = button;
    setForm(EMPTY_FORM);
    setSlugTouched(false);
    setFormError(null);
    setDialogOpen(true);
  }

  function openEdit(item: CredentialRow, button: HTMLElement | null) {
    triggerRef.current = button;
    setForm(rowToForm(item));
    setSlugTouched(true);
    setFormError(null);
    setDialogOpen(true);
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setFormError(null);

    const payload = {
      id: form.id,
      title: form.title,
      slug: form.slug || slugify(form.title),
      credential_type: form.credential_type,
      issuer_context: form.issuer_context,
      issuer: form.issuer,
      signatory: form.signatory || null,
      reference_code: form.reference_code || null,
      department: form.issuer_context === 'company' ? null : form.department || null,
      role: form.issuer_context === 'academic' ? null : form.role || null,
      issued_at: form.issued_at,
      period_label: form.period_label || null,
      period_start: form.period_start || null,
      period_end: form.period_end || null,
      summary: form.summary,
      highlights: splitLines(form.highlightsText),
      preview_storage_key: form.preview_storage_key || null,
      preview_alt: form.preview_alt || null,
      document_storage_key: form.document_storage_key || null,
      orientation: form.orientation,
      published: form.published,
      sort_order: Number.isFinite(form.sort_order) ? form.sort_order : 0,
    };

    try {
      const response = await fetch('/api/admin/credentials', {
        method: form.id ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const body = (await response.json().catch(() => ({}))) as {
        credential?: CredentialRow;
        error?: string;
      };

      if (!response.ok || !body.credential) {
        setFormError(body.error ?? 'Could not save credential.');
        setSaving(false);
        return;
      }

      const saved = body.credential;
      setCredentials((prev) => {
        const next = form.id
          ? prev.map((item) => (item.id === saved.id ? saved : item))
          : [saved, ...prev];
        return [...next].sort((a, b) => a.sort_order - b.sort_order);
      });

      setPageFeedback(form.id ? 'Credential updated.' : 'Credential created.');
      setDialogOpen(false);
    } catch {
      setFormError('Network error while saving credential.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    setDeletingId(id);
    setPageFeedback(null);
    try {
      const response = await fetch(`/api/admin/credentials?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      const body = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        setPageFeedback(body.error ?? 'Failed to delete credential.');
        return;
      }
      setCredentials((prev) => prev.filter((item) => item.id !== id));
      setConfirmDeleteId(null);
      setPageFeedback('Credential deleted.');
    } catch {
      setPageFeedback('Network error while deleting credential.');
    } finally {
      setDeletingId(null);
    }
  }

  const tabs: Array<{ key: FilterMode; label: string }> = [
    { key: 'all', label: 'All' },
    { key: 'academic', label: 'Academic' },
    { key: 'company', label: 'Company' },
    { key: 'published', label: 'Published' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-[var(--color-border)] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
            Experience &amp; Proof · <span className="tabular-nums">{credentials.length}</span> total
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-[var(--color-text)] sm:text-3xl">
            Credentials
          </h1>
        </div>

        <button
          type="button"
          onClick={(event) => openCreate(event.currentTarget)}
          className={adminPrimaryButtonClass}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>New Credential</span>
        </button>
      </div>

      {pageFeedback && (
        <p role="status" className="text-sm font-medium text-[var(--color-primary)]">
          {pageFeedback}
        </p>
      )}

      <div role="tablist" aria-label="Filter credentials" className="flex flex-wrap gap-1.5">
        {tabs.map((tab) => {
          const active = filter === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(tab.key)}
              className={`theme-transition min-h-[40px] cursor-pointer rounded-lg px-3.5 text-sm font-medium ${
                active
                  ? 'bg-[var(--color-accent-soft)] text-[var(--color-primary)]'
                  : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-soft)] hover:text-[var(--color-text)]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="border-t border-[var(--color-border)] py-12 text-center">
          <p className="text-sm text-[var(--color-text-secondary)]">
            No credentials found for this view.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
          {filtered.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0 space-y-1">
                <h2 className="text-base font-semibold text-[var(--color-text)]">{item.title}</h2>
                <p className="text-xs text-[var(--color-text-secondary)]">
                  {item.issuer} · {item.credential_type}
                  {item.issuer_context === 'academic' && item.department
                    ? ` · ${item.department}`
                    : ''}
                  {item.issuer_context === 'company' && item.role ? ` · ${item.role}` : ''}
                </p>
                <p className="text-xs tabular-nums text-[var(--color-text-muted)]">
                  Issued {formatShortDate(item.issued_at)} ·{' '}
                  <span className={statusTextColor(item.published ? 'published' : 'draft')}>
                    {item.published ? 'Published' : 'Draft'}
                  </span>
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={(event) => openEdit(item, event.currentTarget)}
                  className={adminSecondaryButtonClass}
                >
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                  <span>Edit</span>
                </button>

                {confirmDeleteId === item.id ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      disabled={deletingId === item.id}
                      className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg bg-red-600 px-3.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                    >
                      {deletingId === item.id ? 'Deleting…' : 'Confirm'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(null)}
                      className={adminSecondaryButtonClass}
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(item.id)}
                    className={adminGhostDangerButtonClass}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    <span>Delete</span>
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      <AccessibleDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        labelledBy="credential-dialog-title"
        triggerRef={triggerRef}
        panelClassName="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--color-border)] px-5 py-4 sm:px-6">
          <h2
            id="credential-dialog-title"
            className="text-lg font-semibold text-[var(--color-text)]"
          >
            {form.id ? 'Edit Credential' : 'New Credential'}
          </h2>
          <button
            type="button"
            onClick={() => setDialogOpen(false)}
            aria-label="Close dialog"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[var(--color-text-muted)] hover:bg-[var(--color-surface-soft)]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSave} className="flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
          {formError && (
            <p
              role="alert"
              className="rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-sm text-red-700 dark:text-red-300"
            >
              {formError}
            </p>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="cred-title" className={adminLabelClass}>
                Title
              </label>
              <input
                id="cred-title"
                required
                value={form.title}
                onChange={(event) => {
                  const title = event.target.value;
                  setForm((prev) => ({
                    ...prev,
                    title,
                    slug: slugTouched ? prev.slug : slugify(title),
                  }));
                }}
                className={adminInputClass}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="cred-slug" className={adminLabelClass}>
                Slug
              </label>
              <input
                id="cred-slug"
                required
                value={form.slug}
                onChange={(event) => {
                  setSlugTouched(true);
                  setForm((prev) => ({ ...prev, slug: event.target.value }));
                }}
                className={adminInputClass}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="cred-type" className={adminLabelClass}>
                Document Type
              </label>
              <select
                id="cred-type"
                value={form.credential_type}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    credential_type: event.target.value as CredentialRow['credential_type'],
                  }))
                }
                className={adminSelectClass}
              >
                <option value="Recommendation Letter">Recommendation Letter</option>
                <option value="Experience Letter">Experience Letter</option>
                <option value="Certificate of Appreciation">Certificate of Appreciation</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="cred-context" className={adminLabelClass}>
                Issuer Context
              </label>
              <select
                id="cred-context"
                value={form.issuer_context}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    issuer_context: event.target.value as CredentialRow['issuer_context'],
                  }))
                }
                className={adminSelectClass}
              >
                <option value="academic">Academic</option>
                <option value="company">Company</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="cred-issuer" className={adminLabelClass}>
                Issuer Organization
              </label>
              <input
                id="cred-issuer"
                required
                value={form.issuer}
                onChange={(event) => setForm((prev) => ({ ...prev, issuer: event.target.value }))}
                className={adminInputClass}
              />
            </div>

            {form.issuer_context === 'academic' && (
              <div className="space-y-1.5">
                <label htmlFor="cred-dept" className={adminLabelClass}>
                  Department
                </label>
                <input
                  id="cred-dept"
                  required
                  value={form.department}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, department: event.target.value }))
                  }
                  className={adminInputClass}
                />
              </div>
            )}

            {form.issuer_context === 'company' && (
              <div className="space-y-1.5">
                <label htmlFor="cred-role" className={adminLabelClass}>
                  Role
                </label>
                <input
                  id="cred-role"
                  required
                  value={form.role}
                  onChange={(event) => setForm((prev) => ({ ...prev, role: event.target.value }))}
                  className={adminInputClass}
                />
              </div>
            )}

            {form.issuer_context === 'other' && (
              <div className="space-y-1.5">
                <label htmlFor="cred-signatory" className={adminLabelClass}>
                  Signatory (optional)
                </label>
                <input
                  id="cred-signatory"
                  value={form.signatory}
                  onChange={(event) =>
                    setForm((prev) => ({ ...prev, signatory: event.target.value }))
                  }
                  className={adminInputClass}
                />
              </div>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label htmlFor="cred-issued" className={adminLabelClass}>
                Issued Date
              </label>
              <input
                id="cred-issued"
                type="date"
                required
                value={form.issued_at}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, issued_at: event.target.value }))
                }
                className={adminInputClass}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="cred-start" className={adminLabelClass}>
                Period Start
              </label>
              <input
                id="cred-start"
                type="date"
                value={form.period_start}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, period_start: event.target.value }))
                }
                className={adminInputClass}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="cred-end" className={adminLabelClass}>
                Period End
              </label>
              <input
                id="cred-end"
                type="date"
                value={form.period_end}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, period_end: event.target.value }))
                }
                className={adminInputClass}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="cred-period-label" className={adminLabelClass}>
                Period Label (optional)
              </label>
              <input
                id="cred-period-label"
                value={form.period_label}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, period_label: event.target.value }))
                }
                placeholder="2023 – 2024"
                className={adminInputClass}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="cred-ref" className={adminLabelClass}>
                Reference Code (optional)
              </label>
              <input
                id="cred-ref"
                value={form.reference_code}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, reference_code: event.target.value }))
                }
                className={adminInputClass}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="cred-summary" className={adminLabelClass}>
              Summary
            </label>
            <textarea
              id="cred-summary"
              required
              rows={3}
              value={form.summary}
              onChange={(event) => setForm((prev) => ({ ...prev, summary: event.target.value }))}
              className={adminTextareaClass}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="cred-highlights" className={adminLabelClass}>
              Highlights (one per line)
            </label>
            <textarea
              id="cred-highlights"
              rows={3}
              value={form.highlightsText}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, highlightsText: event.target.value }))
              }
              className={adminTextareaClass}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="cred-preview" className={adminLabelClass}>
                Preview Image Path / URL
              </label>
              <input
                id="cred-preview"
                value={form.preview_storage_key}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, preview_storage_key: event.target.value }))
                }
                placeholder="/images/credentials/..."
                className={adminInputClass}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="cred-doc" className={adminLabelClass}>
                PDF Document Path / URL
              </label>
              <input
                id="cred-doc"
                value={form.document_storage_key}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, document_storage_key: event.target.value }))
                }
                placeholder="/assets/aistudio/..."
                className={adminInputClass}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label htmlFor="cred-orientation" className={adminLabelClass}>
                Orientation
              </label>
              <select
                id="cred-orientation"
                value={form.orientation}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    orientation: event.target.value as 'portrait' | 'landscape',
                  }))
                }
                className={adminSelectClass}
              >
                <option value="portrait">Portrait</option>
                <option value="landscape">Landscape</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="cred-order" className={adminLabelClass}>
                Sort Order
              </label>
              <input
                id="cred-order"
                type="number"
                min={0}
                max={9999}
                value={form.sort_order}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    sort_order: Number.parseInt(event.target.value, 10) || 0,
                  }))
                }
                className={`${adminInputClass} tabular-nums`}
              />
            </div>

            <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 self-end text-sm text-[var(--color-text)]">
              <input
                type="checkbox"
                checked={form.published}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, published: event.target.checked }))
                }
                className="h-4 w-4 accent-[var(--color-primary)]"
              />
              <span>Published</span>
            </label>
          </div>

          <div className="flex flex-col-reverse gap-2.5 border-t border-[var(--color-border)] pt-4 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => setDialogOpen(false)}
              className={adminSecondaryButtonClass}
            >
              Cancel
            </button>
            <button type="submit" disabled={saving} className={adminPrimaryButtonClass}>
              {saving ? 'Saving…' : form.id ? 'Save Changes' : 'Create Credential'}
            </button>
          </div>
        </form>
      </AccessibleDialog>
    </div>
  );
}
