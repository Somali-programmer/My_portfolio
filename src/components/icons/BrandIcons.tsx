import type { SVGProps } from 'react';

export function BrandLogoMark({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M2 31L11.2 5H17.6L11.8 21.8L20 9.5L28.2 21.8L22.4 5H28.8L38 31H31.2L26 16.5L20 25.5L14 16.5L8.8 31H2Z"
        fill="var(--color-primary)"
      />
      <path
        d="M17.2 31L20 25.5L22.8 31H17.2Z"
        fill="var(--color-accent)"
      />
    </svg>
  );
}

export function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

export function GitHubIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5C5.65.5.5 5.65.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a10.97 10.97 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.39-5.26 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

export function YouTubeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M23.5 6.2a3.02 3.02 0 0 0-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.51A3.02 3.02 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3.02 3.02 0 0 0 2.12 2.14c1.88.51 9.38.51 9.38.51s7.5 0 9.38-.51a3.02 3.02 0 0 0 2.12-2.14A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.55 15.57V8.43L15.82 12l-6.27 3.57Z" />
    </svg>
  );
}

export function TechGlyph({ glyph, className = 'h-6 w-6' }: { glyph: string; className?: string }) {
  switch (glyph) {
    case 'react':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="2.8" fill="#61DAFB" />
          <ellipse cx="16" cy="16" rx="12" ry="4.6" stroke="#61DAFB" strokeWidth="1.8" />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.6"
            transform="rotate(60 16 16)"
            stroke="#61DAFB"
            strokeWidth="1.8"
          />
          <ellipse
            cx="16"
            cy="16"
            rx="12"
            ry="4.6"
            transform="rotate(120 16 16)"
            stroke="#61DAFB"
            strokeWidth="1.8"
          />
        </svg>
      );
    case 'nextjs':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <circle cx="16" cy="16" r="13" fill="var(--color-text)" />
          <path
            d="M11.5 22V10h1.9l9.4 12.6"
            stroke="var(--color-bg)"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M20.5 10v8" stroke="var(--color-bg)" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="3" y="3" width="26" height="26" rx="5" fill="#3178C6" />
          <text
            x="16"
            y="22.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="13.5"
            fontWeight="800"
            fontFamily="Inter, sans-serif"
          >
            TS
          </text>
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M16 3L27.3 9.5v13L16 29 4.7 22.5v-13L16 3Z"
            stroke="#68A063"
            strokeWidth="2.2"
            fill="rgba(104,160,99,0.12)"
          />
          <text
            x="16"
            y="20.2"
            textAnchor="middle"
            fill="#68A063"
            fontSize="10.5"
            fontWeight="800"
            fontFamily="Inter, sans-serif"
          >
            JS
          </text>
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M16 9c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.2 1.2 2.5 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6C20.3 10.4 19 9 16 9ZM10 16.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.2 1.2 2.5 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6-1.2-1.2-2.5-2.6-5.5-2.6Z"
            fill="#38BDF8"
          />
        </svg>
      );
    case 'postgresql':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <ellipse cx="16" cy="9" rx="10" ry="4.2" stroke="#3B82F6" strokeWidth="2" fill="rgba(59,130,246,0.16)" />
          <path
            d="M6 9v7c0 2.3 4.5 4.2 10 4.2s10-1.9 10-4.2V9M6 16v7c0 2.3 4.5 4.2 10 4.2s10-1.9 10-4.2v-7"
            stroke="#3B82F6"
            strokeWidth="2"
          />
        </svg>
      );
    case 'supabase':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <path
            d="M17.8 27.6c-.6.8-1.9.3-1.9-.7V17.4h10.2c1.1 0 1.7 1.2 1 2.1L17.8 27.6Z"
            fill="#3ECF8E"
          />
          <path
            d="M14.2 4.4c.6-.8 1.9-.3 1.9.7v9.5H5.9c-1.1 0-1.7-1.2-1-2.1L14.2 4.4Z"
            fill="#249E6B"
          />
        </svg>
      );
    case 'github':
      return <GitHubIcon className={className} style={{ color: 'var(--color-text)' }} />;
    case 'docker':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="7" y="13" width="3.4" height="3.2" rx="0.5" fill="#2496ED" />
          <rect x="11.4" y="13" width="3.4" height="3.2" rx="0.5" fill="#2496ED" />
          <rect x="15.8" y="13" width="3.4" height="3.2" rx="0.5" fill="#2496ED" />
          <rect x="11.4" y="9" width="3.4" height="3.2" rx="0.5" fill="#2496ED" />
          <rect x="15.8" y="9" width="3.4" height="3.2" rx="0.5" fill="#2496ED" />
          <path
            d="M4.5 18.2h18.8c1.6 0 2.9-.7 3.8-1.8.8.4 1.8.4 2.6-.1-.4 1.5-1.5 2.8-2.9 3.4-.9 3.8-4.3 6.3-9.3 6.3-6.4 0-11.2-2.7-13-7.8Z"
            fill="#2496ED"
          />
        </svg>
      );
    case 'linux':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" aria-hidden="true">
          <rect x="4" y="5" width="24" height="22" rx="4" stroke="var(--color-text-secondary)" strokeWidth="2" />
          <path
            d="M10 13l4 3-4 3M16.5 19H22"
            stroke="#EAB308"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return null;
  }
}
