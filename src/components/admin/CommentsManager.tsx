'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ExternalLink, Trash2 } from 'lucide-react';
import {
  adminGhostDangerButtonClass,
  adminSecondaryButtonClass,
  formatShortDate,
} from './ui';

export interface AdminCommentItem {
  id: string;
  post_id: string;
  author_name: string;
  body: string;
  created_at: string;
  email: string | null;
  blog_posts: { title: string; slug: string } | Array<{ title: string; slug: string }> | null;
}

export function CommentsManager({
  initialComments,
}: {
  initialComments: AdminCommentItem[];
}) {
  const [comments, setComments] = useState<AdminCommentItem[]>(initialComments);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  async function handleDelete(id: string) {
    setDeletingId(id);
    setFeedback(null);
    try {
      const response = await fetch(`/api/admin/comments?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      const body = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        setFeedback(body.error ?? 'Failed to delete comment.');
        return;
      }
      setComments((prev) => prev.filter((item) => item.id !== id));
      setConfirmDeleteId(null);
      setFeedback('Comment removed.');
    } catch {
      setFeedback('Network error while deleting comment.');
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="border-b border-[var(--color-border)] pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
          Moderation · <span className="tabular-nums">{comments.length}</span> comments
        </p>
        <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-[var(--color-text)] sm:text-3xl">
          Comments
        </h1>
        <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">
          Commenter emails are stored privately and visible only to your authenticated owner session.
        </p>
      </div>

      {feedback && (
        <p role="status" className="text-sm font-medium text-[var(--color-primary)]">
          {feedback}
        </p>
      )}

      {comments.length === 0 ? (
        <div className="border-t border-[var(--color-border)] py-12 text-center">
          <p className="text-sm text-[var(--color-text-secondary)]">No comments submitted yet.</p>
        </div>
      ) : (
        <ul className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
          {comments.map((comment) => {
            const post = Array.isArray(comment.blog_posts)
              ? comment.blog_posts[0]
              : comment.blog_posts;
            return (
              <li
                key={comment.id}
                className="flex flex-col gap-4 py-5 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-sm">
                    <span className="font-semibold text-[var(--color-text)]">
                      {comment.author_name}
                    </span>
                    {comment.email && (
                      <span className="text-xs text-[var(--color-primary)]">{comment.email}</span>
                    )}
                    <span className="text-xs tabular-nums text-[var(--color-text-muted)]">
                      · {formatShortDate(comment.created_at)}
                    </span>
                  </div>

                  <p className="whitespace-pre-line text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {comment.body}
                  </p>

                  {post && (
                    <Link
                      href={`/blog/${post.slug}#comments`}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--color-text-muted)] hover:text-[var(--color-primary)]"
                    >
                      <span>{post.title}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  )}
                </div>

                <div className="shrink-0">
                  {confirmDeleteId === comment.id ? (
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleDelete(comment.id)}
                        disabled={deletingId === comment.id}
                        className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg bg-red-600 px-3.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                      >
                        {deletingId === comment.id ? 'Removing…' : 'Confirm'}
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
                      onClick={() => setConfirmDeleteId(comment.id)}
                      className={adminGhostDangerButtonClass}
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
