'use client';

import { useMemo, useRef, useState, type FormEvent } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Pencil,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { AccessibleDialog } from '@/components/ui/AccessibleDialog';
import type { Database, Json } from '@/lib/supabase/database.types';
import {
  adminGhostDangerButtonClass,
  adminInputClass,
  adminLabelClass,
  adminPrimaryButtonClass,
  adminSecondaryButtonClass,
  adminSelectClass,
  adminTextareaClass,
  formatShortDate,
  formatStatusLabel,
  slugify,
  splitLines,
  statusTextColor,
} from './ui';

type BlockType = Database['public']['Tables']['blog_content_blocks']['Row']['block_type'];

export interface AdminCategoryItem {
  id: string;
  name: string;
  slug: string;
  content_style: 'technical' | 'lifestyle';
}

export interface AdminBlogRow {
  id: string;
  category_id: string;
  slug: string;
  title: string;
  excerpt: string;
  status: 'draft' | 'published' | 'archived';
  published_at: string | null;
  read_time_minutes: number | null;
  overview: string | null;
  key_points: string[];
  takeaways: string[];
  cover_storage_key: string | null;
  cover_alt: string | null;
  seo_title: string | null;
  seo_description: string | null;
  featured: boolean;
  sort_order: number;
  blog_categories: AdminCategoryItem | AdminCategoryItem[] | null;
  blog_content_blocks: Array<{
    id?: string;
    position: number;
    block_type: BlockType;
    payload: Json;
  }>;
}

interface EditableBlock {
  clientId: string;
  block_type: BlockType;
  text: string;
  secondary: string; // attribution | caption | url | language
  extra: string; // alt (for image)
  ordered: boolean; // for list
}

interface BlogFormState {
  id?: string;
  category_id: string;
  title: string;
  slug: string;
  excerpt: string;
  status: 'draft' | 'published' | 'archived';
  read_time_minutes: number;
  overview: string;
  keyPointsText: string;
  takeawaysText: string;
  cover_storage_key: string;
  cover_alt: string;
  seo_title: string;
  seo_description: string;
  featured: boolean;
  sort_order: number;
  blocks: EditableBlock[];
}

type StatusFilter = 'all' | 'published' | 'draft' | 'archived';

function asRecord(value: Json): Record<string, unknown> {
  if (value && typeof value === 'object' && !Array.isArray(value)) {
    return value as Record<string, unknown>;
  }
  return {};
}

function createBlock(type: BlockType, index: number): EditableBlock {
  return {
    clientId: `new-${type}-${Date.now()}-${index}`,
    block_type: type,
    text: '',
    secondary: '',
    extra: '',
    ordered: false,
  };
}

function blockRowToEditable(
  row: AdminBlogRow['blog_content_blocks'][number],
  index: number,
): EditableBlock {
  const payload = asRecord(row.payload);
  switch (row.block_type) {
    case 'quote':
      return {
        clientId: row.id ?? `b-${index}`,
        block_type: 'quote',
        text: typeof payload.text === 'string' ? payload.text : '',
        secondary: typeof payload.attribution === 'string' ? payload.attribution : '',
        extra: '',
        ordered: false,
      };
    case 'image':
      return {
        clientId: row.id ?? `b-${index}`,
        block_type: 'image',
        text: typeof payload.storageKey === 'string' ? payload.storageKey : '',
        secondary: typeof payload.caption === 'string' ? payload.caption : '',
        extra: typeof payload.alt === 'string' ? payload.alt : '',
        ordered: false,
      };
    case 'link':
      return {
        clientId: row.id ?? `b-${index}`,
        block_type: 'link',
        text: typeof payload.label === 'string' ? payload.label : '',
        secondary: typeof payload.url === 'string' ? payload.url : '',
        extra: '',
        ordered: false,
      };
    case 'list':
      return {
        clientId: row.id ?? `b-${index}`,
        block_type: 'list',
        text: Array.isArray(payload.items)
          ? payload.items.filter((i): i is string => typeof i === 'string').join('\n')
          : '',
        secondary: '',
        extra: '',
        ordered: Boolean(payload.ordered),
      };
    case 'code':
      return {
        clientId: row.id ?? `b-${index}`,
        block_type: 'code',
        text: typeof payload.code === 'string' ? payload.code : '',
        secondary: typeof payload.language === 'string' ? payload.language : '',
        extra: '',
        ordered: false,
      };
    case 'heading':
    case 'paragraph':
    default:
      return {
        clientId: row.id ?? `b-${index}`,
        block_type: row.block_type,
        text: typeof payload.text === 'string' ? payload.text : '',
        secondary: '',
        extra: '',
        ordered: false,
      };
  }
}

function editableToApiBlock(block: EditableBlock) {
  switch (block.block_type) {
    case 'quote':
      return {
        block_type: 'quote' as const,
        payload: {
          text: block.text.trim(),
          ...(block.secondary.trim() ? { attribution: block.secondary.trim() } : {}),
        },
      };
    case 'image':
      return {
        block_type: 'image' as const,
        payload: {
          storageKey: block.text.trim(),
          alt: block.extra.trim(),
          ...(block.secondary.trim() ? { caption: block.secondary.trim() } : {}),
        },
      };
    case 'link':
      return {
        block_type: 'link' as const,
        payload: {
          label: block.text.trim(),
          url: block.secondary.trim(),
        },
      };
    case 'list':
      return {
        block_type: 'list' as const,
        payload: {
          ordered: block.ordered,
          items: splitLines(block.text),
        },
      };
    case 'code':
      return {
        block_type: 'code' as const,
        payload: {
          code: block.text,
          ...(block.secondary.trim() ? { language: block.secondary.trim() } : {}),
        },
      };
    case 'heading':
      return {
        block_type: 'heading' as const,
        payload: { text: block.text.trim() },
      };
    case 'paragraph':
    default:
      return {
        block_type: 'paragraph' as const,
        payload: { text: block.text.trim() },
      };
  }
}

function makeEmptyForm(defaultCategoryId: string): BlogFormState {
  return {
    category_id: defaultCategoryId,
    title: '',
    slug: '',
    excerpt: '',
    status: 'draft',
    read_time_minutes: 5,
    overview: '',
    keyPointsText: '',
    takeawaysText: '',
    cover_storage_key: '',
    cover_alt: '',
    seo_title: '',
    seo_description: '',
    featured: false,
    sort_order: 0,
    blocks: [],
  };
}

export function BlogsManager({
  initialPosts,
  categories,
}: {
  initialPosts: AdminBlogRow[];
  categories: AdminCategoryItem[];
}) {
  const [posts, setPosts] = useState<AdminBlogRow[]>(initialPosts);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [query, setQuery] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [form, setForm] = useState<BlogFormState>(() =>
    makeEmptyForm(categories[0]?.id ?? ''),
  );
  const [slugTouched, setSlugTouched] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [pageFeedback, setPageFeedback] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [newBlockType, setNewBlockType] = useState<BlockType>('paragraph');
  const triggerRef = useRef<HTMLElement | null>(null);

  const categoryNameById = useMemo(() => {
    const map = new Map<string, string>();
    for (const cat of categories) {
      map.set(cat.id, cat.name);
    }
    return map;
  }, [categories]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      if (statusFilter !== 'all' && post.status !== statusFilter) return false;
      if (categoryFilter !== 'all' && post.category_id !== categoryFilter) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.slug.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q)
      );
    });
  }, [posts, statusFilter, categoryFilter, query]);

  function openCreate(button: HTMLElement | null) {
    triggerRef.current = button;
    setForm(makeEmptyForm(categories[0]?.id ?? ''));
    setSlugTouched(false);
    setFormError(null);
    setDialogOpen(true);
  }

  function openEdit(post: AdminBlogRow, button: HTMLElement | null) {
    triggerRef.current = button;
    const sortedBlocks = [...(post.blog_content_blocks ?? [])].sort(
      (a, b) => a.position - b.position,
    );
    setForm({
      id: post.id,
      category_id: post.category_id,
      title: post.title,
      slug: post.slug,
      excerpt: post.excerpt,
      status: post.status,
      read_time_minutes: post.read_time_minutes ?? 5,
      overview: post.overview ?? '',
      keyPointsText: post.key_points.join('\n'),
      takeawaysText: post.takeaways.join('\n'),
      cover_storage_key: post.cover_storage_key ?? '',
      cover_alt: post.cover_alt ?? '',
      seo_title: post.seo_title ?? '',
      seo_description: post.seo_description ?? '',
      featured: post.featured,
      sort_order: post.sort_order,
      blocks: sortedBlocks.map((b, i) => blockRowToEditable(b, i)),
    });
    setSlugTouched(true);
    setFormError(null);
    setDialogOpen(true);
  }

  function addBlock() {
    setForm((prev) => ({
      ...prev,
      blocks: [...prev.blocks, createBlock(newBlockType, prev.blocks.length)],
    }));
  }

  function updateBlock(clientId: string, patch: Partial<EditableBlock>) {
    setForm((prev) => ({
      ...prev,
      blocks: prev.blocks.map((block) =>
        block.clientId === clientId ? { ...block, ...patch } : block,
      ),
    }));
  }

  function moveBlock(index: number, direction: -1 | 1) {
    setForm((prev) => {
      const target = index + direction;
      if (target < 0 || target >= prev.blocks.length) return prev;
      const next = [...prev.blocks];
      const [moved] = next.splice(index, 1);
      next.splice(target, 0, moved);
      return { ...prev, blocks: next };
    });
  }

  function removeBlock(clientId: string) {
    setForm((prev) => ({
      ...prev,
      blocks: prev.blocks.filter((block) => block.clientId !== clientId),
    }));
  }

  async function refreshFromApi() {
    const response = await fetch('/api/admin/blogs');
    if (!response.ok) return;
    const body = (await response.json()) as { posts?: AdminBlogRow[] };
    if (body.posts) setPosts(body.posts);
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setFormError(null);

    const payload = {
      id: form.id,
      category_id: form.category_id,
      title: form.title,
      slug: form.slug || slugify(form.title),
      excerpt: form.excerpt,
      status: form.status,
      read_time_minutes: Math.max(1, form.read_time_minutes || 5),
      overview: form.overview || null,
      key_points: splitLines(form.keyPointsText),
      takeaways: splitLines(form.takeawaysText),
      cover_storage_key: form.cover_storage_key || null,
      cover_alt: form.cover_alt || null,
      seo_title: form.seo_title || null,
      seo_description: form.seo_description || null,
      featured: form.featured,
      sort_order: Number.isFinite(form.sort_order) ? form.sort_order : 0,
      blocks: form.blocks.map(editableToApiBlock),
    };

    try {
      const response = await fetch('/api/admin/blogs', {
        method: form.id ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const body = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        setFormError(body.error ?? 'Could not save article.');
        setSaving(false);
        return;
      }

      await refreshFromApi();
      setPageFeedback(form.id ? 'Article updated.' : 'Article created.');
      setDialogOpen(false);
    } catch {
      setFormError('Network error while saving article.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    setDeletingId(id);
    setPageFeedback(null);
    try {
      const response = await fetch(`/api/admin/blogs?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      const body = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        setPageFeedback(body.error ?? 'Failed to delete article.');
        return;
      }
      setPosts((prev) => prev.filter((item) => item.id !== id));
      setConfirmDeleteId(null);
      setPageFeedback('Article deleted.');
    } catch {
      setPageFeedback('Network error while deleting article.');
    } finally {
      setDeletingId(null);
    }
  }

  const statusTabs: Array<{ key: StatusFilter; label: string }> = [
    { key: 'all', label: 'All' },
    { key: 'published', label: 'Published' },
    { key: 'draft', label: 'Draft' },
    { key: 'archived', label: 'Archived' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-[var(--color-border)] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
            Writing · <span className="tabular-nums">{posts.length}</span> articles
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-[var(--color-text)] sm:text-3xl">
            Blogs
          </h1>
        </div>

        <button
          type="button"
          onClick={(event) => openCreate(event.currentTarget)}
          disabled={categories.length === 0}
          className={adminPrimaryButtonClass}
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>New Article</span>
        </button>
      </div>

      {categories.length === 0 && (
        <p className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-soft)] px-4 py-3 text-sm text-[var(--color-text-secondary)]">
          No blog categories found yet. Run your database seed script to add categories before creating articles.
        </p>
      )}

      {pageFeedback && (
        <p role="status" className="text-sm font-medium text-[var(--color-primary)]">
          {pageFeedback}
        </p>
      )}

      {/* Filters */}
      <div className="space-y-3">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div role="tablist" aria-label="Filter articles by status" className="flex flex-wrap gap-1.5">
            {statusTabs.map((tab) => {
              const active = statusFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setStatusFilter(tab.key)}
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
              placeholder="Search articles..."
              aria-label="Search articles"
              className={`${adminInputClass} pl-9`}
            />
          </div>
        </div>

        {categories.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className={`min-h-[36px] cursor-pointer rounded-lg px-3 text-xs font-medium ${
                categoryFilter === 'all'
                  ? 'bg-[var(--color-surface-soft)] text-[var(--color-text)]'
                  : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryFilter(cat.id)}
                className={`min-h-[36px] cursor-pointer rounded-lg px-3 text-xs font-medium ${
                  categoryFilter === cat.id
                    ? 'bg-[var(--color-surface-soft)] text-[var(--color-primary)]'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-text)]'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="border-t border-[var(--color-border)] py-12 text-center">
          <p className="text-sm text-[var(--color-text-secondary)]">
            No articles match the current filter.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
          {filtered.map((post) => (
            <li
              key={post.id}
              className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0 space-y-1">
                <h2 className="text-base font-semibold text-[var(--color-text)]">{post.title}</h2>
                <p className="line-clamp-1 text-sm text-[var(--color-text-secondary)]">
                  {post.excerpt}
                </p>
                <p className="text-xs tabular-nums text-[var(--color-text-muted)]">
                  {categoryNameById.get(post.category_id) ?? 'Uncategorized'}
                  {' · '}
                  <span className={statusTextColor(post.status)}>
                    {formatStatusLabel(post.status)}
                  </span>
                  {' · '}
                  {post.blog_content_blocks.length} blocks
                  {post.published_at ? ` · ${formatShortDate(post.published_at)}` : ''}
                  {post.featured ? ' · Featured' : ''}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={(event) => openEdit(post, event.currentTarget)}
                  className={adminSecondaryButtonClass}
                >
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                  <span>Edit</span>
                </button>

                {confirmDeleteId === post.id ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleDelete(post.id)}
                      disabled={deletingId === post.id}
                      className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg bg-red-600 px-3.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                    >
                      {deletingId === post.id ? 'Deleting…' : 'Confirm'}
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
                    onClick={() => setConfirmDeleteId(post.id)}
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

      {/* Article Editor Dialog */}
      <AccessibleDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        labelledBy="blog-dialog-title"
        triggerRef={triggerRef}
        panelClassName="flex max-h-[94vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl"
      >
        <div className="flex items-center justify-between border-b border-[var(--color-border)] px-5 py-4 sm:px-6">
          <h2 id="blog-dialog-title" className="text-lg font-semibold text-[var(--color-text)]">
            {form.id ? 'Edit Article' : 'New Article'}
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

        <form onSubmit={handleSave} className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
          {formError && (
            <p
              role="alert"
              className="rounded-lg border border-red-500/30 bg-red-500/10 px-3.5 py-2.5 text-sm text-red-700 dark:text-red-300"
            >
              {formError}
            </p>
          )}

          {/* Core metadata */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="blog-title" className={adminLabelClass}>
                Title
              </label>
              <input
                id="blog-title"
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
              <label htmlFor="blog-slug" className={adminLabelClass}>
                Slug
              </label>
              <input
                id="blog-slug"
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
              <label htmlFor="blog-category" className={adminLabelClass}>
                Category
              </label>
              <select
                id="blog-category"
                required
                value={form.category_id}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, category_id: event.target.value }))
                }
                className={adminSelectClass}
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="blog-status" className={adminLabelClass}>
                Status
              </label>
              <select
                id="blog-status"
                value={form.status}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    status: event.target.value as BlogFormState['status'],
                  }))
                }
                className={adminSelectClass}
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="blog-read-time" className={adminLabelClass}>
                Read Time (min)
              </label>
              <input
                id="blog-read-time"
                type="number"
                min={1}
                max={180}
                value={form.read_time_minutes}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    read_time_minutes: Number.parseInt(event.target.value, 10) || 1,
                  }))
                }
                className={`${adminInputClass} tabular-nums`}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="blog-excerpt" className={adminLabelClass}>
              Excerpt
            </label>
            <textarea
              id="blog-excerpt"
              required
              rows={2}
              value={form.excerpt}
              onChange={(event) => setForm((prev) => ({ ...prev, excerpt: event.target.value }))}
              className={adminTextareaClass}
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="blog-overview" className={adminLabelClass}>
              Overview (optional)
            </label>
            <textarea
              id="blog-overview"
              rows={2}
              value={form.overview}
              onChange={(event) => setForm((prev) => ({ ...prev, overview: event.target.value }))}
              className={adminTextareaClass}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="blog-cover" className={adminLabelClass}>
                Cover Image Path / URL
              </label>
              <input
                id="blog-cover"
                value={form.cover_storage_key}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, cover_storage_key: event.target.value }))
                }
                placeholder="/images/covers/..."
                className={adminInputClass}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="blog-cover-alt" className={adminLabelClass}>
                Cover Alt Text
              </label>
              <input
                id="blog-cover-alt"
                value={form.cover_alt}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, cover_alt: event.target.value }))
                }
                className={adminInputClass}
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="blog-keypoints" className={adminLabelClass}>
                Key Points (one per line)
              </label>
              <textarea
                id="blog-keypoints"
                rows={3}
                value={form.keyPointsText}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, keyPointsText: event.target.value }))
                }
                className={adminTextareaClass}
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="blog-takeaways" className={adminLabelClass}>
                Takeaways (one per line)
              </label>
              <textarea
                id="blog-takeaways"
                rows={3}
                value={form.takeawaysText}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, takeawaysText: event.target.value }))
                }
                className={adminTextareaClass}
              />
            </div>
          </div>

          {/* Ordered Content Blocks Editor */}
          <div className="space-y-4 border-t border-[var(--color-border)] pt-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.08em] text-[var(--color-text)]">
                  Content Blocks (<span className="tabular-nums">{form.blocks.length}</span>)
                </h3>
                <p className="text-xs text-[var(--color-text-muted)]">
                  Ordered article body sections rendered on the reading page.
                </p>
              </div>

              <div className="flex items-center gap-2">
                <select
                  aria-label="Block type to add"
                  value={newBlockType}
                  onChange={(event) => setNewBlockType(event.target.value as BlockType)}
                  className={`${adminSelectClass} w-auto min-w-[140px]`}
                >
                  <option value="paragraph">Paragraph</option>
                  <option value="heading">Heading</option>
                  <option value="quote">Quote</option>
                  <option value="list">List</option>
                  <option value="code">Code</option>
                  <option value="link">Link</option>
                  <option value="image">Image</option>
                </select>
                <button
                  type="button"
                  onClick={addBlock}
                  className={adminSecondaryButtonClass}
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>Add</span>
                </button>
              </div>
            </div>

            {form.blocks.length === 0 ? (
              <p className="py-4 text-sm text-[var(--color-text-muted)]">
                No content blocks added yet. Choose a type above and click Add.
              </p>
            ) : (
              <ol className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
                {form.blocks.map((block, index) => (
                  <li key={block.clientId} className="space-y-3 py-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold uppercase tracking-[0.08em] text-[var(--color-primary)] tabular-nums">
                        {index + 1}. {block.block_type}
                      </span>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => moveBlock(index, -1)}
                          disabled={index === 0}
                          aria-label="Move block up"
                          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-soft)] disabled:opacity-40"
                        >
                          <ArrowUp className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveBlock(index, 1)}
                          disabled={index === form.blocks.length - 1}
                          aria-label="Move block down"
                          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-soft)] disabled:opacity-40"
                        >
                          <ArrowDown className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeBlock(block.clientId)}
                          aria-label="Remove block"
                          className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-red-600 hover:bg-red-500/10 dark:text-red-400"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {block.block_type === 'heading' && (
                      <input
                        value={block.text}
                        onChange={(event) =>
                          updateBlock(block.clientId, { text: event.target.value })
                        }
                        placeholder="Section heading"
                        required
                        className={adminInputClass}
                      />
                    )}

                    {block.block_type === 'paragraph' && (
                      <textarea
                        rows={3}
                        value={block.text}
                        onChange={(event) =>
                          updateBlock(block.clientId, { text: event.target.value })
                        }
                        placeholder="Paragraph text..."
                        required
                        className={adminTextareaClass}
                      />
                    )}

                    {block.block_type === 'quote' && (
                      <div className="space-y-2">
                        <textarea
                          rows={2}
                          value={block.text}
                          onChange={(event) =>
                            updateBlock(block.clientId, { text: event.target.value })
                          }
                          placeholder="Quoted text..."
                          required
                          className={adminTextareaClass}
                        />
                        <input
                          value={block.secondary}
                          onChange={(event) =>
                            updateBlock(block.clientId, { secondary: event.target.value })
                          }
                          placeholder="Attribution (optional)"
                          className={adminInputClass}
                        />
                      </div>
                    )}

                    {block.block_type === 'list' && (
                      <div className="space-y-2">
                        <textarea
                          rows={3}
                          value={block.text}
                          onChange={(event) =>
                            updateBlock(block.clientId, { text: event.target.value })
                          }
                          placeholder="One list item per line"
                          required
                          className={adminTextareaClass}
                        />
                        <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-[var(--color-text-secondary)]">
                          <input
                            type="checkbox"
                            checked={block.ordered}
                            onChange={(event) =>
                              updateBlock(block.clientId, { ordered: event.target.checked })
                            }
                            className="h-4 w-4 accent-[var(--color-primary)]"
                          />
                          <span>Numbered (ordered) list</span>
                        </label>
                      </div>
                    )}

                    {block.block_type === 'code' && (
                      <div className="space-y-2">
                        <input
                          value={block.secondary}
                          onChange={(event) =>
                            updateBlock(block.clientId, { secondary: event.target.value })
                          }
                          placeholder="Language (e.g. ts, sql, bash)"
                          className={adminInputClass}
                        />
                        <textarea
                          rows={4}
                          value={block.text}
                          onChange={(event) =>
                            updateBlock(block.clientId, { text: event.target.value })
                          }
                          placeholder="Paste code snippet..."
                          required
                          className={`${adminTextareaClass} font-mono text-xs`}
                        />
                      </div>
                    )}

                    {block.block_type === 'link' && (
                      <div className="grid gap-2 sm:grid-cols-2">
                        <input
                          value={block.text}
                          onChange={(event) =>
                            updateBlock(block.clientId, { text: event.target.value })
                          }
                          placeholder="Link label"
                          required
                          className={adminInputClass}
                        />
                        <input
                          value={block.secondary}
                          onChange={(event) =>
                            updateBlock(block.clientId, { secondary: event.target.value })
                          }
                          placeholder="https://... or /path"
                          required
                          className={adminInputClass}
                        />
                      </div>
                    )}

                    {block.block_type === 'image' && (
                      <div className="space-y-2">
                        <input
                          value={block.text}
                          onChange={(event) =>
                            updateBlock(block.clientId, { text: event.target.value })
                          }
                          placeholder="Image storage key or URL"
                          required
                          className={adminInputClass}
                        />
                        <div className="grid gap-2 sm:grid-cols-2">
                          <input
                            value={block.extra}
                            onChange={(event) =>
                              updateBlock(block.clientId, { extra: event.target.value })
                            }
                            placeholder="Alt text (required)"
                            required
                            className={adminInputClass}
                          />
                          <input
                            value={block.secondary}
                            onChange={(event) =>
                              updateBlock(block.clientId, { secondary: event.target.value })
                            }
                            placeholder="Caption (optional)"
                            className={adminInputClass}
                          />
                        </div>
                      </div>
                    )}
                  </li>
                ))}
              </ol>
            )}
          </div>

          <div className="grid gap-4 border-t border-[var(--color-border)] pt-5 sm:grid-cols-3">
            <div className="space-y-1.5">
              <label htmlFor="blog-order" className={adminLabelClass}>
                Sort Order
              </label>
              <input
                id="blog-order"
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
                checked={form.featured}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, featured: event.target.checked }))
                }
                className="h-4 w-4 accent-[var(--color-primary)]"
              />
              <span>Featured article</span>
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
              {saving ? 'Saving…' : form.id ? 'Save Changes' : 'Create Article'}
            </button>
          </div>
        </form>
      </AccessibleDialog>
    </div>
  );
}
