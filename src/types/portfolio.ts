import type { StaticImageData } from 'next/image';

export type ThemeMode = 'dark' | 'light';

export type SkillCategory = 'all' | 'frontend' | 'backend' | 'database' | 'tools';

export interface EducationItem {
  id: string;
  qualification: string;
  institution: string;
  shortLabel: string;
  icon: 'graduation' | 'heart' | 'monitor';
  focus: string;
}

export interface HighlightItem {
  id: string;
  title: string;
  subtitle: string;
  icon: 'graduation' | 'heart' | 'code' | 'layers' | 'github' | 'book';
}

export interface SkillItem {
  id: string;
  name: string;
  role: string;
  category: Exclude<SkillCategory, 'all'>;
  glyph: string;
  accentHex: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  summary: string;
  description: string;
  role: string;
  statusLabel: string;
  category: string;
  coverImage: StaticImageData | string;
  coverAlt: string;
  technologies: string[];
  highlights: string[];
  repositoryUrl?: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  id: string;
  title: string;
  organization: string;
  typeLabel: string;
  summary: string;
  focusAreas: string[];
}

export interface BlogOutlineSection {
  heading: string;
  body: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  publishedAt: string;
  readTime: string;
  status: 'Coming Soon' | 'Draft Outline';
  coverImage: StaticImageData | string;
  coverAlt: string;
  keyPoints: string[];
  featured?: boolean;
  overview?: string;
  sections?: BlogOutlineSection[];
  takeaways?: string[];
}

export interface BlogComment {
  id: string;
  slug: string;
  name: string;
  message: string;
  createdAt: string;
}

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  createdAt: string;
}
