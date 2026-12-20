import { ArrowRight, Mail } from 'lucide-react';
import { HERO_TECH_BADGES, PROFILE, SKILLS } from '@/data/portfolio';
import { TechGlyph } from '../icons/BrandIcons';
import { HeroPortrait } from './HeroPortrait';

export function HeroSection() {
  const badgeSkills = HERO_TECH_BADGES.map((id) =>
    SKILLS.find((skill) => skill.id === id),
  ).filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="theme-transition hero-backdrop-glow relative overflow-hidden"
    >
      {/* Mobile / Tablet full-bleed background portrait matching dark-mode-mobile-reference.png */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 left-[18%] overflow-hidden sm:left-[28%] lg:hidden"
      >
        <HeroPortrait
          src={PROFILE.heroImage}
          alt={PROFILE.heroImageAlt}
          fallbackLabel={PROFILE.fullName}
          sizes="(max-width: 1023px) 100vw, 45vw"
          className="object-cover object-[66%_16%]"
          iconClassName="h-9 w-9"
        />
        <div className="hero-scrim-mobile absolute inset-0" />
      </div>

      {/* Subtle left-edge seamless backdrop fade on mobile */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-[30%] lg:hidden"
        style={{
          background:
            'linear-gradient(90deg, var(--hero-fade-start) 58%, var(--hero-fade-transparent) 100%)',
        }}
      />

      <div className="portfolio-container relative grid min-h-[370px] items-stretch py-7 sm:min-h-[460px] sm:py-12 lg:min-h-[540px] lg:grid-cols-12 lg:gap-0 lg:py-0">
        {/* Left Content Column */}
        <div className="relative z-10 flex flex-col justify-center lg:col-span-7 lg:py-16 lg:pr-10">
          <p className="mb-1.5 inline-flex w-fit items-center gap-2 text-[11px] font-semibold tracking-wide text-[var(--color-primary)] sm:mb-3 sm:text-sm">
            {PROFILE.greeting}
          </p>

          <h1
            id="hero-heading"
            className="max-w-[13ch] text-[1.8rem] font-extrabold leading-[1.08] tracking-tight text-[var(--color-text)] sm:max-w-none sm:text-5xl xl:text-[3.75rem]"
          >
            {PROFILE.firstName}{' '}
            <span className="text-[var(--color-primary)]">{PROFILE.lastName}</span>
          </h1>

          <p className="mt-1.5 text-[15px] font-bold tracking-tight text-[var(--color-text)] sm:mt-3 sm:text-2xl xl:text-[1.75rem]">
            {PROFILE.role}
          </p>

          <p className="mt-2.5 max-w-[27ch] text-xs leading-relaxed text-[var(--color-text-secondary)] sm:mt-4 sm:max-w-[44ch] sm:text-base lg:max-w-[54ch]">
            {PROFILE.tagline}
          </p>

          {/* CTAs — compact single row on mobile */}
          <div className="mt-4 flex flex-wrap items-center gap-2 sm:mt-7 sm:gap-3.5">
            <a
              href="#projects"
              className="theme-transition inline-flex min-h-[40px] whitespace-nowrap shrink-0 items-center justify-center gap-1.5 rounded-full bg-[var(--color-primary)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--color-primary-hover)] sm:min-h-[46px] sm:gap-2 sm:px-6 sm:py-2.5 sm:text-sm"
              style={{ boxShadow: 'var(--shadow-button)' }}
            >
              View Projects
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="theme-transition inline-flex min-h-[40px] whitespace-nowrap shrink-0 items-center justify-center gap-1.5 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)]/90 px-4 py-2 text-xs font-semibold text-[var(--color-text)] backdrop-blur-sm hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] sm:min-h-[46px] sm:gap-2 sm:px-6 sm:py-2.5 sm:text-sm"
            >
              <Mail className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
              Get in Touch
            </a>
          </div>

          {/* Technology badge strip */}
          <ul
            aria-label="Core technologies"
            className="mt-4 flex flex-wrap items-center gap-1.5 sm:mt-8 sm:gap-2.5"
          >
            {badgeSkills.map((skill) => (
              <li key={skill.id}>
                <a
                  href="#skills"
                  title={`${skill.name} — ${skill.role}`}
                  aria-label={`${skill.name}: ${skill.role}`}
                  className="theme-transition flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]/90 backdrop-blur-sm hover:-translate-y-0.5 hover:border-[var(--color-primary)] sm:h-11 sm:w-11 sm:rounded-xl"
                >
                  <TechGlyph glyph={skill.glyph} className="h-4 w-4 sm:h-6 sm:w-6" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Full-Height Portrait Column (lg+) */}
        <div className="relative hidden lg:col-span-5 lg:block">
          <div className="absolute inset-y-0 right-0 -mr-14 w-[calc(100%+7.5rem)] overflow-hidden">
            <HeroPortrait
              src={PROFILE.heroImage}
              alt={PROFILE.heroImageAlt}
              fallbackLabel={PROFILE.fullName}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover object-[50%_18%]"
              iconClassName="h-12 w-12"
            />
            <div className="hero-scrim-desktop pointer-events-none absolute inset-0" />
            <div className="hero-scrim-bottom pointer-events-none absolute inset-0" />
          </div>
        </div>
      </div>
    </section>
  );
}
