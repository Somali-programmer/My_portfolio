import { useState } from 'react';
import { ArrowRight, Mail, Server } from 'lucide-react';
import { HERO_TECH_BADGES, PROFILE, SKILLS } from '../../data/portfolio';
import { TechGlyph } from '../icons/BrandIcons';

export function HeroSection() {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const badgeSkills = HERO_TECH_BADGES.map((id) =>
    SKILLS.find((skill) => skill.id === id),
  ).filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="theme-transition hero-backdrop-glow relative overflow-hidden"
    >
      <div className="portfolio-container relative grid min-h-[560px] items-stretch gap-8 py-8 lg:min-h-[540px] lg:grid-cols-12 lg:gap-0 lg:py-0">
        {/* Mobile Portrait (visible below lg) */}
        <div className="relative h-[300px] overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] sm:h-[360px] lg:hidden">
          {!heroImgFailed ? (
            <img
              src={PROFILE.heroImage}
              alt={PROFILE.heroImageAlt}
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="h-full w-full object-cover object-top"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[var(--color-surface-soft)] text-[var(--color-text-muted)]">
              <Server className="h-10 w-10 text-[var(--color-primary)]" aria-hidden="true" />
              <span className="text-sm font-medium">{PROFILE.fullName}</span>
            </div>
          )}
          <div className="hero-scrim-mobile pointer-events-none absolute inset-0" />
        </div>

        {/* Left Content Column */}
        <div className="relative z-10 flex flex-col justify-center lg:col-span-7 lg:py-16 lg:pr-10">
          <p className="mb-3 inline-flex w-fit items-center gap-2 text-xs font-semibold tracking-wide text-[var(--color-primary)] sm:text-sm">
            {PROFILE.greeting}
          </p>

          <h1
            id="hero-heading"
            className="text-4xl font-extrabold leading-[1.08] tracking-tight text-[var(--color-text)] sm:text-5xl xl:text-[3.75rem]"
          >
            {PROFILE.firstName}{' '}
            <span className="text-[var(--color-primary)]">{PROFILE.lastName}</span>
          </h1>

          <p className="mt-3 text-xl font-bold tracking-tight text-[var(--color-text)] sm:text-2xl xl:text-[1.75rem]">
            {PROFILE.role}
          </p>

          <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-[var(--color-text-secondary)]">
            {PROFILE.tagline}
          </p>

          {/* CTAs */}
          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="theme-transition inline-flex min-h-[46px] whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-full bg-[var(--color-primary)] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[var(--color-primary-hover)]"
              style={{ boxShadow: 'var(--shadow-button)' }}
            >
              View My Projects
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#contact"
              className="theme-transition inline-flex min-h-[46px] whitespace-nowrap shrink-0 items-center justify-center gap-2 rounded-full border border-[var(--color-border-strong)] bg-[var(--color-surface)] px-6 py-2.5 text-sm font-semibold text-[var(--color-text)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Get in Touch
            </a>
          </div>

          {/* Technology badge strip */}
          <ul
            aria-label="Core technologies"
            className="mt-8 flex flex-wrap items-center gap-2.5"
          >
            {badgeSkills.map((skill) => (
              <li key={skill.id}>
                <a
                  href="#skills"
                  title={`${skill.name} — ${skill.role}`}
                  aria-label={`${skill.name}: ${skill.role}`}
                  className="theme-transition flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] hover:-translate-y-0.5 hover:border-[var(--color-primary)]"
                >
                  <TechGlyph glyph={skill.glyph} className="h-6 w-6" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Right Full-Height Portrait Column (lg+) */}
        <div className="relative hidden lg:col-span-5 lg:block">
          <div className="absolute inset-y-0 right-0 -mr-14 w-[calc(100%+7.5rem)] overflow-hidden">
            {!heroImgFailed ? (
              <img
                src={PROFILE.heroImage}
                alt={PROFILE.heroImageAlt}
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="h-full w-full object-cover object-[50%_18%]"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[var(--color-surface-soft)] text-[var(--color-text-muted)]">
                <Server className="h-12 w-12 text-[var(--color-primary)]" aria-hidden="true" />
                <span className="text-sm font-medium">{PROFILE.fullName}</span>
              </div>
            )}
            <div className="hero-scrim-desktop pointer-events-none absolute inset-0" />
            <div className="hero-scrim-bottom pointer-events-none absolute inset-0" />
          </div>
        </div>
      </div>
    </section>
  );
}
