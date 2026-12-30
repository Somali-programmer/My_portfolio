'use client';

import Link from 'next/link';
import { ArrowUpRight, Mail, MessageSquare, Plus } from 'lucide-react';
import {
  adminSecondaryButtonClass,
  formatShortDate,
  formatStatusLabel,
  statusTextColor,
} from './ui';

export interface OverviewData {
  counts: {
    projectsTotal: number;
    projectsPublished: number;
    credentialsTotal: number;
    blogsTotal: number;
    blogsPublished: number;
    commentsTotal: number;
    messagesNew: number;
  };
  recentMessages: Array<{
    id: string;
    name: string;
    subject: string;
    status: string;
    created_at: string;
  }>;
  recentComments: Array<{
    id: string;
    author_name: string;
    body: string;
    created_at: string;
    blog_posts: { title: string; slug: string } | Array<{ title: string; slug: string }> | null;
  }>;
}

export function AdminOverviewClient({ data }: { data: OverviewData }) {
  const { counts, recentMessages, recentComments } = data;

  const stats = [
    {
      label: 'Projects',
      value: counts.projectsTotal,
      sub: `${counts.projectsPublished} published`,
      href: '/admin/projects',
    },
    {
      label: 'Credentials',
      value: counts.credentialsTotal,
      sub: 'letters & certificates',
      href: '/admin/credentials',
    },
    {
      label: 'Articles',
      value: counts.blogsTotal,
      sub: `${counts.blogsPublished} published`,
      href: '/admin/blogs',
    },
    {
      label: 'Comments',
      value: counts.commentsTotal,
      sub: 'reader responses',
      href: '/admin/comments',
    },
    {
      label: 'Unread Inbox',
      value: counts.messagesNew,
      sub: 'new messages',
      href: '/admin/messages',
    },
  ];

  return (
    <div className="space-y-10">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-[var(--color-border)] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
            Overview
          </p>
          <h1 className="mt-1.5 text-2xl font-semibold tracking-tight text-[var(--color-text)] sm:text-3xl">
            Portfolio Workspace
          </h1>
          <p className="mt-1.5 text-sm text-[var(--color-text-secondary)]">
            Manage published projects, credentials, articles, comments, and incoming messages.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link href="/admin/projects" className={adminSecondaryButtonClass}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Project</span>
          </Link>
          <Link href="/admin/blogs" className={adminSecondaryButtonClass}>
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Article</span>
          </Link>
        </div>
      </div>

      {/* Hairline KPI Strip */}
      <section aria-label="Portfolio summary">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-border)] sm:grid-cols-3 lg:grid-cols-5">
          {stats.map((stat) => (
            <Link
              key={stat.label}
              href={stat.href}
              className="theme-transition group flex flex-col justify-between bg-[var(--color-surface)] p-4 hover:bg-[var(--color-surface-soft)] sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
                  {stat.label}
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 shrink-0 text-[var(--color-text-muted)] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--color-primary)]"
                  aria-hidden="true"
                />
              </div>
              <div className="mt-4">
                <p className="text-3xl font-semibold tabular-nums tracking-tight text-[var(--color-text)]">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                  {stat.sub}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Recent Activity Columns */}
      <div className="grid gap-10 lg:grid-cols-2">
        {/* Recent Contact Messages */}
        <section aria-labelledby="recent-messages-heading" className="space-y-4">
          <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-3">
            <h2
              id="recent-messages-heading"
              className="flex items-center gap-2 text-base font-semibold text-[var(--color-text)]"
            >
              <Mail className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
              <span>Recent Messages</span>
            </h2>
            <Link
              href="/admin/messages"
              className="text-xs font-medium text-[var(--color-primary)] hover:underline"
            >
              View all
            </Link>
          </div>

          {recentMessages.length === 0 ? (
            <p className="py-6 text-sm text-[var(--color-text-muted)]">
              No contact messages yet.
            </p>
          ) : (
            <ul className="divide-y divide-[var(--color-border)]">
              {recentMessages.map((msg) => (
                <li key={msg.id} className="py-3.5">
                  <Link
                    href="/admin/messages"
                    className="group block space-y-1"
                  >
                    <div className="flex items-baseline justify-between gap-3">
                      <p className="truncate text-sm font-medium text-[var(--color-text)] group-hover:text-[var(--color-primary)]">
                        {msg.subject}
                      </p>
                      <span
                        className={`shrink-0 text-xs font-medium ${statusTextColor(msg.status)}`}
                      >
                        {formatStatusLabel(msg.status)}
                      </span>
                    </div>
                    <p className="text-xs text-[var(--color-text-muted)] tabular-nums">
                      {msg.name} · {formatShortDate(msg.created_at)}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Recent Comments */}
        <section aria-labelledby="recent-comments-heading" className="space-y-4">
          <div className="flex items-center justify-between border-b border-[var(--color-border)] pb-3">
            <h2
              id="recent-comments-heading"
              className="flex items-center gap-2 text-base font-semibold text-[var(--color-text)]"
            >
              <MessageSquare className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
              <span>Recent Comments</span>
            </h2>
            <Link
              href="/admin/comments"
              className="text-xs font-medium text-[var(--color-primary)] hover:underline"
            >
              View all
            </Link>
          </div>

          {recentComments.length === 0 ? (
            <p className="py-6 text-sm text-[var(--color-text-muted)]">
              No article comments yet.
            </p>
          ) : (
            <ul className="divide-y divide-[var(--color-border)]">
              {recentComments.map((comment) => {
                const post = Array.isArray(comment.blog_posts)
                  ? comment.blog_posts[0]
                  : comment.blog_posts;
                return (
                  <li key={comment.id} className="space-y-1 py-3.5">
                    <p className="line-clamp-2 text-sm text-[var(--color-text)]">
                      {comment.body}
                    </p>
                    <p className="text-xs text-[var(--color-text-muted)] tabular-nums">
                      {comment.author_name}
                      {post ? ` · ${post.title}` : ''}
                      {` · ${formatShortDate(comment.created_at)}`}
                    </p>
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
