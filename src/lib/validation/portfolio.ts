import { z } from 'zod';

/**
 * Rejects dangerous protocols such as javascript:, data:, or vbscript:.
 */
export const safeHttpsUrlSchema = z
  .string()
  .trim()
  .url('Please enter a valid URL.')
  .refine((value) => {
    try {
      const parsed = new URL(value);
      return parsed.protocol === 'https:';
    } catch {
      return false;
    }
  }, 'Only HTTPS URLs are allowed.');

export const safeLinkUrlSchema = z
  .string()
  .trim()
  .min(1)
  .max(2048)
  .refine((value) => {
    if (value.startsWith('/')) return !value.startsWith('//');
    try {
      const parsed = new URL(value);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch {
      return false;
    }
  }, 'Only relative, HTTP, or HTTPS links are allowed.');

/**
 * Matches public.blog_comments + private.blog_commenter_private constraints.
 */
export const commentSubmissionSchema = z.object({
  postId: z.string().uuid('Invalid article identifier.'),
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).')
    .max(100, 'Name must be 100 characters or fewer.'),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('Please enter a valid email address.')
    .min(3)
    .max(254, 'Email must be 254 characters or fewer.'),
  message: z
    .string()
    .trim()
    .min(4, 'Please write a comment between 4 and 2,000 characters.')
    .max(2000, 'Please write a comment between 4 and 2,000 characters.'),
});

/**
 * Matches public.contact_submissions constraints.
 */
export const contactSubmissionSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your name (at least 2 characters).')
    .max(120, 'Name must be 120 characters or fewer.'),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('Please enter a valid email address.')
    .min(3)
    .max(254, 'Email must be 254 characters or fewer.'),
  subject: z
    .string()
    .trim()
    .max(160, 'Subject must be 160 characters or fewer.')
    .transform((value) => value || 'Portfolio Inquiry'),
  message: z
    .string()
    .trim()
    .min(10, 'Please write a short message (at least 10 characters).')
    .max(5000, 'Message must be 5,000 characters or fewer.'),
});

/**
 * Matches public.credentials_context_fields_check rule.
 */
export const credentialContextSchema = z
  .object({
    issuerContext: z.enum(['academic', 'company', 'other']),
    department: z.string().trim().min(1).max(160).nullable().optional(),
    role: z.string().trim().min(1).max(160).nullable().optional(),
  })
  .superRefine((data, ctx) => {
    if (data.issuerContext === 'academic') {
      if (!data.department) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['department'],
          message: 'Academic credentials require a department.',
        });
      }
      if (data.role) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['role'],
          message: 'Academic credentials must not set a company role.',
        });
      }
    }
    if (data.issuerContext === 'company') {
      if (!data.role) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['role'],
          message: 'Company credentials require a role.',
        });
      }
      if (data.department) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['department'],
          message: 'Company credentials must not set an academic department.',
        });
      }
    }
  });

/**
 * Discriminated union validating public.blog_content_blocks payloads safely.
 */
export const blogContentBlockPayloadSchema = z.discriminatedUnion('block_type', [
  z.object({
    block_type: z.literal('paragraph'),
    payload: z.object({ text: z.string().trim().min(1).max(10000) }),
  }),
  z.object({
    block_type: z.literal('heading'),
    payload: z.object({ text: z.string().trim().min(1).max(300) }),
  }),
  z.object({
    block_type: z.literal('quote'),
    payload: z.object({
      text: z.string().trim().min(1).max(2000),
      attribution: z.string().trim().min(1).max(200).optional(),
    }),
  }),
  z.object({
    block_type: z.literal('image'),
    payload: z.object({
      storageKey: z.string().trim().min(1).max(500),
      alt: z.string().trim().min(1).max(300),
      caption: z.string().trim().max(300).optional(),
    }),
  }),
  z.object({
    block_type: z.literal('link'),
    payload: z.object({
      label: z.string().trim().min(1).max(200),
      url: safeLinkUrlSchema,
    }),
  }),
  z.object({
    block_type: z.literal('list'),
    payload: z.object({
      ordered: z.boolean().optional(),
      items: z.array(z.string().trim().min(1).max(1000)).min(1).max(50),
    }),
  }),
  z.object({
    block_type: z.literal('code'),
    payload: z.object({
      code: z.string().min(1).max(20000),
      language: z.string().trim().max(50).optional(),
    }),
  }),
]);

export type CommentSubmissionInput = z.infer<typeof commentSubmissionSchema>;
export type ContactSubmissionInput = z.infer<typeof contactSubmissionSchema>;
export type ValidatedBlogContentBlock = z.infer<typeof blogContentBlockPayloadSchema>;
