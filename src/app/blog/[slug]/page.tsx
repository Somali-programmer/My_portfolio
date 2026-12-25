import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  PenLine,
} from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import {
  getAllBlogSlugs,
  getBlogBySlug,
  getRelatedBlogs,
} from '@/services/blogs.service';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { GitHubIcon } from '@/components/icons/BrandIcons';
import {
  ArticleCommentsSection,
  ArticleEngagementFooter,
  ArticleEngagementProvider,
  ArticleHeaderStats,
} from '@/components/blog/ArticleEngagement';
import { BlogCard } from '@/components/blog/BlogCard';
import { BlogCategoryIcon } from '@/components/blog/BlogCategoryIcon';

interface BlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = await getBlogBySlug(slug);

  if (!article) {
    return { title: `Article Not Found — ${PROFILE.fullName}` };
  }

  return {
    title: `${article.title} — ${PROFILE.fullName}`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
    },
  };
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const article = await getBlogBySlug(slug);

  if (!article) {
    notFound();
  }

  const relatedArticles = await getRelatedBlogs(article.id);

  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--color-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <SiteHeader activeSection="blog" isSubpage />

      <main id="main-content" className="pb-12 sm:pb-16 lg:pb-20">
        <ArticleEngagementProvider slug={article.slug} title={article.title}>
          <article>
          {/* Full-bleed Hero Cover Image */}
          <div className="relative h-[240px] w-full overflow-hidden bg-[var(--color-surface-soft)] sm:h-[360px] lg:h-[460px]">
            <Image
              src={article.coverImage}
              alt={article.coverAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, rgba(0, 0, 0, 0.36) 0%, rgba(0, 0, 0, 0.08) 42%, var(--color-bg) 100%)',
              }}
            />

            {/* Floating Back to Blog Link */}
            <div className="portfolio-container absolute inset-x-0 top-4 z-10 sm:top-6">
              <Link
                href="/blog"
                className="theme-transition inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/55 px-3.5 py-1.5 text-xs font-medium text-white backdrop-blur-sm hover:border-white/40 hover:bg-black/75 sm:px-4 sm:py-2 sm:text-sm"
              >
                <ArrowLeft className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                Back to Blogs
              </Link>
            </div>
          </div>

          {/* Title + Single-Line Metadata Bar + Horizontal Line */}
          <div className="portfolio-container">
            <header className="relative z-10 -mt-6 w-full sm:-mt-10">
              <h1 className="w-full text-[clamp(1.4rem,3vw,2.75rem)] font-extrabold leading-[1.15] tracking-tight text-[var(--color-text)] [text-wrap:initial]">
                {article.title}
              </h1>

              {/* Metadata row + Views / Likes / Comments / Share + @Somali-programmer */}
              <div className="mt-4 w-full border-b border-[var(--color-border)] pb-4 sm:mt-5">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] font-medium text-[var(--color-text-muted)] sm:gap-x-3 sm:text-xs md:text-[13px]">
                    <span className="inline-flex items-center gap-1 whitespace-nowrap font-semibold tracking-normal text-[var(--color-primary)] uppercase sm:gap-1.5 sm:tracking-wide">
                      <BlogCategoryIcon
                        category={article.category}
                        className="h-3 w-3 shrink-0 text-[var(--color-primary)] sm:h-3.5 sm:w-3.5"
                      />
                      <span>{article.category}</span>
                    </span>
                    <span className="opacity-50" aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <Calendar className="h-3 w-3 text-[var(--color-primary)] sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                      <span>{article.publishedAt}</span>
                    </span>
                    <span className="opacity-50" aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1 whitespace-nowrap">
                      <Clock className="h-3 w-3 text-[var(--color-primary)] sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                      <span>{article.readTime}</span>
                    </span>
                  </div>

                  <div className="flex w-full items-center justify-between gap-3 lg:w-auto lg:justify-end">
                    <ArticleHeaderStats />
                    <span className="inline-flex shrink-0 items-center gap-1 whitespace-nowrap text-[11px] font-medium text-[var(--color-text-muted)] sm:text-xs md:text-[13px]">
                      <PenLine className="h-3 w-3 text-[var(--color-primary)] sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                      <span>@{PROFILE.handle}</span>
                    </span>
                  </div>
                </div>
              </div>
            </header>

            {/* Article Body */}
            <div className="max-w-4xl">
              {/* Overview */}
              {article.overview && (
                <section aria-labelledby="overview-heading" className="mt-8 sm:mt-10">
                  <h2
                    id="overview-heading"
                    className="text-xs font-semibold tracking-wide text-[var(--color-primary)] uppercase"
                  >
                    Overview
                  </h2>
                  <p className="mt-3 text-sm leading-[1.8] text-[var(--color-text-secondary)] sm:text-base">
                    {article.overview}
                  </p>
                </section>
              )}

              {/* Planned Sections */}
              {article.sections && article.sections.length > 0 && (
                <section aria-labelledby="sections-heading" className="mt-10 space-y-5">
                  <h2
                    id="sections-heading"
                    className="text-lg font-bold tracking-tight text-[var(--color-text)] sm:text-xl"
                  >
                    Planned Sections
                  </h2>

                  <div className="space-y-4">
                    {article.sections.map((section, idx) => (
                      <div
                        key={section.heading}
                        className="theme-transition rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-6"
                      >
                        <p className="font-mono text-xs font-semibold text-[var(--color-primary)]">
                          {String(idx + 1).padStart(2, '0')}
                        </p>
                        <h3 className="mt-1.5 text-base font-bold text-[var(--color-text)] sm:text-lg">
                          {section.heading}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                          {section.body}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>
              )}

              {/* Key Topics */}
              <section aria-labelledby="topics-heading" className="mt-10">
                <h2
                  id="topics-heading"
                  className="text-lg font-bold tracking-tight text-[var(--color-text)] sm:text-xl"
                >
                  Core Topics Covered
                </h2>
                <ul className="mt-4 space-y-2.5">
                  {article.keyPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* Takeaways */}
              {article.takeaways && article.takeaways.length > 0 && (
                <section
                  aria-labelledby="takeaways-heading"
                  className="mt-10 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:p-7"
                >
                  <h2
                    id="takeaways-heading"
                    className="text-base font-bold tracking-tight text-[var(--color-text)] sm:text-lg"
                  >
                    Key Takeaways
                  </h2>
                  <ul className="mt-3 space-y-2">
                    {article.takeaways.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]"
                      >
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <ArticleEngagementFooter />

              <ArticleCommentsSection />

              {/* Action footer */}
              <div className="mt-10 flex flex-col gap-4 border-t border-[var(--color-border)] pt-7 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-relaxed text-[var(--color-text-muted)] sm:text-sm">
                  Published notes by <span className="font-semibold text-[var(--color-text)]">@{PROFILE.handle}</span>. Have feedback or a topic idea?
                </p>
                <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="theme-transition inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-[var(--color-border-strong)] px-4 py-2 text-xs font-medium text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    GitHub
                  </a>
                  <Link
                    href="/#contact"
                    className="theme-transition inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[var(--color-primary)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--color-primary-hover)]"
                  >
                    Let’s Talk
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Related Articles */}
            {relatedArticles.length > 0 && (
              <section
                aria-labelledby="related-heading"
                className="mt-14 w-full border-t border-[var(--color-border)] pt-10"
              >
                <div className="flex items-center justify-between gap-4">
                  <h2
                    id="related-heading"
                    className="text-lg font-bold tracking-tight text-[var(--color-text)] sm:text-xl"
                  >
                    More Articles
                  </h2>
                  <Link
                    href="/blog"
                    className="theme-transition inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-primary)] hover:underline sm:text-sm"
                  >
                    All Articles
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-5">
                  {relatedArticles.map((related) => (
                    <BlogCard
                      key={related.id}
                      article={related}
                      headingLevel="h3"
                      variant="compact"
                    />
                  ))}
                </div>
              </section>
            )}
          </div>
        </article>
        </ArticleEngagementProvider>
      </main>

      <SiteFooter isSubpage />
    </div>
  );
}
