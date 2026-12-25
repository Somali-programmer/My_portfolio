import Link from 'next/link';
import { BookOpen, ExternalLink } from 'lucide-react';
import type { BlogArticle } from '@/types/portfolio';
import { BlogCard } from '../blog/BlogCard';

interface BlogSectionProps {
  articles: BlogArticle[];
}

export function BlogSection({ articles }: BlogSectionProps) {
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
        {articles.length > 0 ? (
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-7 sm:gap-5 md:gap-6">
            {articles.map((article) => (
              <BlogCard key={article.id} article={article} headingLevel="h3" />
            ))}
          </div>
        ) : (
          <p className="mt-5 rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-surface)] px-6 py-10 text-center text-xs text-[var(--color-text-muted)] sm:mt-7 sm:text-sm">
            No articles published yet.
          </p>
        )}
      </div>
    </section>
  );
}
