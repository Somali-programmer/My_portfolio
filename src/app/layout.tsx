import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import Script from 'next/script';
import type { ReactNode } from 'react';
import { ThemeProvider } from '@/components/theme/ThemeProvider';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-inter',
  display: 'swap',
});

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-playfair-display',
  display: 'swap',
});

function parseMetadataBase(raw?: string): URL | undefined {
  const value = raw?.trim();
  if (!value) return undefined;
  const normalized = /^https?:\/\//i.test(value) ? value : `https://${value}`;
  try {
    return new URL(normalized);
  } catch {
    return undefined;
  }
}

const metadataBase = parseMetadataBase(process.env.NEXT_PUBLIC_SITE_URL);

export const metadata: Metadata = {
  ...(metadataBase ? { metadataBase } : {}),
  title: 'Mawliid Mahamed Abdi — Portfolio',
  description:
    'Dual-theme personal portfolio for Mawliid Mahamed Abdi, Full-Stack Software Engineer — showcasing education, skills, featured projects, writing, and contact.',
  icons: {
    icon: '/images/favicon.png',
  },
  openGraph: {
    title: 'Mawliid Mahamed Abdi — Portfolio',
    description:
      'Dual-theme personal portfolio for Mawliid Mahamed Abdi, Full-Stack Software Engineer — showcasing education, skills, featured projects, writing, and contact.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mawliid Mahamed Abdi — Portfolio',
    description:
      'Dual-theme personal portfolio for Mawliid Mahamed Abdi, Full-Stack Software Engineer — showcasing education, skills, featured projects, writing, and contact.',
  },
};

const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('mawliid-theme');var t=s==='light'||s==='dark'?s:(window.matchMedia&&window.matchMedia('(prefers-color-scheme: light)').matches?'light':'dark');var r=document.documentElement;r.setAttribute('data-theme',t);if(t==='dark'){r.classList.add('dark');}else{r.classList.remove('dark');}}catch(e){document.documentElement.setAttribute('data-theme','dark');document.documentElement.classList.add('dark');}})();`;

const PERSON_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Mawliid Mahamed Abdi',
  alternateName: 'Somali-programmer',
  jobTitle: 'Full-Stack Software Engineer',
  sameAs: ['https://github.com/Somali-programmer'],
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Haramaya University' },
    { '@type': 'CollegeOrUniversity', name: 'Horn International College' },
    { '@type': 'EducationalOrganization', name: 'Hurbad Institute of Technology' },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`dark ${inter.variable} ${playfairDisplay.variable}`}
      suppressHydrationWarning
    >
      <head>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
