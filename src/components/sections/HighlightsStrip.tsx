import { Code2, GraduationCap, HeartPulse, Layers } from 'lucide-react';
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
          {HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.id}
              className={`flex items-center gap-2 px-3 py-3 sm:gap-3 sm:px-5 sm:py-5 ${getCellClasses(idx)}`}
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--color-accent-soft)] sm:h-10 sm:w-10 sm:rounded-xl">
                <HighlightIcon icon={item.icon} />
              </span>
              <div className="min-w-0 leading-tight">
                <p className="truncate text-[11px] font-bold text-[var(--color-text)] sm:text-sm">
                  {item.title}
                </p>
                <p className="truncate text-[10px] text-[var(--color-text-muted)] sm:text-xs">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
