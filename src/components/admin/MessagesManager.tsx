'use client';

import { useMemo, useRef, useState } from 'react';
import { Mail, Trash2, X } from 'lucide-react';
import { AccessibleDialog } from '@/components/ui/AccessibleDialog';
import type { Database } from '@/lib/supabase/database.types';
import {
  adminGhostDangerButtonClass,
  adminPrimaryButtonClass,
  adminSecondaryButtonClass,
  adminSelectClass,
  formatShortDate,
  formatStatusLabel,
  statusTextColor,
} from './ui';

type MessageRow = Database['public']['Tables']['contact_submissions']['Row'];
type StatusFilter = 'all' | 'new' | 'read' | 'replied' | 'archived';

export function MessagesManager({
  initialMessages,
}: {
  initialMessages: MessageRow[];
}) {
  const [messages, setMessages] = useState<MessageRow[]>(initialMessages);
  const [filter, setFilter] = useState<StatusFilter>('all');
  const [selected, setSelected] = useState<MessageRow | null>(null);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const filtered = useMemo(() => {
    if (filter === 'all') return messages;
    return messages.filter((msg) => msg.status === filter);
  }, [messages, filter]);

  async function updateStatus(id: string, status: MessageRow['status']) {
    setUpdatingId(id);
    setFeedback(null);
    try {
      const response = await fetch('/api/admin/messages', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id, status }),
      });
      const body = (await response.json().catch(() => ({}))) as {
        message?: MessageRow;
        error?: string;
      };
      if (!response.ok || !body.message) {
        setFeedback(body.error ?? 'Could not update message status.');
        return;
      }
      const updated = body.message;
      setMessages((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
      setSelected((prev) => (prev && prev.id === updated.id ? updated : prev));
      setFeedback(`Marked as ${formatStatusLabel(status)}.`);
    } catch {
      setFeedback('Network error while updating status.');
    } finally {
      setUpdatingId(null);
    }
  }

  async function handleDelete(id: string) {
    setDeletingId(id);
    setFeedback(null);
    try {
      const response = await fetch(`/api/admin/messages?id=${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      const body = (await response.json().catch(() => ({}))) as { error?: string };
      if (!response.ok) {
        setFeedback(body.error ?? 'Failed to delete message.');
        return;
      }
      setMessages((prev) => prev.filter((item) => item.id !== id));
      setConfirmDeleteId(null);
      setSelected((prev) => (prev && prev.id === id ? null : prev));
      setFeedback('Message deleted.');
    } catch {
      setFeedback('Network error while deleting message.');
    } finally {
      setDeletingId(null);
    }
  }

  function openMessage(msg: MessageRow, button: HTMLElement | null) {
    triggerRef.current = button;
    setSelected(msg);
    if (msg.status === 'new') {
      void updateStatus(msg.id, 'read');
    }
  }

  const tabs: Array<{ key: StatusFilter; label: string }> = [
    { key: 'all', label: 'All' },
    { key: 'new', label: 'New' },
    { key: 'read', label: 'Read' },
    { key: 'replied', label: 'Replied' },
    { key: 'archived', label: 'Archived' },
  ];

  return (
    <div className="space-y-6">
      <div className="border-b border-[var(--color-border)] pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
          Inbox · <span className="tabular-nums">{messages.length}</span> messages
        </p>
        <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-[var(--color-text)] sm:text-3xl">
          Messages
        </h1>
      </div>

      {feedback && (
        <p role="status" className="text-sm font-medium text-[var(--color-primary)]">
          {feedback}
        </p>
      )}

      <div role="tablist" aria-label="Filter messages" className="flex flex-wrap gap-1.5">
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
            No messages in this view.
          </p>
        </div>
      ) : (
        <ul className="divide-y divide-[var(--color-border)] border-y border-[var(--color-border)]">
          {filtered.map((msg) => (
            <li
              key={msg.id}
              className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <button
                type="button"
                onClick={(event) => openMessage(msg, event.currentTarget)}
                className="min-w-0 flex-1 cursor-pointer space-y-1 text-left"
              >
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <span
                    className={`text-base ${
                      msg.status === 'new'
                        ? 'font-semibold text-[var(--color-text)]'
                        : 'font-medium text-[var(--color-text)]'
                    }`}
                  >
                    {msg.subject}
                  </span>
                  <span className={`text-xs font-medium ${statusTextColor(msg.status)}`}>
                    {formatStatusLabel(msg.status)}
                  </span>
                </div>
                <p className="line-clamp-1 text-sm text-[var(--color-text-secondary)]">
                  {msg.message}
                </p>
                <p className="text-xs tabular-nums text-[var(--color-text-muted)]">
                  {msg.name} · {msg.email} · {formatShortDate(msg.created_at)}
                </p>
              </button>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={(event) => openMessage(msg, event.currentTarget)}
                  className={adminSecondaryButtonClass}
                >
                  Open
                </button>
                {confirmDeleteId === msg.id ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleDelete(msg.id)}
                      disabled={deletingId === msg.id}
                      className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg bg-red-600 px-3.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                    >
                      {deletingId === msg.id ? 'Deleting…' : 'Confirm'}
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
                    onClick={() => setConfirmDeleteId(msg.id)}
                    aria-label={`Delete message from ${msg.name}`}
                    className={adminGhostDangerButtonClass}
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* Message Viewer Dialog */}
      <AccessibleDialog
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        labelledBy="message-dialog-title"
        triggerRef={triggerRef}
        panelClassName="flex max-h-[90vh] w-full max-w-xl flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl"
      >
        {selected && (
          <>
            <div className="flex items-start justify-between gap-4 border-b border-[var(--color-border)] px-5 py-4 sm:px-6">
              <div className="min-w-0">
                <h2
                  id="message-dialog-title"
                  className="text-lg font-semibold text-[var(--color-text)]"
                >
                  {selected.subject}
                </h2>
                <p className="mt-1 text-xs tabular-nums text-[var(--color-text-muted)]">
                  {selected.name} · {selected.email} · {formatShortDate(selected.created_at)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close message"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[var(--color-text-muted)] hover:bg-[var(--color-surface-soft)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
              <p className="whitespace-pre-line text-sm leading-relaxed text-[var(--color-text)]">
                {selected.message}
              </p>
            </div>

            <div className="flex flex-col gap-3 border-t border-[var(--color-border)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <select
                aria-label="Message status"
                value={selected.status}
                disabled={updatingId === selected.id}
                onChange={(event) =>
                  updateStatus(selected.id, event.target.value as MessageRow['status'])
                }
                className={`${adminSelectClass} sm:w-40`}
              >
                <option value="new">New</option>
                <option value="read">Read</option>
                <option value="replied">Replied</option>
                <option value="archived">Archived</option>
              </select>

              <a
                href={`mailto:${encodeURIComponent(selected.email)}?subject=${encodeURIComponent(
                  `Re: ${selected.subject}`,
                )}`}
                onClick={() => void updateStatus(selected.id, 'replied')}
                className={adminPrimaryButtonClass}
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Reply by Email</span>
              </a>
            </div>
          </>
        )}
      </AccessibleDialog>
    </div>
  );
}
