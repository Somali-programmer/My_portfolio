import type { Metadata } from 'next';
import { BLOG_ARTICLES, PROFILE } from '@/data/portfolio';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { BlogExplorer } from '@/components/blog/BlogExplorer';

export const metadata: Metadata = {
  title: `Blog — ${PROFILE.fullName}`,
  description:
    'Technical writing, architecture notes, and planned engineering outlines on dual-theme design systems, full-stack development, and human-centered software.',
  openGraph: {
    title: `Blog — ${PROFILE.fullName}`,
    description:
      'Engineering notes and planned articles by Mawliid Mahamed Abdi (Somali-programmer).',
    type: 'website',
  },
};

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-[var(--color-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <SiteHeader activeSection="blog" isSubpage />

      <main id="main-content">
        {/* Editorial Blog Header */}
        <section className="hero-backdrop-glow border-b border-[var(--color-border)] pt-7 pb-8 sm:pt-11 sm:pb-12">
          <div className="portfolio-container">
            <div className="max-w-3xl">
              <div className="flex items-center gap-2.5 sm:gap-3">
                <span
                  className="h-0.5 w-6 rounded-full bg-[var(--color-primary)] sm:w-8"
                  aria-hidden="true"
                />
                <p className="text-xs font-semibold tracking-wide text-[var(--color-primary)] uppercase sm:text-sm">
                  @{PROFILE.handle} · Blog
                </p>
              </div>

              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[var(--color-text)] sm:text-4xl lg:text-5xl">
                Technical Writing &amp;{' '}
                <span className="font-editorial-quote font-semibold italic text-[var(--color-primary)]">
                  Engineering Notes
                </span>
              </h1>

              <p className="mt-3 max-w-[60ch] line-clamp-2 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:mt-4 sm:text-base">
                Documenting design-system decisions, full-stack architecture, and practical lessons from software engineering.
              </p>
            </div>
          </div>
        </section>

        {/* Interactive Explorer */}
        <section className="py-6 sm:py-10 lg:py-14">
          <div className="portfolio-container">
            <BlogExplorer articles={BLOG_ARTICLES} />
          </div>
        </section>
      </main>

      <SiteFooter isSubpage />
    </div>
  );
}
