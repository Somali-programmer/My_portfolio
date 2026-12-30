import shaamShowCover from '../assets/images/shaam_show_cover_1797725853160.jpg';
import jigjigaAluminumCover from '../assets/images/jigjiga_aluminum_cover_1797725851985.jpg';
import h4hSolutionsCover from '../assets/images/h4h_solutions_cover_1797725851790.jpg';
import blogDualThemeCover from '../assets/images/blog_dual_theme_1798151703818.jpg';
import blogCsPublicHealthCover from '../assets/images/blog_cs_public_health_1798151705266.jpg';
import blogNetworkingCover from '../assets/images/blog_networking_fullstack_1798151704184.jpg';
import blogNextjsPerformanceCover from '../assets/images/blog_nextjs_performance_1798151704994.jpg';
import type {
  BlogArticle,
  CredentialItem,
  EducationItem,
  HighlightItem,
  ProjectItem,
  SkillItem,
} from '../types/portfolio';

export const PROFILE = {
  greeting: "Hello, I'm",
  firstName: 'Mawliid',
  lastName: 'Mahamed Abdi',
  fullName: 'Mawliid Mahamed Abdi',
  role: 'Full-Stack Software Engineer',
  handle: 'Somali-programmer',
  tagline:
    'Building modern, scalable, and user-focused web applications with a passion for technology, innovation, and problem solving.',
  quote: 'Learn by doing. Build for a better tomorrow.',
  heroImage: '/images/mawliid-hero.png',
  heroImageAlt: 'Mawliid Mahamed Abdi working at a server and networking rack',
  aboutParagraph:
    'I am a Full-Stack Software Engineer with an academic background spanning Computer Science, Public Health, and IT Support. I focus on building practical, accessible, and maintainable digital solutions that make a meaningful difference in people’s lives.',
  githubUrl: 'https://github.com/Somali-programmer',
  navLinks: [
    { id: 'home', label: 'Home', href: '#home' },
    { id: 'about', label: 'About', href: '#about' },
    { id: 'skills', label: 'Skills', href: '#skills' },
    { id: 'projects', label: 'Projects', href: '#projects' },
    { id: 'blog', label: 'Blogs', href: '#blog' },
    { id: 'contact', label: 'Contact', href: '#contact' },
  ] as const,
};

export const HIGHLIGHTS: HighlightItem[] = [
  {
    id: 'cs',
    title: 'BSc Computer Science',
    subtitle: 'Haramaya University',
    icon: 'graduation',
  },
  {
    id: 'ph',
    title: 'Public Health',
    subtitle: 'Horn International College',
    icon: 'heart',
  },
  {
    id: 'it',
    title: 'IT Support Pro',
    subtitle: 'Hurbad Institute',
    icon: 'code',
  },
  {
    id: 'eng',
    title: 'Full-Stack Focus',
    subtitle: 'Modern Web & APIs',
    icon: 'layers',
  },
  {
    id: 'gh',
    title: 'Mawliid Mahamed Abdi · Somali-programmer',
    subtitle: 'Read articles & engineering notes',
    icon: 'book',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'haramaya',
    qualification: 'BSc Computer Science',
    institution: 'Haramaya University',
    shortLabel: 'BSc Computer Science – Haramaya University',
    icon: 'graduation',
    focus: 'Software engineering, algorithms, databases, and systems architecture.',
  },
  {
    id: 'horn',
    qualification: 'Public Health',
    institution: 'Horn International College',
    shortLabel: 'Public Health – Horn International College',
    icon: 'heart',
    focus: 'Community health perspective informing human-centered digital products.',
  },
  {
    id: 'hurbad',
    qualification: 'Diploma in IT Support Technician Pro',
    institution: 'Hurbad Institute of Technology',
    shortLabel: 'IT Support Technician Pro – Hurbad Institute of Technology',
    icon: 'monitor',
    focus: 'Networking fundamentals, hardware diagnostics, and systems administration.',
  },
];

export const HERO_TECH_BADGES = [
  'react',
  'nextjs',
  'typescript',
  'nodejs',
  'tailwind',
  'postgresql',
  'supabase',
  'github',
  'docker',
] as const;

export const SKILLS: SkillItem[] = [
  {
    id: 'react',
    name: 'React',
    role: 'Frontend',
    category: 'frontend',
    glyph: 'react',
    accentHex: '#61DAFB',
  },
  {
    id: 'nextjs',
    name: 'Next.js',
    role: 'React Framework',
    category: 'frontend',
    glyph: 'nextjs',
    accentHex: '#111827',
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    role: 'Programming',
    category: 'frontend',
    glyph: 'typescript',
    accentHex: '#3178C6',
  },
  {
    id: 'nodejs',
    name: 'Node.js',
    role: 'Backend',
    category: 'backend',
    glyph: 'nodejs',
    accentHex: '#68A063',
  },
  {
    id: 'supabase',
    name: 'Supabase',
    role: 'Database & Auth',
    category: 'database',
    glyph: 'supabase',
    accentHex: '#3ECF8E',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    role: 'Styling',
    category: 'frontend',
    glyph: 'tailwind',
    accentHex: '#38BDF8',
  },
  {
    id: 'postgresql',
    name: 'PostgreSQL',
    role: 'Database',
    category: 'database',
    glyph: 'postgresql',
    accentHex: '#336791',
  },
  {
    id: 'github',
    name: 'Git & GitHub',
    role: 'Version Control',
    category: 'tools',
    glyph: 'github',
    accentHex: '#6E7681',
  },
  {
    id: 'docker',
    name: 'Docker',
    role: 'Containerization',
    category: 'tools',
    glyph: 'docker',
    accentHex: '#2496ED',
  },
  {
    id: 'linux',
    name: 'Linux',
    role: 'Systems',
    category: 'tools',
    glyph: 'linux',
    accentHex: '#EAB308',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'shaam-show',
    slug: 'shaam-show',
    title: 'Shaam Show',
    subtitle: 'Media & Entertainment Platform',
    summary:
      'Digital media and entertainment showcase focused on accessible video discovery, show programming, and responsive viewing across desktop and mobile.',
    description:
      'Designed as a clean, fast-loading media hub tailored for Somali entertainment and cultural storytelling. Prioritizes clear content hierarchy, mobile usability, and structured show categorization so audiences can browse episodes smoothly on varying connection speeds.',
    role: 'Full-Stack Software Engineer',
    statusLabel: 'Featured Portfolio Project',
    category: 'Web Platform',
    coverImage: shaamShowCover.src,
    coverAlt: 'Editorial preview visual for the Shaam Show media and entertainment platform',
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    highlights: [
      'Mobile-first media discovery layout engineered for readability and fast scanning',
      'Structured show and episode organization with clear visual hierarchy',
      'Responsive component system designed for low-latency browsing across devices',
    ],
    featured: true,
    published: true,
    sortOrder: 1,
  },
  {
    id: 'jigjiga-aluminum',
    slug: 'jigjiga-aluminum-co',
    title: 'Jigjiga Aluminum Co.',
    subtitle: 'Corporate Website',
    summary:
      'Modern corporate web presence highlighting aluminum fabrication products, architectural capabilities, and direct business inquiry pathways.',
    description:
      'Built to present industrial craftsmanship and architectural aluminum solutions with clarity and trust. Organizes product lines, company capabilities, and project inquiry paths into a clean, responsive corporate experience aligned with business goals.',
    role: 'Web Developer & Designer',
    statusLabel: 'Featured Portfolio Project',
    category: 'Corporate Site',
    coverImage: jigjigaAluminumCover.src,
    coverAlt: 'Architectural preview photo representing Jigjiga Aluminum Co. corporate website',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'SEO'],
    highlights: [
      'Crisp corporate brand presentation tailored for architectural and commercial clients',
      'Clear product catalog structure and accessible inquiry navigation',
      'Semantic HTML and structured metadata supporting search discoverability',
    ],
    featured: true,
    published: true,
    sortOrder: 2,
  },
  {
    id: 'h4h-solutions',
    slug: 'h4h-hope-for-the-horn',
    title: 'H4H Solutions',
    subtitle: 'Hope for the Horn',
    summary:
      'Community-centered digital platform concept connecting humanitarian initiatives, awareness resources, and regional outreach in the Horn of Africa.',
    description:
      'Rooted in the intersection of Computer Science and Public Health, H4H (Hope for the Horn) emphasizes clarity, accessibility, and trustworthy storytelling for community programs and stakeholders across desktop and mobile devices.',
    role: 'Full-Stack Developer',
    statusLabel: 'Featured Portfolio Project',
    category: 'Community Platform',
    coverImage: h4hSolutionsCover.src,
    coverAlt: 'Community-focused visual representing H4H Hope for the Horn initiative',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase'],
    highlights: [
      'Human-centered information architecture shaped by public health awareness',
      'Accessible typography and high-contrast visual hierarchy across themes',
      'Modular content design ready for structured database-backed publishing',
    ],
    featured: true,
    published: true,
    sortOrder: 3,
  },
];

export const CREDENTIALS: CredentialItem[] = [
  {
    id: 'jigjiga-project-experience',
    issuerContext: 'company',
    slug: 'jigjiga-aluminum-project-experience',
    type: 'Experience Letter',
    orientation: 'portrait',
    title: 'Certificate of Project Experience',
    issuer: 'Jigjiga Aluminum Co.',
    role: 'Independent Full-Stack Web Developer & UI/UX Designer',
    signatory: 'Jigjiga Aluminum Co. Management',
    issuedAt: 'Nov 12, 2026',
    period: 'Jun 01, 2026 – Nov 12, 2026',
    summary:
      'Official certification confirming end-to-end delivery of Jigjiga Aluminum Co.’s corporate website, database architecture, and administrative CMS.',
    highlights: [
      'Led website planning, system architecture, and responsive UI/UX design',
      'Built front-end, back-end, database management, and admin portal modules',
      'Handled performance optimization, testing, and production deployment',
    ],
    previewImageUrl: '/images/credentials/jigjiga-aluminum-project-experience.png',
    previewWidth: 1818,
    previewHeight: 2570,
    previewAlt:
      'A4 portrait Certificate of Project Experience issued by Jigjiga Aluminum Co. to Mawliid Mahamed Abdi',
    documentUrl: '/assets/aistudio/Certificate_of_Project_Experience_Mawliid__1__33af2572.pdf',
    published: true,
    sortOrder: 1,
  },
  {
    id: 'haramaya-recommendation',
    issuerContext: 'academic',
    slug: 'haramaya-university-cs-recommendation',
    type: 'Recommendation Letter',
    orientation: 'portrait',
    title: 'Academic & Professional Recommendation',
    issuer: 'Haramaya University',
    department: 'Department of Computer Science',
    signatory: 'Alemu Gudeta · Head, Dept. of Computer Science',
    referenceCode: 'Ref. No. CS/0570/2026',
    issuedAt: 'Apr 6, 2026',
    summary:
      'Officially signed and stamped departmental recommendation endorsing Mawliid’s analytical rigor, coursework completion, and professional readiness.',
    highlights: [
      'Completed all required BSc Computer Science coursework with strong performance',
      'Recognized for analytical thinking, problem solving, and self-improvement',
      'Recommended with full confidence for software engineering opportunities',
    ],
    previewImageUrl: '/images/credentials/haramaya-recommendation-letter.png',
    previewWidth: 1870,
    previewHeight: 2420,
    previewAlt:
      'A4 portrait Recommendation Letter from Haramaya University Department of Computer Science for Mawliid Mahamed Abdi',
    documentUrl: '/assets/aistudio/mawliit_mahamed__1__0841a783.pdf',
    published: true,
    sortOrder: 2,
  },
  {
    id: 'jigjiga-appreciation',
    issuerContext: 'company',
    slug: 'jigjiga-aluminum-certificate-of-appreciation',
    type: 'Certificate of Appreciation',
    orientation: 'landscape',
    title: 'Certificate of Appreciation',
    issuer: 'Jigjiga Aluminum Co.',
    role: 'Full-Stack Software Engineer & Digital Ecosystem Developer',
    signatory: 'Management · Jigjiga Aluminum Co.',
    referenceCode: 'JAC-TECH-2026-0881',
    issuedAt: 'Oct 25, 2026',
    summary:
      'Landscape award recognizing distinguished technical leadership, full-stack architecture, and end-to-end engineering excellence.',
    highlights: [
      'Recognized for full-stack architecture and digital ecosystem delivery',
      'Highlights technical leadership establishing an industrial web benchmark',
      'Includes QR-verified official management record and signature',
    ],
    previewImageUrl: '/images/credentials/jigjiga-aluminum-appreciation.png',
    previewWidth: 2572,
    previewHeight: 1819,
    previewAlt:
      'A4 landscape Certificate of Appreciation awarded by Jigjiga Aluminum Co. to Mawliid Mahamed Abdi',
    documentUrl:
      '/assets/aistudio/JAC-Certificate-Mawliid_Mahamed_Abdi-JAC-TECH-2026-0881__1__51dc6b22.pdf',
    published: true,
    sortOrder: 3,
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'dual-theme-design-systems',
    slug: 'dual-theme-css-variables-design-system',
    title: 'Building One Layout with Two Distinct Themes Using CSS Variables',
    excerpt:
      'How to switch between a bold dark orange aesthetic and a crisp electric-blue light mode without duplicating components or causing layout shift.',
    category: 'UI & Design',
    publishedAt: 'Dec 24, 2026',
    readTime: '6 min read',
    status: 'Coming Soon',
    coverImage: blogDualThemeCover.src,
    coverAlt: 'Dual-monitor minimalist studio desk showing warm amber and electric blue UI layout systems',
    featured: true,
    sortOrder: 1,
    overview:
      'Most dark/light toggles simply invert grayscale surfaces. This planned article walks through the architecture behind giving a single React and Tailwind layout two distinct visual personalities—pure black with warm orange accents, and crisp slate-white with electric blue—while keeping maintenance effortless.',
    keyPoints: [
      'Defining canonical design tokens in JSON and mapping them cleanly to :root and data-theme selectors',
      'Preventing initial theme flash before first paint with an inline preference script',
      'Keeping contrast, focus rings, and image scrims balanced across both light and dark surfaces',
    ],
    sections: [
      {
        heading: 'Canonical tokens before component styling',
        body: 'Separating semantic roles (--color-bg, --color-surface, --color-primary, --color-border) from raw hex values lets every section adopt either palette automatically without scattered dark: overrides.',
      },
      {
        heading: 'Eliminating first-paint flicker',
        body: 'Reading the saved theme preference in a lightweight inline script before React hydrates ensures visitors never see a brief flash of the wrong background when refreshing the page.',
      },
      {
        heading: 'Pairing photography and scrims per theme',
        body: 'Images and hero gradients need tailored edge fades so text stays legible against both deep black and bright off-white surfaces while preserving natural warmth and depth.',
      },
    ],
    takeaways: [
      'Keep one layout structure and let semantic CSS custom properties drive the entire theme switch.',
      'Sync both data-theme attributes and Tailwind dark class strategies when using Tailwind CSS v4.',
      'Audit contrast, focus rings, and image edge blending independently in each theme.',
    ],
  },
  {
    id: 'cs-and-public-health',
    slug: 'intersection-of-computer-science-and-public-health',
    title: 'Why Studying Both Computer Science and Public Health Changes How I Build',
    excerpt:
      'Reflections on bringing clarity, empathy, and evidence-based thinking from public health into software engineering and digital product design.',
    category: 'Lifestyle',
    contentStyle: 'lifestyle',
    publishedAt: 'Dec 18, 2026',
    readTime: '5 min read',
    status: 'Coming Soon',
    coverImage: blogCsPublicHealthCover.src,
    coverAlt: 'Minimal desk still life with a laptop displaying network diagrams, a sketch notebook, and a light prism',
    sortOrder: 2,
    keyPoints: [],
    contentBlocks: [
      { type: 'paragraph', text: 'Studying Computer Science alongside Public Health has changed the way I look at technology. I used to think about software mainly through the lens of code, architecture, and functionality. Over time, I began to pay closer attention to the people who use the systems we build and the circumstances in which they use them.' },
      { type: 'paragraph', text: 'Computer Science teaches me how to design and build reliable systems. Public Health encourages me to ask different questions: who benefits, who might be excluded, and whether the information presented can be trusted. These perspectives are not separate in practice. They influence the same product decisions.' },
      { type: 'heading', text: 'Technology should make sense in the real world' },
      { type: 'paragraph', text: 'A product can be technically impressive and still fail the people it was meant to serve. A slow connection, an unfamiliar interface, unclear language, or inaccessible controls can turn a useful application into a frustrating experience. Those details deserve attention from the beginning, not after development is complete.' },
      { type: 'quote', text: 'Good software is not measured only by what it can do, but also by how well it serves the people who depend on it.' },
      { type: 'paragraph', text: 'This combination has also influenced how I approach information. Public-facing digital products should communicate clearly, distinguish verified facts from assumptions, and avoid presenting attractive numbers that have no meaningful basis. Trust is part of the product, not a decoration added to its interface.' },
      { type: 'heading', text: 'A broader way of thinking' },
      { type: 'paragraph', text: 'I do not see these two fields as competing directions. They give me complementary ways to understand problems: one helps me engineer a solution, while the other reminds me to examine its human context. I want that balance to remain part of the way I learn, build, and make decisions as a software engineer.' },
    ],
  },
  {
    id: 'it-support-to-fullstack',
    slug: 'from-networking-racks-to-fullstack-development',
    title: 'From Networking Racks to Full-Stack Web Applications',
    excerpt:
      'How hands-on IT support and Linux fundamentals help full-stack developers reason better about deployment, debugging, and reliability.',
    category: 'Tech Industry',
    publishedAt: 'Dec 10, 2026',
    readTime: '7 min read',
    status: 'Coming Soon',
    coverImage: blogNetworkingCover.src,
    coverAlt: 'Neatly routed fiber optic server rack cables illuminated by warm amber indicator lights',
    sortOrder: 3,
    overview:
      'Hands-on training as an IT Support Technician at Hurbad Institute of Technology gave me a practical appreciation for the hardware, cables, and Linux servers underneath modern web apps. This outline explores how that systems mindset elevates everyday full-stack work.',
    keyPoints: [
      'Understanding DNS, TLS, and server environments beyond local development',
      'Structuring repeatable workflows with Git, GitHub, and Docker containers',
      'Diagnosing performance bottlenecks with a systems-level mindset',
    ],
    sections: [
      {
        heading: 'Seeing past localhost',
        body: 'When a web app breaks in production, knowing how DNS resolution, reverse proxies, TLS certificates, and ports interact turns guesswork into structured diagnosis.',
      },
      {
        heading: 'Consistent environments with Linux and containers',
        body: 'Comfort with the Linux command line, environment variables, and Docker reduces the classic friction between local development machines and cloud hosts.',
      },
      {
        heading: 'Troubleshooting as an engineering habit',
        body: 'IT support teaches calm, hypothesis-driven debugging: reproduce the issue, isolate the failing layer, verify logs, and confirm the fix holds across reloads.',
      },
    ],
    takeaways: [
      'Networking and Linux literacy make full-stack engineers far more independent at deployment time.',
      'Methodical layer-by-layer debugging saves hours on tricky production issues.',
      'Version control and reproducible builds protect reliability as projects grow.',
    ],
  },
  {
    id: 'nextjs-mobile-performance',
    slug: 'mobile-first-performance-and-media-in-nextjs',
    title: 'Mobile-First Performance and Image Optimization in Next.js',
    excerpt:
      'Practical patterns for responsive layouts, right-sized image delivery, and crisp typography that load fast across mobile networks.',
    category: 'Engineering',
    publishedAt: 'Dec 02, 2026',
    readTime: '6 min read',
    status: 'Coming Soon',
    coverImage: blogNextjsPerformanceCover.src,
    coverAlt: 'Black smartphone and aluminum laptop resting on a dark slate desk with warm orange rim lighting',
    sortOrder: 4,
    overview:
      'Most visitors experience modern web portfolios and content sites on phones first. This outline captures the practical Next.js patterns used to balance rich editorial photography, responsive card grids, and fast initial rendering on mobile devices.',
    keyPoints: [
      'Matching image aspect ratios and responsive sizes attributes to avoid layout shift',
      'Prioritizing above-the-fold media while lazy-loading lower gallery sections',
      'Keeping component trees lean with Server Components and targeted client islands',
    ],
    sections: [
      {
        heading: 'Aspect-ratio discipline eliminates jumpiness',
        body: 'Wrapping responsive thumbnails inside fixed 16:9 containers ensures the card grid holds steady before images finish decoding on slower connections.',
      },
      {
        heading: 'Shipping less JavaScript to mobile browsers',
        body: 'Keeping article pages, headers, and footers as Server Components while isolating search and filter state in small client islands keeps interactions snappy.',
      },
      {
        heading: 'Typography and touch spacing for small screens',
        body: 'Scaling headings gracefully from mobile to desktop and preserving generous touch targets creates comfortable reading without horizontal overflow.',
      },
    ],
    takeaways: [
      'Always provide accurate sizes hints on fill images inside responsive CSS grids.',
      'Use Server Components by default and add client boundaries only where interactivity lives.',
      'Validate mobile card density and readable contrast before fine-tuning desktop flourishes.',
    ],
  },
];
