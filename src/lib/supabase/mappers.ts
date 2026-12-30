import type {
  BlogArticle,
  BlogContentBlock,
  BlogOutlineSection,
  CredentialItem,
  ProjectItem,
} from '@/types/portfolio';
import { blogContentBlockPayloadSchema } from '@/lib/validation/portfolio';
import { resolvePublicAssetUrl } from './config';
import type { Database } from './database.types';

type ProjectRow = Database['public']['Tables']['projects']['Row'];
type CredentialRow = Database['public']['Tables']['credentials']['Row'];
type BlogPostRow = Database['public']['Tables']['blog_posts']['Row'];
type BlogCategoryRow = Database['public']['Tables']['blog_categories']['Row'];
type BlogContentBlockRow = Database['public']['Tables']['blog_content_blocks']['Row'];

export type BlogPostWithRelations = BlogPostRow & {
  blog_categories: Pick<BlogCategoryRow, 'name' | 'slug' | 'content_style'> | null;
  blog_content_blocks: Pick<
    BlogContentBlockRow,
    'position' | 'block_type' | 'payload'
  >[];
};

const DISPLAY_DATE_FORMATTER = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  day: '2-digit',
  year: 'numeric',
  timeZone: 'UTC',
});

export function formatDisplayDate(iso: string | null | undefined): string {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return DISPLAY_DATE_FORMATTER.format(date);
}

const PROJECT_STATUS_LABELS: Record<ProjectRow['status'], string> = {
  concept: 'Project Concept',
  in_progress: 'In Progress',
  completed: 'Completed Project',
};

export function mapProjectRow(row: ProjectRow): ProjectItem {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle ?? '',
    summary: row.summary,
    description: row.description,
    role: row.role,
    statusLabel: PROJECT_STATUS_LABELS[row.status],
    category: row.category,
    coverImage: resolvePublicAssetUrl(row.cover_storage_key),
    coverAlt: row.cover_alt ?? `${row.title} preview image`,
    technologies: row.technologies,
    highlights: row.highlights,
    repositoryUrl: row.repository_url ?? undefined,
    liveUrl: row.live_url ?? undefined,
    featured: row.featured,
    published: row.published,
    sortOrder: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function formatCredentialPeriod(row: CredentialRow): string | undefined {
  if (row.period_label?.trim()) return row.period_label.trim();
  if (row.period_start && row.period_end) {
    return `${formatDisplayDate(row.period_start)} – ${formatDisplayDate(row.period_end)}`;
  }
  if (row.period_start) {
    return `${formatDisplayDate(row.period_start)} – Present`;
  }
  return undefined;
}

export function mapCredentialRow(row: CredentialRow): CredentialItem {
  return {
    id: row.id,
    issuerContext: row.issuer_context,
    slug: row.slug,
    type: row.credential_type,
    orientation: row.orientation,
    title: row.title,
    issuer: row.issuer,
    department: row.department ?? undefined,
    role: row.role ?? undefined,
    signatory: row.signatory ?? undefined,
    referenceCode: row.reference_code ?? undefined,
    issuedAt: formatDisplayDate(row.issued_at),
    period: formatCredentialPeriod(row),
    summary: row.summary,
    highlights: row.highlights,
    previewImageUrl: resolvePublicAssetUrl(row.preview_storage_key),
    previewWidth: row.preview_width ?? (row.orientation === 'landscape' ? 2572 : 1818),
    previewHeight: row.preview_height ?? (row.orientation === 'landscape' ? 1819 : 2570),
    previewAlt: row.preview_alt ?? `${row.title} issued by ${row.issuer}`,
    documentUrl: resolvePublicAssetUrl(row.document_storage_key),
    published: row.published,
    sortOrder: row.sort_order,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function extractValidatedBlocks(
  rows: BlogPostWithRelations['blog_content_blocks'],
): BlogContentBlock[] {
  const sorted = [...rows].sort((a, b) => a.position - b.position);
  const blocks: BlogContentBlock[] = [];

  for (const row of sorted) {
    const parsed = blogContentBlockPayloadSchema.safeParse({
      block_type: row.block_type,
      payload: row.payload,
    });
    if (!parsed.success) continue;

    const item = parsed.data;
    if (item.block_type === 'paragraph') {
      blocks.push({ type: 'paragraph', text: item.payload.text });
    } else if (item.block_type === 'heading') {
      blocks.push({ type: 'heading', text: item.payload.text });
    } else if (item.block_type === 'quote') {
      blocks.push({
        type: 'quote',
        text: item.payload.text,
        attribution: item.payload.attribution,
      });
    }
  }

  return blocks;
}

function deriveSectionsFromBlocks(
  blocks: BlogContentBlock[],
): BlogOutlineSection[] {
  const sections: BlogOutlineSection[] = [];
  let currentHeading = '';
  let currentParagraphs: string[] = [];

  const flush = () => {
    if (currentHeading && currentParagraphs.length > 0) {
      sections.push({
        heading: currentHeading,
        body: currentParagraphs.join('\n\n'),
      });
    }
    currentHeading = '';
    currentParagraphs = [];
  };

  for (const block of blocks) {
    if (block.type === 'heading') {
      flush();
      currentHeading = block.text;
    } else if (block.type === 'paragraph') {
      if (currentHeading) {
        currentParagraphs.push(block.text);
      }
    } else if (block.type === 'quote' && currentHeading) {
      currentParagraphs.push(`“${block.text}”`);
    }
  }

  flush();
  return sections;
}

export function mapBlogRow(row: BlogPostWithRelations): BlogArticle {
  const category = row.blog_categories;
  const contentStyle = category?.content_style ?? 'technical';
  const contentBlocks = extractValidatedBlocks(row.blog_content_blocks ?? []);
  const sections =
    contentStyle === 'technical' ? deriveSectionsFromBlocks(contentBlocks) : [];

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    category: category?.name ?? 'General',
    publishedAt: formatDisplayDate(row.published_at),
    readTime: `${row.read_time_minutes ?? 5} min read`,
    status: row.status === 'published' ? 'Published' : 'Coming Soon',
    contentStyle,
    contentBlocks: contentBlocks.length > 0 ? contentBlocks : undefined,
    coverImage: resolvePublicAssetUrl(row.cover_storage_key),
    coverAlt: row.cover_alt ?? `${row.title} cover image`,
    keyPoints: row.key_points,
    featured: row.featured,
    sortOrder: row.sort_order,
    overview: row.overview ?? undefined,
    sections: sections.length > 0 ? sections : undefined,
    takeaways: row.takeaways.length > 0 ? row.takeaways : undefined,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}
