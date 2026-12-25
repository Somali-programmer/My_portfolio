'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, RotateCcw, Search, X } from 'lucide-react';
import { BLOG_CATEGORIES, PROFILE } from '@/data/portfolio';
import type { BlogArticle } from '@/types/portfolio';
import { GitHubIcon } from '../icons/BrandIcons';
import { BlogCard } from './BlogCard';

interface BlogExplorerProps {
  articles: BlogArticle[];
}

export function BlogExplorer({ articles }: BlogExplorerProps) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const categories = useMemo(() => {
    const present = new Set(articles.map((article) => article.category));
    const ordered = BLOG_CATEGORIES.filter((cat) => present.has(cat));
    return ['All', ...ordered];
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
            <BlogCard
              key={article.id}
              article={article}
              priority={index < 2}
              headingLevel="h2"
            />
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
