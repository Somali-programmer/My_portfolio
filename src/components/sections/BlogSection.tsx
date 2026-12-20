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
      className="scroll-mt-20 py-7 lg:py-14"
    >
      <div className="portfolio-container">
        <div className="flex flex-wrap items-end justify-between gap-3 sm:gap-4">
          <div>
            <div className="flex items-center gap-2.5 sm:gap-3">
              <span
                className="h-0.5 w-6 rounded-full bg-[var(--color-primary)] sm:w-8"
                aria-hidden="true"
              />
              <h2
                id="blog-heading"
                className="text-lg font-bold tracking-tight text-[var(--color-text)] sm:text-2xl lg:text-3xl"
              >
                Technical Writing
              </h2>
            </div>
            <p className="mt-1.5 max-w-[60ch] text-xs leading-relaxed text-[var(--color-text-secondary)] sm:mt-2 sm:text-sm">
              Upcoming articles documenting architecture decisions, dual-theme systems, and lessons from software engineering.
            </p>
          </div>
        </div>

        <div className="mt-5 grid gap-3.5 sm:mt-7 sm:gap-5 md:grid-cols-3">
          {BLOG_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="theme-transition group flex flex-col rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 hover:-translate-y-0.5 hover:border-[var(--color-primary)] sm:p-6"
            >
              <button
                type="button"
                onClick={(event) => handleOpen(article, event.currentTarget)}
                aria-haspopup="dialog"
                className="flex flex-1 cursor-pointer flex-col text-left focus-visible:outline-offset-[-2px]"
              >
                <p className="text-[11px] font-medium text-[var(--color-text-muted)] sm:text-xs">
                  <span>{article.category}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="text-[var(--color-primary)]">{article.status}</span>
                </p>

                <h3 className="mt-2.5 text-sm font-bold leading-snug text-[var(--color-text)] transition-colors group-hover:text-[var(--color-primary)] sm:mt-3 sm:text-base">
                  {article.title}
                </h3>

                <p className="mt-2 flex-1 text-xs leading-relaxed text-[var(--color-text-secondary)] sm:mt-2.5 sm:text-sm">
                  {article.excerpt}
                </p>

                <span className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--color-primary)] sm:mt-5 sm:text-xs">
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
        panelClassName="theme-transition relative w-full max-w-xl rounded-2xl border border-[var(--color-border-strong)] bg-[var(--color-surface)] p-4 shadow-2xl focus:outline-none sm:p-7"
      >
        {selectedArticle && (
          <>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close article outline"
              className="theme-transition absolute top-4 right-4 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-text)] sm:top-5 sm:right-5 sm:h-9 sm:w-9"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="inline-flex items-center gap-2 text-[11px] font-medium text-[var(--color-primary)] sm:text-xs">
              <BookOpen className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              <span>{selectedArticle.category} · {selectedArticle.status}</span>
            </div>

            <h3
              id="blog-modal-title"
              className="mt-2.5 pr-8 text-lg font-bold leading-snug text-[var(--color-text)] sm:mt-3 sm:text-xl"
            >
              {selectedArticle.title}
            </h3>

            <p
              id="blog-modal-description"
              className="mt-2.5 text-xs leading-relaxed text-[var(--color-text-secondary)] sm:mt-3 sm:text-sm"
            >
              {selectedArticle.excerpt}
            </p>

            <div className="mt-4 border-t border-[var(--color-border)] pt-3.5 sm:mt-5 sm:pt-4">
              <h4 className="text-xs font-semibold text-[var(--color-text)] sm:text-sm">
                Planned Topics
              </h4>
              <ul className="mt-2 space-y-2 sm:mt-2.5">
                {selectedArticle.keyPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2 text-xs text-[var(--color-text-secondary)] sm:gap-2.5 sm:text-sm"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-primary)] sm:h-4 sm:w-4"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex justify-end sm:mt-6">
              <button
                type="button"
                onClick={handleClose}
                className="theme-transition inline-flex min-h-[40px] cursor-pointer items-center rounded-full border border-[var(--color-border-strong)] px-4 py-1.5 text-xs font-medium text-[var(--color-text)] hover:border-[var(--color-primary)] sm:min-h-[44px] sm:px-5 sm:py-2 sm:text-sm"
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
