'use client';

import { useCallback, useRef, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, X } from 'lucide-react';
import { BLOG_ARTICLES } from '@/data/portfolio';
import type { BlogArticle } from '@/types/portfolio';
import { AccessibleDialog } from '../ui/AccessibleDialog';

export function BlogSection() {
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const handleOpen = (article: BlogArticle, trigger: HTMLButtonElement) => {
    triggerRef.current = trigger;
    setSelectedArticle(article);
  };

  const handleClose = useCallback(() => {
    setSelectedArticle(null);
  }, []);

  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="scroll-mt-20 py-10 lg:py-14"
    >
      <div className="portfolio-container">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <span
                className="h-0.5 w-8 rounded-full bg-[var(--color-primary)]"
                aria-hidden="true"
              />
              <h2
                id="blog-heading"
                className="text-2xl font-bold tracking-tight text-[var(--color-text)] sm:text-3xl"
              >
                Technical Writing
              </h2>
            </div>
            <p className="mt-2 max-w-[60ch] text-sm text-[var(--color-text-secondary)]">
              Upcoming articles documenting architecture decisions, dual-theme systems, and lessons from software engineering.
            </p>
          </div>
        </div>

        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {BLOG_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="theme-transition group flex flex-col rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 hover:-translate-y-0.5 hover:border-[var(--color-primary)]"
            >
              <button
                type="button"
                onClick={(event) => handleOpen(article, event.currentTarget)}
                aria-haspopup="dialog"
                className="flex flex-1 cursor-pointer flex-col text-left focus-visible:outline-offset-[-2px]"
              >
                <p className="text-xs font-medium text-[var(--color-text-muted)]">
                  <span>{article.category}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="text-[var(--color-primary)]">{article.status}</span>
                </p>

                <h3 className="mt-3 text-base font-bold leading-snug text-[var(--color-text)] transition-colors group-hover:text-[var(--color-primary)]">
                  {article.title}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {article.excerpt}
                </p>

                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-primary)]">
                  Preview Outline
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </button>
            </article>
          ))}
        </div>
      </div>

      <AccessibleDialog
        open={Boolean(selectedArticle)}
        onClose={handleClose}
        labelledBy="blog-modal-title"
        describedBy="blog-modal-description"
        triggerRef={triggerRef}
        panelClassName="theme-transition relative w-full max-w-xl rounded-2xl border border-[var(--color-border-strong)] bg-[var(--color-surface)] p-6 shadow-2xl focus:outline-none sm:p-7"
      >
        {selectedArticle && (
          <>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close article outline"
              className="theme-transition absolute top-5 right-5 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-text)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--color-primary)]">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>{selectedArticle.category} · {selectedArticle.status}</span>
            </div>

            <h3
              id="blog-modal-title"
              className="mt-3 pr-8 text-xl font-bold leading-snug text-[var(--color-text)]"
            >
              {selectedArticle.title}
            </h3>

            <p
              id="blog-modal-description"
              className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]"
            >
              {selectedArticle.excerpt}
            </p>

            <div className="mt-5 border-t border-[var(--color-border)] pt-4">
              <h4 className="text-sm font-semibold text-[var(--color-text)]">
                Planned Topics
              </h4>
              <ul className="mt-2.5 space-y-2">
                {selectedArticle.keyPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm text-[var(--color-text-secondary)]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={handleClose}
                className="theme-transition inline-flex min-h-[44px] cursor-pointer items-center rounded-full border border-[var(--color-border-strong)] px-5 py-2 text-sm font-medium text-[var(--color-text)] hover:border-[var(--color-primary)]"
              >
                Close
              </button>
            </div>
          </>
        )}
      </AccessibleDialog>
    </section>
  );
}
