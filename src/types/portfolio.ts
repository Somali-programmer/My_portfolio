export type ThemeMode = 'dark' | 'light';

export type SkillCategory = 'all' | 'frontend' | 'backend' | 'database' | 'tools';

export type BlogCategory = string;

export type BlogPublishStatus = 'Draft Outline' | 'Coming Soon' | 'Published';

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
  coverImage: string;
  coverAlt: string;
  technologies: string[];
  highlights: string[];
  repositoryUrl?: string;
  liveUrl?: string;
  featured?: boolean;
  published?: boolean;
  sortOrder?: number;
  createdAt?: string;
  updatedAt?: string;
}

export type CredentialCategory =
  | 'Experience Letter'
  | 'Recommendation Letter'
  | 'Certificate of Appreciation';

export type DocumentOrientation = 'portrait' | 'landscape';

export type CredentialIssuerContext = 'academic' | 'company' | 'other';

export interface CredentialItem {
  id: string;
  issuerContext: CredentialIssuerContext;
  slug: string;
  type: CredentialCategory;
  orientation: DocumentOrientation;
  title: string;
  issuer: string;
  department?: string;
  role?: string;
  signatory?: string;
  referenceCode?: string;
  issuedAt: string;
  period?: string;
  summary: string;
  highlights: string[];
  previewImageUrl: string;
  previewWidth: number;
  previewHeight: number;
  previewAlt: string;
  documentUrl: string;
  published?: boolean;
  sortOrder?: number;
  createdAt?: string;
  updatedAt?: string;
}

export type BlogContentStyle = 'technical' | 'lifestyle';

export type BlogContentBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; text: string }
  | { type: 'quote'; text: string; attribution?: string };

export interface BlogOutlineSection {
  heading: string;
  body: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: BlogCategory;
  publishedAt: string;
  readTime: string;
  status: BlogPublishStatus;
  contentStyle?: BlogContentStyle;
  contentBlocks?: BlogContentBlock[];
  coverImage: string;
  coverAlt: string;
  keyPoints: string[];
  featured?: boolean;
  sortOrder?: number;
  overview?: string;
  sections?: BlogOutlineSection[];
  takeaways?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface BlogComment {
  id: string;
  articleId: string;
  name: string;
  email?: string;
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
