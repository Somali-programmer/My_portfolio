'use client';

import { useCallback, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  X,
} from 'lucide-react';
import { BLOG_ARTICLES } from '@/data/portfolio';
import type { BlogArticle } from '@/types/portfolio';
import { AccessibleDialog } from '../ui/AccessibleDialog';

function ArticleCover({
  article,
  sizes,
}: {
  article: BlogArticle;
  sizes: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-[var(--color-surface-soft)] text-[var(--color-text-muted)]">
        <BookOpen className="h-6 w-6 text-[var(--color-primary)] sm:h-8 sm:w-8" aria-hidden="true" />
        <span className="px-3 text-center text-[11px] font-medium">{article.category}</span>
      </div>
    );
  }

  return (
    <Image
      src={article.coverImage}
      alt={article.coverAlt}
      fill
      sizes={sizes}
      onError={() => setFailed(true)}
      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
    />
  );
}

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
              Articles documenting architecture decisions, dual-theme systems, and lessons from software engineering.
            </p>
          </div>

          <Link
            href="/blog"
            className="theme-transition inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[var(--color-primary)] hover:underline sm:min-h-[44px] sm:gap-1.5 sm:text-sm"
          >
            View All Articles
            <ExternalLink className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Two-column blog card grid (2 columns on mobile and desktop) */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-7 sm:gap-5 md:gap-6">
          {BLOG_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="theme-transition group flex flex-col overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] hover:-translate-y-0.5 hover:border-[var(--color-primary)] sm:rounded-2xl"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <button
                type="button"
                onClick={(event) => handleOpen(article, event.currentTarget)}
                aria-haspopup="dialog"
                className="flex flex-1 cursor-pointer flex-col text-left focus-visible:outline-offset-[-2px]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-surface-soft)] sm:aspect-[16/9]">
                  <ArticleCover
                    article={article}
                    sizes="(max-width: 768px) 50vw, 50vw"
                  />
                  <span className="absolute top-2 left-2 z-10 max-w-[calc(100%-1rem)] truncate rounded-md border border-white/15 bg-black/70 px-1.5 py-0.5 text-[9px] font-semibold tracking-wide text-white uppercase backdrop-blur-xs sm:top-3 sm:left-3 sm:max-w-[calc(100%-1.5rem)] sm:px-2.5 sm:py-1 sm:text-[11px]">
                    {article.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-2.5 sm:p-5 md:p-6">
                  <h3 className="line-clamp-2 text-[12px] font-bold leading-snug tracking-tight text-[var(--color-text)] transition-colors group-hover:text-[var(--color-primary)] sm:line-clamp-none sm:text-base md:text-lg">
                    {article.title}
                  </h3>

                  <p className="mt-1.5 line-clamp-2 flex-1 text-[10px] leading-relaxed text-[var(--color-text-secondary)] sm:mt-2.5 sm:line-clamp-none sm:text-sm">
                    {article.excerpt}
                  </p>

                  <div className="mt-2.5 flex items-center justify-between gap-1.5 border-t border-[var(--color-border)] pt-2 sm:mt-5 sm:gap-3 sm:pt-4">
                    <div className="flex min-w-0 flex-col gap-0.5 text-[9px] font-medium text-[var(--color-text-muted)] sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:gap-y-1 sm:text-xs">
                      <span className="inline-flex min-w-0 items-center gap-1 truncate sm:gap-1.5">
                        <Calendar className="h-2.5 w-2.5 shrink-0 text-[var(--color-primary)] sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                        <span className="truncate">{article.publishedAt}</span>
                      </span>
                      <span className="hidden sm:inline" aria-hidden="true">·</span>
                      <span className="inline-flex min-w-0 items-center gap-1 truncate sm:gap-1.5">
                        <Clock className="h-2.5 w-2.5 shrink-0 text-[var(--color-primary)] sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                        <span className="truncate">{article.readTime}</span>
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[var(--color-primary)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-7 sm:w-7"
                    >
                      <ExternalLink className="h-3.5 w-3.5 sm:h-[18px] sm:w-[18px]" />
                    </span>
                  </div>
                </div>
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
        panelClassName="theme-transition relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[var(--color-border-strong)] bg-[var(--color-surface)] shadow-2xl focus:outline-none"
      >
        {selectedArticle && (
          <>
            <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-surface-soft)]">
              <ArticleCover
                article={selectedArticle}
                sizes="(max-width: 768px) 100vw, 672px"
              />
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close article outline"
                className="theme-transition absolute top-4 right-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-black/65 text-white hover:bg-black/85"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="p-5 sm:p-7">
              <p className="text-[11px] font-medium text-[var(--color-text-muted)] sm:text-xs">
                <span className="font-semibold text-[var(--color-primary)] uppercase tracking-wide">
                  {selectedArticle.category}
                </span>
                <span aria-hidden="true"> · </span>
                <span>{selectedArticle.publishedAt}</span>
                <span aria-hidden="true"> · </span>
                <span>{selectedArticle.readTime}</span>
              </p>

              <h3
                id="blog-modal-title"
                className="mt-2.5 text-lg font-bold leading-snug text-[var(--color-text)] sm:mt-3 sm:text-xl"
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

              <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5 sm:mt-6">
                <Link
                  href={`/blog/${selectedArticle.slug}`}
                  onClick={handleClose}
                  className="theme-transition inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[var(--color-primary)] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[var(--color-primary-hover)] sm:min-h-[44px] sm:px-5 sm:py-2 sm:text-sm"
                >
                  Open Full Outline
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={handleClose}
                  className="theme-transition inline-flex min-h-[40px] cursor-pointer items-center rounded-full border border-[var(--color-border-strong)] px-4 py-1.5 text-xs font-medium text-[var(--color-text)] hover:border-[var(--color-primary)] sm:min-h-[44px] sm:px-5 sm:py-2 sm:text-sm"
                >
                  Close
                </button>
              </div>
            </div>
          </>
        )}
      </AccessibleDialog>
    </section>
  );
}
