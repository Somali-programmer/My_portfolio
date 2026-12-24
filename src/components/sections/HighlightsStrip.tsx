import Image from 'next/image';
import Link from 'next/link';
import { BookOpen, Code2, ExternalLink, GraduationCap, HeartPulse, Layers } from 'lucide-react';
import { HIGHLIGHTS } from '@/data/portfolio';
import { GitHubIcon } from '../icons/BrandIcons';

function HighlightIcon({ icon }: { icon: (typeof HIGHLIGHTS)[number]['icon'] }) {
  const cls = 'h-4 w-4 text-[var(--color-primary)] sm:h-5 sm:w-5';
  switch (icon) {
    case 'graduation':
      return <GraduationCap className={cls} aria-hidden="true" />;
    case 'heart':
      return <HeartPulse className={cls} aria-hidden="true" />;
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'layers':
      return <Layers className={cls} aria-hidden="true" />;
    case 'github':
      return <GitHubIcon className={cls} />;
    case 'book':
      return <BookOpen className={cls} aria-hidden="true" />;
  }
}

function getCellClasses(idx: number): string {
  // Mobile puts Somali-programmer (idx 4) on top full-width, with the other 4 in a 2x2 grid below.
  // Tablet (sm:) and desktop (lg:) keep original 1->5 order unchanged.
  switch (idx) {
    case 0:
      return 'order-2 border-t border-[var(--color-border)] sm:order-none sm:border-t-0 sm:border-l-0 lg:border-t-0 lg:border-l-0';
    case 1:
      return 'order-3 border-t border-l border-[var(--color-border)] sm:order-none sm:border-t-0 sm:border-l lg:border-t-0 lg:border-l';
    case 2:
      return 'order-4 border-t border-[var(--color-border)] sm:order-none sm:border-t-0 sm:border-l lg:border-t-0 lg:border-l';
    case 3:
      return 'order-5 border-t border-l border-[var(--color-border)] sm:order-none sm:border-t sm:border-l-0 lg:border-t-0 lg:border-l';
    case 4:
      return 'order-1 col-span-2 border-0 sm:order-none sm:col-span-1 sm:border-t sm:border-l sm:border-[var(--color-border)] lg:border-t-0 lg:border-l';
    default:
      return '';
  }
}

export function HighlightsStrip() {
  return (
    <section aria-label="Profile highlights" className="relative z-20 -mt-1 pb-6 sm:pb-10 lg:-mt-4">
      <div className="portfolio-container">
        <div
          className="theme-transition grid grid-cols-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] sm:grid-cols-3 lg:grid-cols-5"
          style={{ boxShadow: 'var(--shadow-card)' }}
        >
          {HIGHLIGHTS.map((item, idx) => {
            const isBlogCard = item.icon === 'book';
            const content = (
              <>
                <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--color-accent-soft)] sm:h-10 sm:w-10 sm:rounded-xl">
                  <HighlightIcon icon={item.icon} />
                </span>
                <div className="relative z-10 min-w-0 flex-1 leading-tight">
                  <p
                    className={`text-[11px] font-bold text-[var(--color-text)] sm:truncate sm:text-sm ${
                      isBlogCard ? 'leading-snug' : 'truncate'
                    }`}
                  >
                    {item.title}
                  </p>
                  <p
                    className={`truncate text-[10px] text-[var(--color-text-muted)] sm:text-xs ${
                      isBlogCard ? 'mt-0.5' : ''
                    }`}
                  >
                    {item.subtitle}
                  </p>
                </div>
                {isBlogCard && (
                  <span
                    aria-hidden="true"
                    className="relative z-10 ml-auto flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--color-surface)]/75 backdrop-blur-xs transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-8 sm:w-8"
                  >
                    <ExternalLink className="h-4 w-4 text-[var(--color-primary)] sm:h-[18px] sm:w-[18px]" />
                  </span>
                )}
              </>
            );

            if (isBlogCard) {
              return (
                <Link
                  key={item.id}
                  href="/blog"
                  className={`theme-transition group relative flex items-center gap-2.5 overflow-hidden rounded-t-2xl px-3.5 py-3 hover:bg-[var(--color-surface-soft)] sm:gap-3 sm:rounded-none sm:px-5 sm:py-5 lg:rounded-r-2xl ${getCellClasses(idx)}`}
                >
                  {/* Theme-matched right-side background artwork (orange in dark mode, blue in light mode) */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-0 w-[64%] overflow-hidden sm:w-[72%] lg:w-[80%]"
                  >
                    <Image
                      src="/images/orange_card_background.png"
                      alt=""
                      fill
                      sizes="(max-width: 640px) 65vw, (max-width: 1024px) 30vw, 240px"
                      className="hidden object-cover object-[86%_60%] opacity-90 transition-transform duration-300 group-hover:scale-105 dark:block"
                    />
                    <Image
                      src="/images/blue_card_background.png"
                      alt=""
                      fill
                      sizes="(max-width: 640px) 65vw, (max-width: 1024px) 30vw, 240px"
                      className="block object-cover object-[86%_60%] opacity-75 transition-transform duration-300 group-hover:scale-105 dark:hidden"
                    />
                    <div
                      className="absolute inset-0"
                      style={{
                        background:
                          'linear-gradient(90deg, var(--color-surface) 0%, color-mix(in srgb, var(--color-surface) 90%, transparent) 24%, transparent 66%)',
                      }}
                    />
                  </div>
                  {content}
                </Link>
              );
            }

            return (
              <div
                key={item.id}
                className={`flex items-center gap-2 px-3 py-3 sm:gap-3 sm:px-5 sm:py-5 ${getCellClasses(idx)}`}
              >
                {content}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
