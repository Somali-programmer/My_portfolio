'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  ExternalLink,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import type { BlogArticle } from '@/types/portfolio';
import { GitHubIcon } from '../icons/BrandIcons';
import { CardLikeButton, CardViewsStat } from './ArticleEngagement';

function BlogCoverImage({
  article,
  priority = false,
}: {
  article: BlogArticle;
  priority?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-[var(--color-surface-soft)] text-[var(--color-text-muted)]">
        <BookOpen className="h-8 w-8 text-[var(--color-primary)]" aria-hidden="true" />
        <span className="px-4 text-center text-xs font-medium">{article.category}</span>
      </div>
    );
  }

  return (
    <Image
      src={article.coverImage}
      alt={article.coverAlt}
      fill
      priority={priority}
      sizes="(max-width: 768px) 100vw, 50vw"
      onError={() => setFailed(true)}
      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
    />
  );
}

interface BlogExplorerProps {
  articles: BlogArticle[];
}

export function BlogExplorer({ articles }: BlogExplorerProps) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(articles.map((article) => article.category)));
    return ['All', ...unique];
  }, [articles]);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchesCategory =
        activeCategory === 'All' || article.category === activeCategory;
      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const haystack = [
        article.title,
        article.excerpt,
        article.category,
        article.publishedAt,
        article.readTime,
        article.overview ?? '',
        ...article.keyPoints,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [articles, activeCategory, normalizedQuery]);

  const handleReset = () => {
    setQuery('');
    setActiveCategory('All');
  };

  return (
    <div className="space-y-8 sm:space-y-10">
      {/* Search and category filters */}
      <div className="flex flex-col gap-3 border-b border-[var(--color-border)] pb-4 sm:gap-4 sm:pb-6 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="group"
          aria-label="Filter articles by category"
          className="-mx-1 flex flex-nowrap items-center gap-1.5 overflow-x-auto px-1 pb-0.5 [scrollbar-width:none] sm:gap-2 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`theme-transition inline-flex min-h-[34px] shrink-0 cursor-pointer items-center whitespace-nowrap rounded-full border px-3 py-1 text-[11px] font-medium sm:min-h-[38px] sm:px-4 sm:py-1.5 sm:text-sm ${
                  isActive
                    ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white shadow-sm'
                    : 'border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-text)]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:max-w-xs">
          <label htmlFor="blog-search-input" className="sr-only">
            Search articles
          </label>
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--color-text-muted)]"
            aria-hidden="true"
          />
          <input
            id="blog-search-input"
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search topics or titles…"
            className="theme-transition h-10 w-full rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] py-2 pr-9 pl-10 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] hover:border-[var(--color-border-strong)] focus:border-[var(--color-primary)] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="theme-transition absolute top-1/2 right-2 inline-flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-[var(--color-text-muted)] hover:bg-[var(--color-surface-soft)] hover:text-[var(--color-text)]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {/* Results count when filtering */}
      {(activeCategory !== 'All' || normalizedQuery.length > 0) && (
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--color-text-muted)] sm:text-sm">
          <p>
            Showing <span className="font-semibold text-[var(--color-text)]">{filteredArticles.length}</span>{' '}
            {filteredArticles.length === 1 ? 'article' : 'articles'}
            {activeCategory !== 'All' ? ` in ${activeCategory}` : ''}
            {normalizedQuery ? ` matching “${query.trim()}”` : ''}
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="theme-transition inline-flex cursor-pointer items-center gap-1.5 font-medium text-[var(--color-primary)] hover:underline"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset filters
          </button>
        </div>
      )}

      {/* Two-column editorial blog card grid (2 columns on mobile and desktop) */}
      {filteredArticles.length > 0 ? (
        <div className="grid grid-cols-2 gap-2.5 sm:gap-5 md:gap-7">
          {filteredArticles.map((article, index) => (
            <article
              key={article.id}
              className="theme-transition group relative flex flex-col overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] hover:-translate-y-0.5 hover:border-[var(--color-primary)] has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-[var(--color-primary)] sm:rounded-2xl"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              {/* Cover Image with Category top-left and Arrow top-right */}
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-surface-soft)] sm:aspect-[16/9]">
                <BlogCoverImage article={article} priority={index < 2} />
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

              {/* Card Content */}
              <div className="flex flex-1 flex-col p-2.5 sm:p-5 md:p-6">
                {/* Title (stretched link for full-card clickability without nested buttons) */}
                <h2 className="line-clamp-2 text-[12px] font-bold leading-snug tracking-tight text-[var(--color-text)] transition-colors group-hover:text-[var(--color-primary)] sm:line-clamp-none sm:text-lg md:text-xl">
                  <Link
                    href={`/blog/${article.slug}`}
                    className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none"
                  >
                    {article.title}
                  </Link>
                </h2>

                {/* Description */}
                <p className="mt-1.5 line-clamp-2 flex-1 text-[10px] leading-relaxed text-[var(--color-text-secondary)] sm:mt-2.5 sm:line-clamp-none sm:text-sm">
                  {article.excerpt}
                </p>

                {/* Footer: Publication Date, Reading Time, Views & Like */}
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
      ) : (
        <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-12 text-center">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-accent-soft)] text-[var(--color-primary)]">
            <BookOpen className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="mt-4 text-base font-bold text-[var(--color-text)]">
            No matching articles found
          </h3>
          <p className="mx-auto mt-1.5 max-w-[46ch] text-xs leading-relaxed text-[var(--color-text-secondary)] sm:text-sm">
            Try clearing your search term or switching back to all categories.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="theme-transition mt-5 inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full bg-[var(--color-primary)] px-5 py-2 text-xs font-semibold text-white hover:bg-[var(--color-primary-hover)] sm:text-sm"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset filters
          </button>
        </div>
      )}

      {/* Editorial note */}
      <aside
        aria-label="Publishing status note"
        className="flex flex-col gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7"
      >
        <div className="max-w-[62ch]">
          <p className="text-[11px] font-semibold text-[var(--color-primary)] sm:text-xs">
            About These Notes
          </p>
          <h3 className="mt-1 text-base font-bold tracking-tight text-[var(--color-text)] sm:text-lg">
            Structured outlines ahead of full publishing
          </h3>
          <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-text-secondary)] sm:text-sm">
            Click any article card to inspect its complete outline, key topics, and engineering takeaways. Have a subject you would like covered next?
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <Link
            href="/#contact"
            className="theme-transition inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[var(--color-primary)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--color-primary-hover)] sm:min-h-[42px] sm:px-5 sm:text-sm"
          >
            Suggest a Topic
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="theme-transition inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--color-border-strong)] px-4 py-2 text-xs font-medium text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] sm:min-h-[42px] sm:px-5 sm:text-sm"
          >
            <GitHubIcon className="h-4 w-4" />
            GitHub
          </a>
        </div>
      </aside>
    </div>
  );
}
