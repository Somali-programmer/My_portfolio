import { PROFILE } from '@/data/portfolio';
import { getHomePortfolioData } from '@/services/portfolio.service';
import { PortfolioNavShell } from '@/components/layout/PortfolioNavShell';
import { SiteFooter } from '@/components/layout/SiteFooter';
import { HeroSection } from '@/components/sections/HeroSection';
import { HighlightsStrip } from '@/components/sections/HighlightsStrip';
import { AboutAndSkillsSection } from '@/components/sections/AboutAndSkillsSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { BlogSection } from '@/components/sections/BlogSection';
import { ContactSection } from '@/components/sections/ContactSection';

export default async function HomePage() {
  const { projects, credentials, blogs } = await getHomePortfolioData();

  return (
    <div className="flex min-h-screen flex-col bg-[var(--color-bg)] text-[var(--color-text)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[var(--color-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <PortfolioNavShell />

      <main id="main-content" className="flex-1">
        <HeroSection />
        <HighlightsStrip />
        <AboutAndSkillsSection />
        <ProjectsSection projects={projects} githubUrl={PROFILE.githubUrl} />
        <ExperienceSection items={credentials} />
        <BlogSection articles={blogs} />
        <ContactSection />
      </main>

      <SiteFooter />
    </div>
  );
}
