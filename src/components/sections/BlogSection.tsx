'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { BookOpen, Calendar, Clock, ExternalLink } from 'lucide-react';
import { BLOG_ARTICLES } from '@/data/portfolio';
import type { BlogArticle } from '@/types/portfolio';
import { CardLikeButton, CardViewsStat } from '../blog/ArticleEngagement';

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
  return (
    <section
      id="blog"
      aria-labelledby="blog-heading"
      className="scroll-mt-20 py-7 lg:py-14"
    >
      <div className="portfolio-container">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2 sm:gap-2.5">
            <BookOpen
              className="h-4 w-4 shrink-0 text-[var(--color-primary)] sm:h-5 sm:w-5 lg:h-6 lg:w-6"
              aria-hidden="true"
            />
            <h2
              id="blog-heading"
              className="text-lg font-bold tracking-tight text-[var(--color-text)] sm:text-2xl lg:text-3xl"
            >
              Blogs
            </h2>
          </div>

          <Link
            href="/blog"
            className="theme-transition inline-flex min-h-[36px] shrink-0 items-center gap-1 whitespace-nowrap text-xs font-semibold text-[var(--color-primary)] hover:underline sm:min-h-[44px] sm:gap-1.5 sm:text-sm"
          >
            View All Articles
            <ExternalLink className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
          </Link>
        </div>

        <p className="mt-1.5 max-w-[60ch] text-xs leading-relaxed text-[var(--color-text-secondary)] sm:mt-2 sm:text-sm">
          Articles documenting architecture decisions, dual-theme systems, and lessons from software engineering.
        </p>

        {/* Two-column blog card grid (2 columns on mobile and desktop) */}
        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-7 sm:gap-5 md:gap-6">
          {BLOG_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="theme-transition group relative flex flex-col overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] hover:-translate-y-0.5 hover:border-[var(--color-primary)] has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-[var(--color-primary)] sm:rounded-2xl"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-surface-soft)] sm:aspect-[16/9]">
                <ArticleCover
                  article={article}
                  sizes="(max-width: 768px) 50vw, 50vw"
                />
                <span className="absolute top-2 left-2 z-10 max-w-[calc(100%-3rem)] truncate rounded-md border border-white/15 bg-black/70 px-1.5 py-0.5 text-[9px] font-semibold tracking-wide text-white uppercase backdrop-blur-xs sm:top-3 sm:left-3 sm:max-w-[calc(100%-4rem)] sm:px-2.5 sm:py-1 sm:text-[11px]">
                  {article.category}
                </span>
                <span
                  aria-hidden="true"
                  className="theme-transition absolute top-2 right-2 z-10 inline-flex h-6 w-6 items-center justify-center rounded-md border border-white/15 bg-black/70 text-white backdrop-blur-xs group-hover:border-[var(--color-primary)] sm:top-3 sm:right-3 sm:h-7 sm:w-7"
                >
                  <ExternalLink className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-4 sm:w-4" />
                </span>
              </div>

              <div className="flex flex-1 flex-col p-2.5 sm:p-5 md:p-6">
                <h3 className="line-clamp-2 text-[12px] font-bold leading-snug tracking-tight text-[var(--color-text)] transition-colors group-hover:text-[var(--color-primary)] sm:line-clamp-none sm:text-base md:text-lg">
                  <Link
                    href={`/blog/${article.slug}`}
                    className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none"
                  >
                    {article.title}
                  </Link>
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

                  <div className="flex shrink-0 flex-col items-end justify-between gap-1 sm:gap-1.5">
                    <CardViewsStat slug={article.slug} />
                    <CardLikeButton slug={article.slug} title={article.title} />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
