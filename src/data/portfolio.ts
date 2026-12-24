import shaamShowCover from '../assets/images/shaam_show_cover_1797725853160.jpg';
import jigjigaAluminumCover from '../assets/images/jigjiga_aluminum_cover_1797725851985.jpg';
import h4hSolutionsCover from '../assets/images/h4h_solutions_cover_1797725851790.jpg';
import type {
  BlogArticle,
  EducationItem,
  ExperienceItem,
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
    { id: 'blog', label: 'Blog', href: '#blog' },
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
    coverImage: shaamShowCover,
    coverAlt: 'Editorial preview visual for the Shaam Show media and entertainment platform',
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    highlights: [
      'Mobile-first media discovery layout engineered for readability and fast scanning',
      'Structured show and episode organization with clear visual hierarchy',
      'Responsive component system designed for low-latency browsing across devices',
    ],
    repositoryUrl: 'https://github.com/Somali-programmer',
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
    coverImage: jigjigaAluminumCover,
    coverAlt: 'Architectural preview photo representing Jigjiga Aluminum Co. corporate website',
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'SEO'],
    highlights: [
      'Crisp corporate brand presentation tailored for architectural and commercial clients',
      'Clear product catalog structure and accessible inquiry navigation',
      'Semantic HTML and structured metadata supporting search discoverability',
    ],
    repositoryUrl: 'https://github.com/Somali-programmer',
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
    coverImage: h4hSolutionsCover,
    coverAlt: 'Community-focused visual representing H4H Hope for the Horn initiative',
    technologies: ['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase'],
    highlights: [
      'Human-centered information architecture shaped by public health awareness',
      'Accessible typography and high-contrast visual hierarchy across themes',
      'Modular content design ready for structured database-backed publishing',
    ],
    repositoryUrl: 'https://github.com/Somali-programmer',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'independent-engineering',
    title: 'Independent Full-Stack Web Development',
    organization: 'Project-Based Practice',
    typeLabel: 'Independent Work',
    summary:
      'Designing, building, and iterating on responsive web platforms, corporate websites, and content-driven applications using modern TypeScript and React workflows.',
    focusAreas: ['Full-Stack Architecture', 'Dual-Theme Design Systems', 'Responsive UI'],
  },
  {
    id: 'cs-training',
    title: 'Computer Science Studies & Applied Engineering',
    organization: 'Haramaya University',
    typeLabel: 'Academic Foundation',
    summary:
      'Developing strong grounding in software engineering principles, relational databases, data structures, and collaborative version-controlled development.',
    focusAreas: ['Data Structures & Algorithms', 'Relational Databases', 'Software Engineering'],
  },
  {
    id: 'it-support-training',
    title: 'IT Support & Networking Foundations',
    organization: 'Hurbad Institute of Technology',
    typeLabel: 'Technical Diploma',
    summary:
      'Hands-on exposure to server racks, networking infrastructure, Linux environments, and troubleshooting workflows that bridge software and systems.',
    focusAreas: ['Networking & Infrastructure', 'Linux Systems', 'Technical Troubleshooting'],
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'dual-theme-design-systems',
    slug: 'dual-theme-css-variables-design-system',
    title: 'Building One Layout with Two Distinct Themes Using CSS Variables',
    excerpt:
      'How to switch between a bold dark orange aesthetic and a crisp electric-blue light mode without duplicating components or causing layout shift.',
    category: 'Design Systems',
    readTime: 'Planned article',
    status: 'Coming Soon',
    keyPoints: [
      'Defining canonical design tokens in JSON and mapping them cleanly to :root and data-theme selectors',
      'Preventing initial theme flash before first paint with an inline preference script',
      'Keeping contrast, focus rings, and image scrims balanced across both light and dark surfaces',
    ],
  },
  {
    id: 'cs-and-public-health',
    slug: 'intersection-of-computer-science-and-public-health',
    title: 'Why Studying Both Computer Science and Public Health Changes How I Build',
    excerpt:
      'Reflections on bringing clarity, empathy, and evidence-based thinking from public health into software engineering and digital product design.',
    category: 'Engineering Perspective',
    readTime: 'Planned article',
    status: 'Coming Soon',
    keyPoints: [
      'Designing interfaces that stay readable and approachable for diverse audiences',
      'Thinking about accessibility, bandwidth constraints, and real-world community needs',
      'Publishing verified facts and avoiding misleading metrics in digital tools',
    ],
  },
  {
    id: 'it-support-to-fullstack',
    slug: 'from-networking-racks-to-fullstack-development',
    title: 'From Networking Racks to Full-Stack Web Applications',
    excerpt:
      'How hands-on IT support and Linux fundamentals help full-stack developers reason better about deployment, debugging, and reliability.',
    category: 'Systems & Infrastructure',
    readTime: 'Planned article',
    status: 'Coming Soon',
    keyPoints: [
      'Understanding DNS, TLS, and server environments beyond local development',
      'Structuring repeatable workflows with Git, GitHub, and Docker containers',
      'Diagnosing performance bottlenecks with a systems-level mindset',
    ],
  },
];
