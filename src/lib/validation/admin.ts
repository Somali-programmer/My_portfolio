import { z } from 'zod';
import {
  blogContentBlockPayloadSchema,
  safeHttpsUrlSchema,
} from './portfolio';

const slugSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(2, 'Slug must be at least 2 characters.')
  .max(120, 'Slug must be 120 characters or fewer.')
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Use lowercase letters, numbers, and hyphens only.');

const optionalNullableString = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .nullable()
    .transform((value) => (value && value.length > 0 ? value : null));

const optionalNullableHttpsUrl = z
  .union([safeHttpsUrlSchema, z.literal(''), z.null(), z.undefined()])
  .transform((value) => (typeof value === 'string' && value.length > 0 ? value : null));

const optionalDateString = z
  .union([
    z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD date format.'),
    z.literal(''),
    z.null(),
    z.undefined(),
  ])
  .transform((value) => (typeof value === 'string' && value.length > 0 ? value : null));

const stringArraySchema = z
  .array(z.string().trim().min(1).max(300))
  .max(30)
  .default([]);

export const adminLoginSchema = z.object({
  email: z.string().trim().toLowerCase().email('Enter a valid email address.'),
  password: z.string().min(6, 'Enter your password.'),
});

export const adminProjectSchema = z.object({
  id: z.string().uuid().optional(),
  slug: slugSchema,
  title: z.string().trim().min(2, 'Title is required.').max(140),
  subtitle: optionalNullableString(160),
  summary: z.string().trim().min(10, 'Summary must be at least 10 characters.').max(600),
  description: z.string().trim().min(10, 'Description must be at least 10 characters.').max(4000),
  role: z.string().trim().min(2, 'Role is required.').max(120),
  category: z.string().trim().min(2, 'Category is required.').max(80),
  status: z.enum(['concept', 'in_progress', 'completed']),
  cover_storage_key: optionalNullableString(500),
  cover_alt: optionalNullableString(300),
  cover_width: z.number().int().positive().max(10000).nullable().optional(),
  cover_height: z.number().int().positive().max(10000).nullable().optional(),
  technologies: stringArraySchema,
  highlights: stringArraySchema,
  repository_url: optionalNullableHttpsUrl,
  live_url: optionalNullableHttpsUrl,
  featured: z.boolean().default(false),
  published: z.boolean().default(false),
  sort_order: z.number().int().min(0).max(9999).default(0),
});

export const adminCredentialSchema = z
  .object({
    id: z.string().uuid().optional(),
    slug: slugSchema,
    credential_type: z.enum([
      'Experience Letter',
      'Recommendation Letter',
      'Certificate of Appreciation',
    ]),
    issuer_context: z.enum(['academic', 'company', 'other']),
    title: z.string().trim().min(2, 'Title is required.').max(160),
    issuer: z.string().trim().min(2, 'Issuer is required.').max(160),
    signatory: optionalNullableString(160),
    reference_code: optionalNullableString(120),
    department: optionalNullableString(160),
    role: optionalNullableString(160),
    issued_at: z.string().trim().regex(/^\d{4}-\d{2}-\d{2}$/, 'Use YYYY-MM-DD date format.'),
    period_label: optionalNullableString(120),
    period_start: optionalDateString,
    period_end: optionalDateString,
    summary: z.string().trim().min(10, 'Summary must be at least 10 characters.').max(800),
    highlights: stringArraySchema,
    preview_storage_key: optionalNullableString(500),
    preview_alt: optionalNullableString(300),
    preview_width: z.number().int().positive().max(10000).nullable().optional(),
    preview_height: z.number().int().positive().max(10000).nullable().optional(),
    document_storage_key: optionalNullableString(500),
    orientation: z.enum(['portrait', 'landscape']),
    published: z.boolean().default(false),
    sort_order: z.number().int().min(0).max(9999).default(0),
  })
  .superRefine((data, ctx) => {
    if (data.issuer_context === 'academic' && !data.department) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['department'],
        message: 'Academic credentials require a department.',
      });
    }
    if (data.issuer_context === 'company' && !data.role) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['role'],
        message: 'Company credentials require a role.',
      });
    }
    if (data.period_start && data.period_end && data.period_end < data.period_start) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['period_end'],
        message: 'End date cannot be earlier than start date.',
      });
    }
  });

export const adminBlogSchema = z.object({
  id: z.string().uuid().optional(),
  category_id: z.string().uuid('Select a category.'),
  slug: slugSchema,
  title: z.string().trim().min(3, 'Title is required.').max(200),
  excerpt: z.string().trim().min(10, 'Excerpt must be at least 10 characters.').max(600),
  status: z.enum(['draft', 'published', 'archived']),
  published_at: z
    .union([z.string().trim(), z.null(), z.undefined()])
    .transform((value) => {
      if (!value) return null;
      const date = new Date(value);
      return Number.isNaN(date.getTime()) ? null : date.toISOString();
    }),
  read_time_minutes: z.number().int().positive().max(180).default(5),
  overview: optionalNullableString(2000),
  key_points: stringArraySchema,
  takeaways: stringArraySchema,
  cover_storage_key: optionalNullableString(500),
  cover_alt: optionalNullableString(300),
  seo_title: optionalNullableString(160),
  seo_description: optionalNullableString(320),
  featured: z.boolean().default(false),
  sort_order: z.number().int().min(0).max(9999).default(0),
  blocks: z.array(blogContentBlockPayloadSchema).max(200).default([]),
});

export const adminMessageStatusSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(['new', 'read', 'replied', 'archived']),
});

export const adminIdSchema = z.string().uuid();
