'use client';

import { useMemo, useRef, useState, type FormEvent } from 'react';
import { Pencil, Plus, Search, Trash2, X } from 'lucide-react';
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
  formatStatusLabel,
  slugify,
  splitCommaList,
  splitLines,
  statusTextColor,
} from './ui';

type ProjectRow = Database['public']['Tables']['projects']['Row'];
type FilterMode = 'all' | 'published' | 'draft' | 'featured';

interface ProjectFormState {
  id?: string;
  title: string;
  slug: string;
  subtitle: string;
  role: string;
  category: string;
  status: 'concept' | 'in_progress' | 'completed';
  summary: string;
  description: string;
  cover_storage_key: string;
  cover_alt: string;
  technologiesText: string;
  highlightsText: string;
  repository_url: string;
  live_url: string;
  featured: boolean;
  published: boolean;
  sort_order: number;
}

const EMPTY_FORM: ProjectFormState = {
  title: '',
  slug: '',
  subtitle: '',
  role: 'Full-Stack Developer',
  category: 'Web Application',
  status: 'completed',
  summary: '',
  description: '',
  cover_storage_key: '',
  cover_alt: '',
  technologiesText: '',
  highlightsText: '',
  repository_url: '',
  live_url: '',
  featured: false,
  published: true,
  sort_order: 0,
};

function rowToForm(row: ProjectRow): ProjectFormState {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    subtitle: row.subtitle ?? '',
    role: row.role,
    category: row.category,
    status: row.status,
    summary: row.summary,
    description: row.description,
    cover_storage_key: row.cover_storage_key ?? '',
    cover_alt: row.cover_alt ?? '',
    technologiesText: row.technologies.join(', '),
    highlightsText: row.highlights.join('\n'),
    repository_url: row.repository_url ?? '',
    live_url: row.live_url ?? '',
    featured: row.featured,
    published: row.published,
    sort_order: row.sort_order,
  };
}

export function ProjectsManager({ initialProjects }: { initialProjects: ProjectRow[] }) {
  const [projects, setProjects] = useState<ProjectRow[]>(initialProjects);
  const [filter, setFilter] = useState<FilterMode>('all');
  const [query, setQuery] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState<ProjectFormState>(EMPTY_FORM);
  const [slugTouched, setSlugTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [pageFeedback, setPageFeedback] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      if (filter === 'published' && !project.published) return false;
      if (filter === 'draft' && project.published) return false;
      if (filter === 'featured' && !project.featured) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.slug.toLowerCase().includes(q)
      );
    });
  }, [projects, filter, query]);

  function openCreate(button: HTMLElement | null) {
    triggerRef.current = button;
    setForm(EMPTY_FORM);
    setSlugTouched(false);
    setFormError(null);
    setDialogOpen(true);
  }

  function openEdit(project: ProjectRow, button: HTMLElement | null) {
    triggerRef.current = button;
    setForm(rowToForm(project));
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
      subtitle: form.subtitle || null,
      role: form.role,
      category: form.category,
      status: form.status,
      summary: form.summary,
      description: form.description,
      cover_storage_key: form.cover_storage_key || null,
      cover_alt: form.cover_alt || null,
      technologies: splitCommaList(form.technologiesText),
      highlights: splitLines(form.highlightsText),
      repository_url: form.repository_url || null,
      live_url: form.live_url || null,
      featured: form.featured,
      published: form.published,
      sort_order: Number.isFinite(form.sort_order) ? form.sort_order : 0,
    };

    try {
      const response = await fetch('/api/admin/projects', {
        method: form.id ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const body = (await response.json().catch(() => ({}))) as {
        project?: ProjectRow;
        error?: string;
      };

      if (!response.ok || !body.project) {
        setFormError(body.error ?? 'Could not save project.');
        setSaving(false);
        return;
      }

      const saved = body.project;
      setProjects((prev) => {
        const next = form.id
          ? prev.map((item) => (item.id === saved.id ? saved : item))
          : [saved, ...prev];
        return [...next].sort((a, b) => a.sort_order - b.sort_order);
      });

      setPageFeedback(form.id ? 'Project updated.' : 'Project created.');
      setDialogOpen(false);
    } catch {
      setFormError('Network error while saving project.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    setDeletingId(id);
    setPageFeedback(null);
    try {
      const response = await fetch(`/api/admin/projects?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      const body = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        setPageFeedback(body.error ?? 'Failed to delete project.');
        return;
      }
      setProjects((prev) => prev.filter((item) => item.id !== id));
      setConfirmDeleteId(null);
      setPageFeedback('Project deleted.');
    } catch {
      setPageFeedback('Network error while deleting project.');
    } finally {
      setDeletingId(null);
    }
  }

  const tabs: Array<{ key: FilterMode; label: string }> = [
    { key: 'all', label: 'All' },
    { key: 'published', label: 'Published' },
    { key: 'draft', label: 'Draft' },
    { key: 'featured', label: 'Featured' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-[var(--color-border)] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
            Portfolio · <span className="tabular-nums">{projects.length}</span> total
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-[var(--color-text)] sm:text-3xl">
            Projects
          </h1>
        </div>

        <button
          type="button"
          onClick={(event) => openCreate(event.currentTarget)}
          className={adminPrimaryButtonClass}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>New Project</span>
        </button>
      </div>

      {pageFeedback && (
        <p role="status" className="text-sm font-medium text-[var(--color-primary)]">
          {pageFeedback}
        </p>
      )}

      {/* Filter Tabs & Search */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="tablist" aria-label="Filter projects" className="flex flex-wrap gap-1.5">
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

        <div className="relative w-full sm:w-64">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-muted)]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects..."
            aria-label="Search projects"
            className={`${adminInputClass} pl-9`}
          />
        </div>
      </div>

      {/* Empty State */}
      {filtered.length === 0 ? (
        <div className="border-t border-[var(--color-border)] py-12 text-center">
          <p className="text-sm text-[var(--color-text-secondary)]">
            No projects match the current filter.
          </p>
        </div>
      ) : (
        <>
          {/* Mobile Stacked List */}
          <ul className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)] md:hidden">
            {filtered.map((project) => (
              <li key={project.id} className="space-y-3 py-4">
                <div className="space-y-1">
                  <div className="flex items-start justify-between gap-3">
                    <h2 className="text-base font-semibold text-[var(--color-text)]">
                      {project.title}
                    </h2>
                    <span className="shrink-0 text-xs tabular-nums text-[var(--color-text-muted)]">
                      #{project.sort_order}
                    </span>
                  </div>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    {project.category} ·{' '}
                    <span className={statusTextColor(project.published ? 'published' : 'draft')}>
                      {project.published ? 'Published' : 'Draft'}
                    </span>
                    {' · '}
                    {formatStatusLabel(project.status)}
                    {project.featured ? ' · Featured' : ''}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={(event) => openEdit(project, event.currentTarget)}
                    className={adminSecondaryButtonClass}
                  >
                    <Pencil className="h-4 w-4" aria-hidden="true" />
                    <span>Edit</span>
                  </button>

                  {confirmDeleteId === project.id ? (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleDelete(project.id)}
                        disabled={deletingId === project.id}
                        className="theme-transition inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg bg-red-600 px-3.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                      >
                        {deletingId === project.id ? 'Deleting…' : 'Confirm'}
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
                      onClick={() => setConfirmDeleteId(project.id)}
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

          {/* Desktop Clean Table */}
          <div className="hidden overflow-x-auto border-y border-[var(--color-border)] md:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-[var(--color-border)] text-xs uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
                <tr>
                  <th className="py-3 pr-4 font-medium">Project</th>
                  <th className="py-3 px-4 font-medium">Category</th>
                  <th className="py-3 px-4 font-medium">State</th>
                  <th className="py-3 px-4 font-medium text-right">Order</th>
                  <th className="py-3 pl-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {filtered.map((project) => (
                  <tr
                    key={project.id}
                    className="theme-transition hover:bg-[var(--color-surface-soft)]/50"
                  >
                    <td className="py-4 pr-4">
                      <p className="font-semibold text-[var(--color-text)]">{project.title}</p>
                      <p className="mt-0.5 text-xs text-[var(--color-text-muted)]">
                        /{project.slug}
                        {project.featured ? ' · Featured' : ''}
                      </p>
                    </td>
                    <td className="py-4 px-4 text-[var(--color-text-secondary)]">
                      {project.category}
                    </td>
                    <td className="py-4 px-4 text-xs">
                      <span
                        className={`font-medium ${statusTextColor(
                          project.published ? 'published' : 'draft',
                        )}`}
                      >
                        {project.published ? 'Published' : 'Draft'}
                      </span>
                      <span className="text-[var(--color-text-muted)]">
                        {' · '}
                        {formatStatusLabel(project.status)}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right tabular-nums text-[var(--color-text-secondary)]">
                      {project.sort_order}
                    </td>
                    <td className="py-4 pl-4 text-right">
                      {confirmDeleteId === project.id ? (
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleDelete(project.id)}
                            disabled={deletingId === project.id}
                            className="inline-flex min-h-[40px] cursor-pointer items-center rounded-lg bg-red-600 px-3 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                          >
                            {deletingId === project.id ? 'Deleting…' : 'Confirm'}
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="inline-flex min-h-[40px] cursor-pointer items-center rounded-lg border border-[var(--color-border)] px-3 text-xs font-medium text-[var(--color-text-secondary)]"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={(event) => openEdit(project, event.currentTarget)}
                            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg px-3 text-xs font-medium text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-soft)] hover:text-[var(--color-text)]"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(project.id)}
                            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg px-3 text-xs font-medium text-red-600 hover:bg-red-500/10 dark:text-red-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Delete</span>
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {/* Create / Edit Dialog */}
      <AccessibleDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        labelledBy="project-dialog-title"
        triggerRef={triggerRef}
        panelClassName="flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--color-border)] px-5 py-4 sm:px-6">
          <h2 id="project-dialog-title" className="text-lg font-semibold text-[var(--color-text)]">
            {form.id ? 'Edit Project' : 'New Project'}
          </h2>
          <button
            type="button"
            onClick={() => setDialogOpen(false)}
            aria-label="Close dialog"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-[var(--color-text-muted)] hover:bg-[var(--color-surface-soft)] hover:text-[var(--color-text)]"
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
              <label htmlFor="proj-title" className={adminLabelClass}>
                Title
              </label>
              <input
                id="proj-title"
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
              <label htmlFor="proj-slug" className={adminLabelClass}>
                Slug
              </label>
              <input
                id="proj-slug"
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

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label htmlFor="proj-role" className={adminLabelClass}>
                Role
              </label>
              <input
                id="proj-role"
                required
                value={form.role}
                onChange={(event) => setForm((prev) => ({ ...prev, role: event.target.value }))}
                className={adminInputClass}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="proj-category" className={adminLabelClass}>
                Category
              </label>
              <input
                id="proj-category"
                required
                value={form.category}
                onChange={(event) => setForm((prev) => ({ ...prev, category: event.target.value }))}
                className={adminInputClass}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="proj-status" className={adminLabelClass}>
                Build Status
              </label>
              <select
                id="proj-status"
                value={form.status}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    status: event.target.value as ProjectFormState['status'],
                  }))
                }
                className={adminSelectClass}
              >
                <option value="completed">Completed</option>
                <option value="in_progress">In Progress</option>
                <option value="concept">Concept</option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="proj-subtitle" className={adminLabelClass}>
              Subtitle (optional)
            </label>
            <input
              id="proj-subtitle"
              value={form.subtitle}
              onChange={(event) => setForm((prev) => ({ ...prev, subtitle: event.target.value }))}
              className={adminInputClass}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="proj-summary" className={adminLabelClass}>
              Summary
            </label>
            <textarea
              id="proj-summary"
              required
              rows={2}
              value={form.summary}
              onChange={(event) => setForm((prev) => ({ ...prev, summary: event.target.value }))}
              className={adminTextareaClass}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="proj-desc" className={adminLabelClass}>
              Description
            </label>
            <textarea
              id="proj-desc"
              required
              rows={4}
              value={form.description}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, description: event.target.value }))
              }
              className={adminTextareaClass}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="proj-cover" className={adminLabelClass}>
                Cover Image Path or URL
              </label>
              <input
                id="proj-cover"
                value={form.cover_storage_key}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, cover_storage_key: event.target.value }))
                }
                placeholder="/images/covers/..."
                className={adminInputClass}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="proj-cover-alt" className={adminLabelClass}>
                Cover Alt Text
              </label>
              <input
                id="proj-cover-alt"
                value={form.cover_alt}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, cover_alt: event.target.value }))
                }
                className={adminInputClass}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="proj-tech" className={adminLabelClass}>
              Technologies (comma-separated)
            </label>
            <input
              id="proj-tech"
              value={form.technologiesText}
              onChange={(event) =>
                setForm((prev) => ({ ...prev, technologiesText: event.target.value }))
              }
              placeholder="Next.js, TypeScript, Supabase, Tailwind CSS"
              className={adminInputClass}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="proj-highlights" className={adminLabelClass}>
              Highlights (one per line)
            </label>
            <textarea
              id="proj-highlights"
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
              <label htmlFor="proj-repo" className={adminLabelClass}>
                Repository URL (HTTPS, optional)
              </label>
              <input
                id="proj-repo"
                type="url"
                value={form.repository_url}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, repository_url: event.target.value }))
                }
                placeholder="https://github.com/..."
                className={adminInputClass}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="proj-live" className={adminLabelClass}>
                Live URL (HTTPS, optional)
              </label>
              <input
                id="proj-live"
                type="url"
                value={form.live_url}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, live_url: event.target.value }))
                }
                placeholder="https://..."
                className={adminInputClass}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label htmlFor="proj-order" className={adminLabelClass}>
                Sort Order
              </label>
              <input
                id="proj-order"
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

            <label className="flex min-h-[44px] cursor-pointer items-center gap-2.5 self-end text-sm text-[var(--color-text)]">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, featured: event.target.checked }))
                }
                className="h-4 w-4 accent-[var(--color-primary)]"
              />
              <span>Featured</span>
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
              {saving ? 'Saving…' : form.id ? 'Save Changes' : 'Create Project'}
            </button>
          </div>
        </form>
      </AccessibleDialog>
    </div>
  );
}
