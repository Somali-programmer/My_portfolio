'use client';

import { useEffect, useState } from 'react';
import { SiteHeader } from './SiteHeader';

const OBSERVED_SECTION_IDS = ['home', 'about', 'skills', 'projects', 'blog', 'contact'] as const;

export function PortfolioNavShell() {
  const [activeSection, setActiveSection] = useState<string>('home');

  useEffect(() => {
    const sections = OBSERVED_SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75],
      },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <SiteHeader
      activeSection={activeSection}
      onSelectSection={setActiveSection}
    />
  );
}
