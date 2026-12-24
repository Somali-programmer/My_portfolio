import { ArrowRight, Mail } from 'lucide-react';
import { HERO_TECH_BADGES, PROFILE, SKILLS } from '@/data/portfolio';
import {
  FacebookIcon,
  GitHubIcon,
  LinkedInIcon,
  TechGlyph,
  TikTokIcon,
  WhatsAppIcon,
  XIcon,
} from '../icons/BrandIcons';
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
        className="pointer-events-none absolute inset-y-0 left-0 w-[28%] sm:w-[34%] lg:hidden"
        style={{
          background:
            'linear-gradient(90deg, var(--hero-fade-start) 72%, var(--hero-fade-transparent) 100%)',
        }}
      />

      <div className="portfolio-container relative grid min-h-[350px] items-stretch pt-5 pb-6 sm:min-h-[460px] sm:py-12 lg:min-h-[540px] lg:grid-cols-12 lg:gap-0 lg:py-0">
        {/* Left Content Column */}
        <div className="relative z-10 flex flex-col justify-start sm:justify-center lg:col-span-7 lg:py-16 lg:pr-10">
          <p className="mb-1.5 inline-flex w-fit items-center gap-2 text-sm font-bold tracking-tight text-[var(--color-text)] sm:mb-2.5 sm:text-lg lg:text-xl">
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

          {/* Social media links on mobile & tablet (lg:hidden) — only GitHub URL is verified; others point to Contact until owner provides links */}
          <ul
            aria-label="Social media profiles"
            className="mt-4 flex flex-wrap items-center gap-2 sm:mt-8 sm:gap-2.5 lg:hidden"
          >
            {[
              {
                id: 'linkedin',
                label: 'LinkedIn (link pending confirmation)',
                href: '#contact',
                external: false,
                icon: <LinkedInIcon className="h-[18px] w-[18px] text-[#0A66C2] sm:h-5 sm:w-5" />,
              },
              {
                id: 'x',
                label: 'X (link pending confirmation)',
                href: '#contact',
                external: false,
                icon: <XIcon className="h-4 w-4 text-[var(--color-text)] sm:h-[18px] sm:w-[18px]" />,
              },
              {
                id: 'github',
                label: `GitHub — github.com/${PROFILE.handle}`,
                href: PROFILE.githubUrl,
                external: true,
                icon: <GitHubIcon className="h-[18px] w-[18px] text-[var(--color-text)] sm:h-5 sm:w-5" />,
              },
              {
                id: 'tiktok',
                label: 'TikTok (link pending confirmation)',
                href: '#contact',
                external: false,
                icon: <TikTokIcon className="h-[17px] w-[17px] text-[var(--color-text)] sm:h-5 sm:w-5" />,
              },
              {
                id: 'facebook',
                label: 'Facebook (link pending confirmation)',
                href: '#contact',
                external: false,
                icon: <FacebookIcon className="h-[18px] w-[18px] text-[#1877F2] sm:h-5 sm:w-5" />,
              },
              {
                id: 'whatsapp',
                label: 'WhatsApp (link pending confirmation)',
                href: '#contact',
                external: false,
                icon: <WhatsAppIcon className="h-[18px] w-[18px] text-[#25D366] sm:h-5 sm:w-5" />,
              },
            ].map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  title={item.label}
                  aria-label={item.label}
                  className="theme-transition flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)]/90 backdrop-blur-sm hover:-translate-y-0.5 hover:border-[var(--color-primary)] sm:h-11 sm:w-11 sm:rounded-xl"
                >
                  {item.icon}
                </a>
              </li>
            ))}
          </ul>

          {/* Technology badge strip on desktop (lg+) */}
          <ul
            aria-label="Core technologies"
            className="mt-8 hidden flex-wrap items-center gap-2.5 lg:flex"
          >
            {badgeSkills.map((skill) => (
              <li key={skill.id}>
                <a
                  href="#skills"
                  title={`${skill.name} — ${skill.role}`}
                  aria-label={`${skill.name}: ${skill.role}`}
                  className="theme-transition flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]/90 backdrop-blur-sm hover:-translate-y-0.5 hover:border-[var(--color-primary)]"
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
            <HeroPortrait
              src={PROFILE.heroImage}
              alt={PROFILE.heroImageAlt}
              fallbackLabel={PROFILE.fullName}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover object-[50%_18%]"
              iconClassName="h-12 w-12"
            />
            <div className="hero-scrim-desktop pointer-events-none absolute inset-0" />
          </div>
        </div>
      </div>
    </section>
  );
}
