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
  Lightbulb,
  ListOrdered,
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
  const sectionItems = (article.sections ?? []).map((section, idx) => ({
    id: `section-${idx + 1}`,
    number: String(idx + 1).padStart(2, '0'),
    heading: section.heading,
    body: section.body,
  }));

  const tocItems = article.contentStyle === 'lifestyle' ? [] : [
    ...(article.overview ? [{ id: 'overview', label: 'Overview' }] : []),
    ...sectionItems.map((sec) => ({
      id: sec.id,
      label: `${sec.number}. ${sec.heading}`,
    })),
    ...(article.keyPoints.length > 0 ? [{ id: 'topics', label: 'Core Topics' }] : []),
    ...(article.takeaways && article.takeaways.length > 0
      ? [{ id: 'takeaways', label: 'Key Takeaways' }]
      : []),
    { id: 'comments', label: 'Comments' },
  ];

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
        <ArticleEngagementProvider articleId={article.id} slug={article.slug} title={article.title}>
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

            {/* Article Body: Editorial Reading Column + Sticky Table of Contents */}
            <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-12 lg:items-start lg:gap-12">
              {/* Primary Reading Column (~68–72ch optimal measure) */}
              <div className={article.contentStyle === "lifestyle" ? "min-w-0 lg:col-span-12" : "min-w-0 lg:col-span-8"}>
                {/* Mobile / Tablet Compact On-This-Page Jump Links */}
                {tocItems.length > 2 && (
                  <nav
                    aria-label="Article contents"
                    className="mb-8 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 lg:hidden"
                  >
                    <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-wider text-[var(--color-primary)] uppercase">
                      <ListOrdered className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>On This Page</span>
                    </p>
                    <ol className="mt-2.5 grid gap-1.5 text-xs sm:grid-cols-2 sm:text-[13px]">
                      {tocItems.map((item) => (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            className="theme-transition block truncate font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-primary)]"
                          >
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ol>
                  </nav>
                )}

                {/* Lifestyle personal-writing layout */}
                {article.contentStyle === 'lifestyle' && article.contentBlocks && (
                  <div className="mx-auto max-w-[68ch] space-y-6 py-2 sm:space-y-8">
                    {article.contentBlocks.map((block, index) => {
                      if (block.type === 'heading') {
                        return <h2 key={index} className="pt-3 text-xl font-bold leading-snug tracking-tight text-[var(--color-text)] sm:pt-5 sm:text-2xl">{block.text}</h2>;
                      }
                      if (block.type === 'quote') {
                        return <blockquote key={index} className="border-l-4 border-[var(--color-primary)] py-1 pl-5 text-lg font-medium leading-relaxed text-[var(--color-text)] sm:pl-6 sm:text-xl">“{block.text}”{block.attribution && <cite className="mt-2 block text-sm not-italic text-[var(--color-text-muted)]">— {block.attribution}</cite>}</blockquote>;
                      }
                      return <p key={index} className="text-[16px] leading-[1.95] text-[var(--color-text-secondary)] sm:text-[17px] sm:leading-[2]">{block.text}</p>;
                    })}
                  </div>
                )}

                {/* Overview Lead Callout */}
                {article.contentStyle !== 'lifestyle' && article.overview && (
                  <section
                    id="overview"
                    aria-labelledby="overview-heading"
                    className="scroll-mt-24 rounded-r-2xl border border-l-4 border-[var(--color-border)] border-l-[var(--color-primary)] bg-[var(--color-surface)] px-5 py-4 sm:px-6 sm:py-5"
                  >
                    <h2
                      id="overview-heading"
                      className="text-[11px] font-bold tracking-wider text-[var(--color-primary)] uppercase"
                    >
                      Overview
                    </h2>
                    <p className="mt-2 text-[15px] leading-[1.8] text-[var(--color-text)] sm:text-[17px] sm:leading-[1.85]">
                      {article.overview}
                    </p>
                  </section>
                )}

                {/* Flowing Editorial Article Sections */}
                {article.contentStyle !== 'lifestyle' && sectionItems.length > 0 && (
                  <section
                    aria-labelledby="sections-heading"
                    className="mt-10 sm:mt-12"
                  >
                    <div className="flex items-center gap-2.5 border-b border-[var(--color-border)] pb-3">
                      <span
                        aria-hidden="true"
                        className="h-5 w-1 rounded-full bg-[var(--color-primary)]"
                      />
                      <h2
                        id="sections-heading"
                        className="text-lg font-bold tracking-tight text-[var(--color-text)] sm:text-xl"
                      >
                        Article Sections
                      </h2>
                    </div>

                    <div className="mt-7 divide-y divide-[var(--color-border)]/70">
                      {sectionItems.map((section) => (
                        <article
                          key={section.id}
                          id={section.id}
                          className="scroll-mt-24 py-6 first:pt-0 last:pb-0 sm:py-8"
                        >
                          <div className="flex items-center gap-2.5">
                            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-accent-soft)] font-mono text-xs font-bold text-[var(--color-primary)]">
                              {section.number}
                            </span>
                            <h3 className="text-lg font-bold leading-snug tracking-tight text-[var(--color-text)] sm:text-[22px]">
                              {section.heading}
                            </h3>
                          </div>
                          <p className="mt-3 pl-0 text-[15px] leading-[1.85] text-[var(--color-text-secondary)] sm:mt-3.5 sm:pl-9.5 sm:text-base sm:leading-[1.9]">
                            {section.body}
                          </p>
                        </article>
                      ))}
                    </div>
                  </section>
                )}

                {/* Core Topics Covered — Scannable 2-Column Checklist */}
                {article.contentStyle !== 'lifestyle' && article.keyPoints.length > 0 && (
                  <section
                    id="topics"
                    aria-labelledby="topics-heading"
                    className="mt-10 scroll-mt-24 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:mt-12 sm:p-7"
                  >
                    <h2
                      id="topics-heading"
                      className="text-base font-bold tracking-tight text-[var(--color-text)] sm:text-lg"
                    >
                      Core Topics Covered
                    </h2>
                    <p className="mt-1 text-xs text-[var(--color-text-muted)] sm:text-sm">
                      Key concepts and practical patterns explored in this guide.
                    </p>
                    <ul className="mt-4 grid gap-3 sm:mt-5 sm:grid-cols-2 sm:gap-4">
                      {article.keyPoints.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 rounded-xl border border-[var(--color-border)]/70 bg-[var(--color-surface-soft)]/60 p-3.5 text-xs leading-relaxed text-[var(--color-text-secondary)] sm:text-sm"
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
                )}

                {/* Highlighted Key Takeaways Panel */}
                {article.contentStyle !== 'lifestyle' && article.takeaways && article.takeaways.length > 0 && (
                  <section
                    id="takeaways"
                    aria-labelledby="takeaways-heading"
                    className="mt-8 scroll-mt-24 rounded-2xl border border-[var(--color-primary)]/30 bg-[var(--color-surface)] p-5 sm:mt-10 sm:p-7"
                  >
                    <div className="flex items-center gap-2.5 border-b border-[var(--color-border)] pb-3.5">
                      <span
                        aria-hidden="true"
                        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent-soft)] text-[var(--color-primary)]"
                      >
                        <Lightbulb className="h-4 w-4" />
                      </span>
                      <div>
                        <h2
                          id="takeaways-heading"
                          className="text-base font-bold tracking-tight text-[var(--color-text)] sm:text-lg"
                        >
                          Key Takeaways
                        </h2>
                        <p className="text-[11px] text-[var(--color-text-muted)] sm:text-xs">
                          Summary points to remember when applying these ideas.
                        </p>
                      </div>
                    </div>
                    <ul className="mt-4 space-y-3">
                      {article.takeaways.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-[15px]"
                        >
                          <span
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--color-primary)]"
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

                {/* Author Action Footer */}
                <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                  <div className="flex items-center gap-3">
                    <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full ring-1 ring-[var(--color-border-strong)]">
                      <Image
                        src="/images/logo.jpg"
                        alt={PROFILE.fullName}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[var(--color-text)] sm:text-sm">
                        Written by {PROFILE.fullName}
                      </p>
                      <p className="text-[11px] text-[var(--color-text-muted)] sm:text-xs">
                        @{PROFILE.handle} · Have feedback or a topic idea?
                      </p>
                    </div>
                  </div>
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

              {/* Sticky Desktop Table of Contents Sidebar */}
              <aside className={article.contentStyle === "lifestyle" ? "hidden" : "hidden lg:sticky lg:top-24 lg:col-span-4 lg:block"}>
                <nav
                  aria-label="On this page"
                  className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5"
                  style={{ boxShadow: 'var(--shadow-card)' }}
                >
                  <p className="flex items-center gap-2 border-b border-[var(--color-border)] pb-3 text-[11px] font-bold tracking-wider text-[var(--color-primary)] uppercase">
                    <ListOrdered className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>On This Page</span>
                  </p>
                  <ul className="mt-3 space-y-1">
                    {tocItems.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="theme-transition block rounded-lg px-2.5 py-2 text-[13px] font-medium leading-snug text-[var(--color-text-secondary)] hover:bg-[var(--color-surface-soft)] hover:text-[var(--color-primary)]"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 border-t border-[var(--color-border)] pt-4 text-xs text-[var(--color-text-muted)]">
                    <p className="font-semibold text-[var(--color-text)]">{article.category}</p>
                    <p className="mt-1">
                      {article.publishedAt} · {article.readTime}
                    </p>
                  </div>
                </nav>
              </aside>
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
