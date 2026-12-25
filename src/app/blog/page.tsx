import type { Metadata } from 'next';
import Image from 'next/image';
import { PROFILE } from '@/data/portfolio';
import { getPublishedBlogs } from '@/services/blogs.service';
import { SiteHeader } from '@/components/layout/SiteHeader';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { BlogExplorer } from '@/components/blog/BlogExplorer';

export const metadata: Metadata = {
  title: `Blogs — ${PROFILE.fullName}`,
  description:
    'Technical writing, architecture notes, and planned engineering outlines on dual-theme design systems, full-stack development, and human-centered software.',
  openGraph: {
    title: `Blogs — ${PROFILE.fullName}`,
    description:
      'Engineering notes and planned articles by Mawliid Mahamed Abdi (Somali-programmer).',
    type: 'website',
  },
};

export default async function BlogPage() {
  const articles = await getPublishedBlogs();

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
        {/* Editorial Blog Hero with Dual-Theme Card Backgrounds */}
        <section className="relative flex min-h-[250px] flex-col overflow-hidden border-b border-[var(--color-border)] pt-5 pb-2 sm:min-h-[320px] sm:pt-8 sm:pb-2.5 lg:min-h-[360px]">
          {/* Theme-matched background artwork (orange in dark mode, blue in light mode) */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <Image
              src="/images/orange_card_background.png"
              alt=""
              fill
              priority
              sizes="100vw"
              className="hidden scale-[1.06] object-cover object-[78%_58%] dark:block"
            />
            <Image
              src="/images/blue_card_background.png"
              alt=""
              fill
              priority
              sizes="100vw"
              className="block scale-[1.06] object-cover object-[78%_58%] dark:hidden"
            />
          </div>

          <div className="portfolio-container relative z-10 flex flex-1 flex-col justify-between gap-8">
            <div className="mx-auto w-full max-w-4xl px-3 text-center sm:px-6">
              <h1 className="text-[2rem] leading-tight font-extrabold tracking-tight text-white [text-shadow:0_2px_12px_rgba(0,0,0,0.45)] sm:text-[2.75rem] lg:text-[3.4rem]">
                Technical Writing &amp;{' '}
                <span className="font-editorial-quote font-semibold italic text-white">
                  Engineering Notes
                </span>
              </h1>
            </div>

            <div className="flex w-full items-center justify-center gap-3 px-3 sm:gap-4 sm:px-6">
              <span
                className="h-0.5 w-9 rounded-full bg-white/90 sm:w-14"
                aria-hidden="true"
              />
              <p className="text-[13px] font-semibold tracking-wider text-white uppercase [text-shadow:0_1px_8px_rgba(0,0,0,0.5)] sm:text-base">
                @{PROFILE.handle} · Blogs
              </p>
              <span
                className="h-0.5 w-9 rounded-full bg-white/90 sm:w-14"
                aria-hidden="true"
              />
            </div>
          </div>
        </section>

        {/* Interactive Explorer */}
        <section id="articles" className="scroll-mt-20 py-6 sm:py-10 lg:py-14">
          <div className="portfolio-container">
            <BlogExplorer articles={articles} />
          </div>
        </section>
      </main>

      <SiteFooter isSubpage />
    </div>
  );
}
