-- Idempotent seed script for Mawliid Mahamed Abdi Portfolio
-- Mirrors the verified content in src/data/portfolio.ts.
-- Safe to run multiple times in Supabase SQL Editor or via `supabase db reset`.
-- Note: Cover images and credential files currently reference local public paths
-- so they render immediately before files are uploaded to the `portfolio-public` bucket.
-- Replace those keys with bucket object keys (e.g. `projects/<uuid>/cover.jpg`) once uploaded.

BEGIN;

-- =============================================================================
-- 1. Blog categories (upsert-safe)
-- =============================================================================
INSERT INTO public.blog_categories (name, slug, content_style, description, sort_order)
VALUES
    ('UI & Design', 'ui-design', 'technical', 'User interface and product design.', 1),
    ('Lifestyle', 'lifestyle', 'lifestyle', 'Personal and lifestyle writing.', 2),
    ('Tech Industry', 'tech-industry', 'technical', 'Technology industry developments and analysis.', 3),
    ('Engineering', 'engineering', 'technical', 'Software engineering and technical practice.', 4)
ON CONFLICT (slug)
DO UPDATE SET
    name = EXCLUDED.name,
    content_style = EXCLUDED.content_style,
    description = EXCLUDED.description,
    sort_order = EXCLUDED.sort_order,
    updated_at = NOW();

-- =============================================================================
-- 2. Projects (3 featured portfolio projects)
-- =============================================================================
INSERT INTO public.projects (
    slug,
    title,
    subtitle,
    summary,
    description,
    role,
    category,
    status,
    cover_storage_key,
    cover_alt,
    cover_width,
    cover_height,
    technologies,
    highlights,
    repository_url,
    live_url,
    featured,
    published,
    sort_order,
    published_at
)
VALUES
    (
        'shaam-show',
        'Shaam Show',
        'Media & Entertainment Platform',
        'Digital media and entertainment showcase focused on accessible video discovery, show programming, and responsive viewing across desktop and mobile.',
        'Designed as a clean, fast-loading media hub tailored for Somali entertainment and cultural storytelling. Prioritizes clear content hierarchy, mobile usability, and structured show categorization so audiences can browse episodes smoothly on varying connection speeds.',
        'Full-Stack Software Engineer',
        'Web Platform',
        'completed',
        '/images/covers/shaam-show.jpg',
        'Editorial preview visual for the Shaam Show media and entertainment platform',
        1376,
        768,
        ARRAY['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
        ARRAY[
            'Mobile-first media discovery layout engineered for readability and fast scanning',
            'Structured show and episode organization with clear visual hierarchy',
            'Responsive component system designed for low-latency browsing across devices'
        ],
        NULL,
        NULL,
        TRUE,
        TRUE,
        1,
        LEAST('2026-11-15T09:00:00Z'::timestamptz, NOW())
    ),
    (
        'jigjiga-aluminum-co',
        'Jigjiga Aluminum Co.',
        'Corporate Website',
        'Modern corporate web presence highlighting aluminum fabrication products, architectural capabilities, and direct business inquiry pathways.',
        'Built to present industrial craftsmanship and architectural aluminum solutions with clarity and trust. Organizes product lines, company capabilities, and project inquiry paths into a clean, responsive corporate experience aligned with business goals.',
        'Web Developer & Designer',
        'Corporate Site',
        'completed',
        '/images/covers/jigjiga-aluminum.jpg',
        'Architectural preview photo representing Jigjiga Aluminum Co. corporate website',
        1376,
        768,
        ARRAY['React', 'TypeScript', 'Tailwind CSS', 'SEO'],
        ARRAY[
            'Crisp corporate brand presentation tailored for architectural and commercial clients',
            'Clear product catalog structure and accessible inquiry navigation',
            'Semantic HTML and structured metadata supporting search discoverability'
        ],
        NULL,
        NULL,
        TRUE,
        TRUE,
        2,
        LEAST('2026-11-12T09:00:00Z'::timestamptz, NOW())
    ),
    (
        'h4h-hope-for-the-horn',
        'H4H Solutions',
        'Hope for the Horn',
        'Community-centered digital platform concept connecting humanitarian initiatives, awareness resources, and regional outreach in the Horn of Africa.',
        'Rooted in the intersection of Computer Science and Public Health, H4H (Hope for the Horn) emphasizes clarity, accessibility, and trustworthy storytelling for community programs and stakeholders across desktop and mobile devices.',
        'Full-Stack Developer',
        'Community Platform',
        'concept',
        '/images/covers/h4h-solutions.jpg',
        'Community-focused visual representing H4H Hope for the Horn initiative',
        1376,
        768,
        ARRAY['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase'],
        ARRAY[
            'Human-centered information architecture shaped by public health awareness',
            'Accessible typography and high-contrast visual hierarchy across themes',
            'Modular content design ready for structured database-backed publishing'
        ],
        NULL,
        NULL,
        TRUE,
        TRUE,
        3,
        LEAST('2026-11-01T09:00:00Z'::timestamptz, NOW())
    )
ON CONFLICT (slug)
DO UPDATE SET
    title = EXCLUDED.title,
    subtitle = EXCLUDED.subtitle,
    summary = EXCLUDED.summary,
    description = EXCLUDED.description,
    role = EXCLUDED.role,
    category = EXCLUDED.category,
    status = EXCLUDED.status,
    cover_storage_key = EXCLUDED.cover_storage_key,
    cover_alt = EXCLUDED.cover_alt,
    cover_width = EXCLUDED.cover_width,
    cover_height = EXCLUDED.cover_height,
    technologies = EXCLUDED.technologies,
    highlights = EXCLUDED.highlights,
    repository_url = EXCLUDED.repository_url,
    live_url = EXCLUDED.live_url,
    featured = EXCLUDED.featured,
    published = EXCLUDED.published,
    sort_order = EXCLUDED.sort_order,
    published_at = EXCLUDED.published_at,
    updated_at = NOW();

-- =============================================================================
-- 3. Credentials (Experience Letter, Recommendation Letter, Appreciation)
-- =============================================================================
INSERT INTO public.credentials (
    slug,
    credential_type,
    issuer_context,
    title,
    issuer,
    signatory,
    reference_code,
    department,
    role,
    issued_at,
    period_label,
    period_start,
    period_end,
    summary,
    highlights,
    preview_storage_key,
    preview_alt,
    preview_width,
    preview_height,
    document_storage_key,
    orientation,
    published,
    sort_order
)
VALUES
    (
        'jigjiga-aluminum-project-experience',
        'Experience Letter',
        'company',
        'Certificate of Project Experience',
        'Jigjiga Aluminum Co.',
        'Jigjiga Aluminum Co. Management',
        NULL,
        NULL,
        'Independent Full-Stack Web Developer & UI/UX Designer',
        '2026-11-12'::date,
        'Jun 01, 2026 – Nov 12, 2026',
        '2026-06-01'::date,
        '2026-11-12'::date,
        'Official certification confirming end-to-end delivery of Jigjiga Aluminum Co.’s corporate website, database architecture, and administrative CMS.',
        ARRAY[
            'Led website planning, system architecture, and responsive UI/UX design',
            'Built front-end, back-end, database management, and admin portal modules',
            'Handled performance optimization, testing, and production deployment'
        ],
        '/images/credentials/jigjiga-aluminum-project-experience.png',
        'A4 portrait Certificate of Project Experience issued by Jigjiga Aluminum Co. to Mawliid Mahamed Abdi',
        1818,
        2570,
        '/assets/aistudio/Certificate_of_Project_Experience_Mawliid__1__33af2572.pdf',
        'portrait',
        TRUE,
        1
    ),
    (
        'haramaya-university-cs-recommendation',
        'Recommendation Letter',
        'academic',
        'Academic & Professional Recommendation',
        'Haramaya University',
        'Alemu Gudeta · Head, Dept. of Computer Science',
        'Ref. No. CS/0570/2026',
        'Department of Computer Science',
        NULL,
        '2026-04-06'::date,
        NULL,
        NULL,
        NULL,
        'Officially signed and stamped departmental recommendation endorsing Mawliid’s analytical rigor, coursework completion, and professional readiness.',
        ARRAY[
            'Completed all required BSc Computer Science coursework with strong performance',
            'Recognized for analytical thinking, problem solving, and self-improvement',
            'Recommended with full confidence for software engineering opportunities'
        ],
        '/images/credentials/haramaya-recommendation-letter.png',
        'A4 portrait Recommendation Letter from Haramaya University Department of Computer Science for Mawliid Mahamed Abdi',
        1870,
        2420,
        '/assets/aistudio/mawliit_mahamed__1__0841a783.pdf',
        'portrait',
        TRUE,
        2
    ),
    (
        'jigjiga-aluminum-certificate-of-appreciation',
        'Certificate of Appreciation',
        'company',
        'Certificate of Appreciation',
        'Jigjiga Aluminum Co.',
        'Management · Jigjiga Aluminum Co.',
        'JAC-TECH-2026-0881',
        NULL,
        'Full-Stack Software Engineer & Digital Ecosystem Developer',
        '2026-10-25'::date,
        NULL,
        NULL,
        NULL,
        'Landscape award recognizing distinguished technical leadership, full-stack architecture, and end-to-end engineering excellence.',
        ARRAY[
            'Recognized for full-stack architecture and digital ecosystem delivery',
            'Highlights technical leadership establishing an industrial web benchmark',
            'Includes QR-verified official management record and signature'
        ],
        '/images/credentials/jigjiga-aluminum-appreciation.png',
        'A4 landscape Certificate of Appreciation awarded by Jigjiga Aluminum Co. to Mawliid Mahamed Abdi',
        2572,
        1819,
        '/assets/aistudio/JAC-Certificate-Mawliid_Mahamed_Abdi-JAC-TECH-2026-0881__1__51dc6b22.pdf',
        'landscape',
        TRUE,
        3
    )
ON CONFLICT (slug)
DO UPDATE SET
    credential_type = EXCLUDED.credential_type,
    issuer_context = EXCLUDED.issuer_context,
    title = EXCLUDED.title,
    issuer = EXCLUDED.issuer,
    signatory = EXCLUDED.signatory,
    reference_code = EXCLUDED.reference_code,
    department = EXCLUDED.department,
    role = EXCLUDED.role,
    issued_at = EXCLUDED.issued_at,
    period_label = EXCLUDED.period_label,
    period_start = EXCLUDED.period_start,
    period_end = EXCLUDED.period_end,
    summary = EXCLUDED.summary,
    highlights = EXCLUDED.highlights,
    preview_storage_key = EXCLUDED.preview_storage_key,
    preview_alt = EXCLUDED.preview_alt,
    preview_width = EXCLUDED.preview_width,
    preview_height = EXCLUDED.preview_height,
    document_storage_key = EXCLUDED.document_storage_key,
    orientation = EXCLUDED.orientation,
    published = EXCLUDED.published,
    sort_order = EXCLUDED.sort_order,
    updated_at = NOW();

-- =============================================================================
-- 4. Blog posts (3 technical + 1 lifestyle)
-- Uses LEAST(..., NOW()) so RLS `published_at <= NOW()` makes posts immediately
-- visible even if the database clock is earlier than the sample dates.
-- =============================================================================
INSERT INTO public.blog_posts (
    category_id,
    slug,
    title,
    excerpt,
    status,
    published_at,
    read_time_minutes,
    overview,
    key_points,
    takeaways,
    cover_storage_key,
    cover_alt,
    seo_title,
    seo_description,
    featured,
    sort_order
)
VALUES
    (
        (SELECT id FROM public.blog_categories WHERE slug = 'ui-design'),
        'dual-theme-css-variables-design-system',
        'Building One Layout with Two Distinct Themes Using CSS Variables',
        'How to switch between a bold dark orange aesthetic and a crisp electric-blue light mode without duplicating components or causing layout shift.',
        'published',
        LEAST('2026-12-24T09:00:00Z'::timestamptz, NOW()),
        6,
        'Most dark/light toggles simply invert grayscale surfaces. This planned article walks through the architecture behind giving a single React and Tailwind layout two distinct visual personalities—pure black with warm orange accents, and crisp slate-white with electric blue—while keeping maintenance effortless.',
        ARRAY[
            'Defining canonical design tokens in JSON and mapping them cleanly to :root and data-theme selectors',
            'Preventing initial theme flash before first paint with an inline preference script',
            'Keeping contrast, focus rings, and image scrims balanced across both light and dark surfaces'
        ],
        ARRAY[
            'Keep one layout structure and let semantic CSS custom properties drive the entire theme switch.',
            'Sync both data-theme attributes and Tailwind dark class strategies when using Tailwind CSS v4.',
            'Audit contrast, focus rings, and image edge blending independently in each theme.'
        ],
        '/images/covers/blog-dual-theme.jpg',
        'Dual-monitor minimalist studio desk showing warm amber and electric blue UI layout systems',
        'Building One Layout with Two Distinct Themes Using CSS Variables',
        'How to switch between a bold dark orange aesthetic and a crisp electric-blue light mode without duplicating components or causing layout shift.',
        TRUE,
        1
    ),
    (
        (SELECT id FROM public.blog_categories WHERE slug = 'lifestyle'),
        'intersection-of-computer-science-and-public-health',
        'Why Studying Both Computer Science and Public Health Changes How I Build',
        'Reflections on bringing clarity, empathy, and evidence-based thinking from public health into software engineering and digital product design.',
        'published',
        LEAST('2026-12-18T09:00:00Z'::timestamptz, NOW()),
        5,
        NULL,
        ARRAY[]::text[],
        ARRAY[]::text[],
        '/images/covers/blog-cs-public-health.jpg',
        'Minimal desk still life with a laptop displaying network diagrams, a sketch notebook, and a light prism',
        'Why Studying Both Computer Science and Public Health Changes How I Build',
        'Reflections on bringing clarity, empathy, and evidence-based thinking from public health into software engineering and digital product design.',
        FALSE,
        2
    ),
    (
        (SELECT id FROM public.blog_categories WHERE slug = 'tech-industry'),
        'from-networking-racks-to-fullstack-development',
        'From Networking Racks to Full-Stack Web Applications',
        'How hands-on IT support and Linux fundamentals help full-stack developers reason better about deployment, debugging, and reliability.',
        'published',
        LEAST('2026-12-10T09:00:00Z'::timestamptz, NOW()),
        7,
        'Hands-on training as an IT Support Technician at Hurbad Institute of Technology gave me a practical appreciation for the hardware, cables, and Linux servers underneath modern web apps. This outline explores how that systems mindset elevates everyday full-stack work.',
        ARRAY[
            'Understanding DNS, TLS, and server environments beyond local development',
            'Structuring repeatable workflows with Git, GitHub, and Docker containers',
            'Diagnosing performance bottlenecks with a systems-level mindset'
        ],
        ARRAY[
            'Networking and Linux literacy make full-stack engineers far more independent at deployment time.',
            'Methodical layer-by-layer debugging saves hours on tricky production issues.',
            'Version control and reproducible builds protect reliability as projects grow.'
        ],
        '/images/covers/blog-networking.jpg',
        'Neatly routed fiber optic server rack cables illuminated by warm amber indicator lights',
        'From Networking Racks to Full-Stack Web Applications',
        'How hands-on IT support and Linux fundamentals help full-stack developers reason better about deployment, debugging, and reliability.',
        FALSE,
        3
    ),
    (
        (SELECT id FROM public.blog_categories WHERE slug = 'engineering'),
        'mobile-first-performance-and-media-in-nextjs',
        'Mobile-First Performance and Image Optimization in Next.js',
        'Practical patterns for responsive layouts, right-sized image delivery, and crisp typography that load fast across mobile networks.',
        'published',
        LEAST('2026-12-02T09:00:00Z'::timestamptz, NOW()),
        6,
        'Most visitors experience modern web portfolios and content sites on phones first. This outline captures the practical Next.js patterns used to balance rich editorial photography, responsive card grids, and fast initial rendering on mobile devices.',
        ARRAY[
            'Matching image aspect ratios and responsive sizes attributes to avoid layout shift',
            'Prioritizing above-the-fold media while lazy-loading lower gallery sections',
            'Keeping component trees lean with Server Components and targeted client islands'
        ],
        ARRAY[
            'Always provide accurate sizes hints on fill images inside responsive CSS grids.',
            'Use Server Components by default and add client boundaries only where interactivity lives.',
            'Validate mobile card density and readable contrast before fine-tuning desktop flourishes.'
        ],
        '/images/covers/blog-nextjs-performance.jpg',
        'Black smartphone and aluminum laptop resting on a dark slate desk with warm orange rim lighting',
        'Mobile-First Performance and Image Optimization in Next.js',
        'Practical patterns for responsive layouts, right-sized image delivery, and crisp typography that load fast across mobile networks.',
        FALSE,
        4
    )
ON CONFLICT (slug)
DO UPDATE SET
    category_id = EXCLUDED.category_id,
    title = EXCLUDED.title,
    excerpt = EXCLUDED.excerpt,
    status = EXCLUDED.status,
    published_at = EXCLUDED.published_at,
    read_time_minutes = EXCLUDED.read_time_minutes,
    overview = EXCLUDED.overview,
    key_points = EXCLUDED.key_points,
    takeaways = EXCLUDED.takeaways,
    cover_storage_key = EXCLUDED.cover_storage_key,
    cover_alt = EXCLUDED.cover_alt,
    seo_title = EXCLUDED.seo_title,
    seo_description = EXCLUDED.seo_description,
    featured = EXCLUDED.featured,
    sort_order = EXCLUDED.sort_order,
    updated_at = NOW();

-- =============================================================================
-- 5. Ordered blog content blocks (rebuilt cleanly per seeded post slug)
-- =============================================================================
DELETE FROM public.blog_content_blocks
WHERE post_id IN (
    SELECT id FROM public.blog_posts
    WHERE slug IN (
        'dual-theme-css-variables-design-system',
        'intersection-of-computer-science-and-public-health',
        'from-networking-racks-to-fullstack-development',
        'mobile-first-performance-and-media-in-nextjs'
    )
);

-- Technical post 1: dual-theme-css-variables-design-system
INSERT INTO public.blog_content_blocks (post_id, position, block_type, payload)
SELECT p.id, b.position, b.block_type, b.payload
FROM public.blog_posts p
CROSS JOIN (
    VALUES
        (0, 'heading', jsonb_build_object('text', 'Canonical tokens before component styling')),
        (1, 'paragraph', jsonb_build_object('text', 'Separating semantic roles (--color-bg, --color-surface, --color-primary, --color-border) from raw hex values lets every section adopt either palette automatically without scattered dark: overrides.')),
        (2, 'heading', jsonb_build_object('text', 'Eliminating first-paint flicker')),
        (3, 'paragraph', jsonb_build_object('text', 'Reading the saved theme preference in a lightweight inline script before React hydrates ensures visitors never see a brief flash of the wrong background when refreshing the page.')),
        (4, 'heading', jsonb_build_object('text', 'Pairing photography and scrims per theme')),
        (5, 'paragraph', jsonb_build_object('text', 'Images and hero gradients need tailored edge fades so text stays legible against both deep black and bright off-white surfaces while preserving natural warmth and depth.'))
) AS b(position, block_type, payload)
WHERE p.slug = 'dual-theme-css-variables-design-system';

-- Lifestyle post 2: intersection-of-computer-science-and-public-health
INSERT INTO public.blog_content_blocks (post_id, position, block_type, payload)
SELECT p.id, b.position, b.block_type, b.payload
FROM public.blog_posts p
CROSS JOIN (
    VALUES
        (0, 'paragraph', jsonb_build_object('text', 'Studying Computer Science alongside Public Health has changed the way I look at technology. I used to think about software mainly through the lens of code, architecture, and functionality. Over time, I began to pay closer attention to the people who use the systems we build and the circumstances in which they use them.')),
        (1, 'paragraph', jsonb_build_object('text', 'Computer Science teaches me how to design and build reliable systems. Public Health encourages me to ask different questions: who benefits, who might be excluded, and whether the information presented can be trusted. These perspectives are not separate in practice. They influence the same product decisions.')),
        (2, 'heading', jsonb_build_object('text', 'Technology should make sense in the real world')),
        (3, 'paragraph', jsonb_build_object('text', 'A product can be technically impressive and still fail the people it was meant to serve. A slow connection, an unfamiliar interface, unclear language, or inaccessible controls can turn a useful application into a frustrating experience. Those details deserve attention from the beginning, not after development is complete.')),
        (4, 'quote', jsonb_build_object('text', 'Good software is not measured only by what it can do, but also by how well it serves the people who depend on it.')),
        (5, 'paragraph', jsonb_build_object('text', 'This combination has also influenced how I approach information. Public-facing digital products should communicate clearly, distinguish verified facts from assumptions, and avoid presenting attractive numbers that have no meaningful basis. Trust is part of the product, not a decoration added to its interface.')),
        (6, 'heading', jsonb_build_object('text', 'A broader way of thinking')),
        (7, 'paragraph', jsonb_build_object('text', 'I do not see these two fields as competing directions. They give me complementary ways to understand problems: one helps me engineer a solution, while the other reminds me to examine its human context. I want that balance to remain part of the way I learn, build, and make decisions as a software engineer.'))
) AS b(position, block_type, payload)
WHERE p.slug = 'intersection-of-computer-science-and-public-health';

-- Technical post 3: from-networking-racks-to-fullstack-development
INSERT INTO public.blog_content_blocks (post_id, position, block_type, payload)
SELECT p.id, b.position, b.block_type, b.payload
FROM public.blog_posts p
CROSS JOIN (
    VALUES
        (0, 'heading', jsonb_build_object('text', 'Seeing past localhost')),
        (1, 'paragraph', jsonb_build_object('text', 'When a web app breaks in production, knowing how DNS resolution, reverse proxies, TLS certificates, and ports interact turns guesswork into structured diagnosis.')),
        (2, 'heading', jsonb_build_object('text', 'Consistent environments with Linux and containers')),
        (3, 'paragraph', jsonb_build_object('text', 'Comfort with the Linux command line, environment variables, and Docker reduces the classic friction between local development machines and cloud hosts.')),
        (4, 'heading', jsonb_build_object('text', 'Troubleshooting as an engineering habit')),
        (5, 'paragraph', jsonb_build_object('text', 'IT support teaches calm, hypothesis-driven debugging: reproduce the issue, isolate the failing layer, verify logs, and confirm the fix holds across reloads.'))
) AS b(position, block_type, payload)
WHERE p.slug = 'from-networking-racks-to-fullstack-development';

-- Technical post 4: mobile-first-performance-and-media-in-nextjs
INSERT INTO public.blog_content_blocks (post_id, position, block_type, payload)
SELECT p.id, b.position, b.block_type, b.payload
FROM public.blog_posts p
CROSS JOIN (
    VALUES
        (0, 'heading', jsonb_build_object('text', 'Aspect-ratio discipline eliminates jumpiness')),
        (1, 'paragraph', jsonb_build_object('text', 'Wrapping responsive thumbnails inside fixed 16:9 containers ensures the card grid holds steady before images finish decoding on slower connections.')),
        (2, 'heading', jsonb_build_object('text', 'Shipping less JavaScript to mobile browsers')),
        (3, 'paragraph', jsonb_build_object('text', 'Keeping article pages, headers, and footers as Server Components while isolating search and filter state in small client islands keeps interactions snappy.')),
        (4, 'heading', jsonb_build_object('text', 'Typography and touch spacing for small screens')),
        (5, 'paragraph', jsonb_build_object('text', 'Scaling headings gracefully from mobile to desktop and preserving generous touch targets creates comfortable reading without horizontal overflow.'))
) AS b(position, block_type, payload)
WHERE p.slug = 'mobile-first-performance-and-media-in-nextjs';

COMMIT;
