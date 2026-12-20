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

export function HighlightsStrip() {
  return (
    <section aria-label="Profile highlights" className="relative z-20 -mt-1 pb-6 sm:pb-10 lg:-mt-4">
      <div className="portfolio-container">
        <div
          className="theme-transition grid grid-cols-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] sm:grid-cols-3 lg:grid-cols-5"
          style={{ boxShadow: 'var(--shadow-card)' }}
        >
          {HIGHLIGHTS.map((item, idx) => {
            const isLast = idx === HIGHLIGHTS.length - 1;
            return (
              <div
                key={item.id}
                className={`flex items-center gap-2 px-3 py-3 sm:gap-3 sm:px-5 sm:py-5 ${
                  isLast ? 'col-span-2 sm:col-span-1' : ''
                } ${
                  idx > 0
                    ? 'border-t border-[var(--color-border)] lg:border-t-0 lg:border-l'
                    : ''
                } ${idx % 2 === 1 ? 'border-l border-[var(--color-border)]' : ''} ${
                  idx === 1 ? 'border-t-0 lg:border-l' : ''
                } ${idx === 2 ? 'sm:border-t-0 sm:border-l' : ''} ${
                  idx === 3 ? 'sm:border-l-0 lg:border-l' : ''
                }`}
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
            );
          })}
        </div>
      </div>
    </section>
  );
}
