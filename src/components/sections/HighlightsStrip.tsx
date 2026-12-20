import { Code2, GraduationCap, HeartPulse, Layers } from 'lucide-react';
import { HIGHLIGHTS } from '../../data/portfolio';
import { GitHubIcon } from '../icons/BrandIcons';

function HighlightIcon({ icon }: { icon: (typeof HIGHLIGHTS)[number]['icon'] }) {
  const cls = 'h-5 w-5 text-[var(--color-primary)]';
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
    <section aria-label="Profile highlights" className="relative z-20 -mt-2 pb-10 lg:-mt-4">
      <div className="portfolio-container">
        <div
          className="theme-transition grid grid-cols-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] lg:grid-cols-5"
          style={{ boxShadow: 'var(--shadow-card)' }}
        >
          {HIGHLIGHTS.map((item, idx) => {
            const isLast = idx === HIGHLIGHTS.length - 1;
            return (
              <div
                key={item.id}
                className={`flex items-center gap-3 px-4 py-4 sm:px-5 sm:py-5 ${
                  isLast ? 'col-span-2 lg:col-span-1' : ''
                } ${
                  idx > 0
                    ? 'border-t border-[var(--color-border)] lg:border-t-0 lg:border-l'
                    : ''
                } ${idx % 2 === 1 ? 'border-l border-[var(--color-border)]' : ''} ${
                  idx === 1 ? 'border-t-0 lg:border-l' : ''
                }`}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent-soft)]">
                  <HighlightIcon icon={item.icon} />
                </span>
                <div className="min-w-0 leading-snug">
                  <p className="truncate text-sm font-bold text-[var(--color-text)]">
                    {item.title}
                  </p>
                  <p className="truncate text-xs text-[var(--color-text-muted)]">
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
