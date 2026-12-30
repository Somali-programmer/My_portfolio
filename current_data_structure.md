# Warbixinta Qaab-Dhismeedka Xogta & Qiimaynta UI/UX (`current_data_structure.md`)

**Mashruuca:** Portfolio-ka & Technical Blogs-ka — Mawliid Mahamed Abdi (`@Somali-programmer`)  
**Taariikhda Qiimaynta:** December 26, 2026  
**Stack-ga hadda:** Next.js App Router, React 19, TypeScript (strict), Tailwind CSS v4  
**Ujeeddada File-kan:** Inuu si dhammaystiran u soo bandhigo xaaladda hadda ee 3-da qaybood (**Projects**, **My Experience & Recommendations**, **Blogs**), khaladaadka/meelaha wax ka dhiman yihiin, isku-xidhka UI/UX + Code + Data, iyo talada ugu habboon ee Database Schema design-ka mustaqbalka.

---

## 1. Dulmar Guud (Executive Summary)

Frontend-ku hadda wuxuu leeyahay aasaas wanaagsan oo **DB-ready ah**:
- Dhammaan 3-da qaybood waxay leeyihiin **pure serializable TypeScript types** (`src/types/portfolio.ts`) oo aan wadan React nodes ama `StaticImageData`.
- Waxaa jira **async service layer** (`src/services/projects.service.ts`, `experience.service.ts`, `blogs.service.ts`, `portfolio.service.ts`) oo kala soocaya UI-ga iyo isha xogta (`src/data/portfolio.ts`).
- Dhammaan diiwaannadu waxay wataan fields-ka CMS-ka aasaasiga ah (`published`, `sortOrder`, `createdAt`, `updatedAt`).

Si kastaba ha ahaatee, ka hor intaan la dhisin **Database Schema**, **Backend API**, iyo **Admin Portal**, waxaa jira **dhowr cilladood iyo is-khilaafyo yaryar** oo ay tahay in la saxo — gaar ahaan:
1. Taariikhaha (`issuedAt`, `publishedAt`, `period`) oo hadda ku qoran qaab qoraal ah halkii ay ka ahaan lahaayeen ISO `DATE`/`TIMESTAMPTZ`.
2. **Blog `status` vs `published`** oo hadda is-khilaafsan (dhammaan maqaalladu waa `status: 'Coming Soon'` isla markaana `published: true`).
3. **Engagement (`views`, `likes`, `comments`)** oo ku xidhan `slug` halkii uu ka xidhmi lahaa `id` aan isbeddelin.
4. **Client components** (sida `BlogExplorer.tsx`) oo weli si toos ah u soo qaata `@/data/portfolio` (`BLOG_CATEGORIES`, `PROFILE`).
5. **Cabbirrada sawirrada** modal-ka Experience oo lagu qoray kuwo go'an (`1818x2570`) halkii laga akhrin lahaa cabbirka dhabta ah ee sawir kasta.
6. **Fields aan UI-ga lagu isticmaalin** (`liveUrl`, `statusLabel`, `featured`) iyo **fields maqan** (`contentMarkdown`, `storageKey`, `previewWidth/Height`, `moderationStatus`).

---

## 2. Qaybta 1: Projects (`ProjectItem`)

### 2.1 Faylasha la xidhiidha
- **Type:** `src/types/portfolio.ts` (lines 38–59)
- **Seed Data:** `src/data/portfolio.ts` (`PROJECTS`, 3 diiwaan)
- **Service:** `src/services/projects.service.ts` (`getPublishedProjects`, `getProjectBySlug`)
- **UI:** `src/components/sections/ProjectsSection.tsx` (Grid + Modal)

### 2.2 Qaab-dhismeedka hadda jira

| Field | Nooca | Waajib / Ikhtiyaari | Isticmaalka UI-ga hadda |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Waajib | React `key` |
| `slug` | `string` | Waajib | Looma isticmaalo route/URL (wali looma samayn `/projects/[slug]`) |
| `title` | `string` | Waajib | Card & Modal heading |
| `subtitle` | `string` | Waajib | Card & Modal subtitle |
| `summary` | `string` | Waajib | Desktop card body (mobile wuu qarsoon yahay) |
| `description` | `string` | Waajib | Modal body |
| `role` | `string` | Waajib | Modal meta (`category · role`) |
| `statusLabel` | `string` | Waajib | **Lama isticmaalo UI-ga!** |
| `category` | `string` | Waajib | Modal meta (waa free-text, ma laha enum/table) |
| `coverImage` | `string` | Waajib | Card & Modal image (`.src` string) |
| `coverAlt` | `string` | Waajib | Image `alt` text |
| `technologies` | `string[]` | Waajib | Joined string (`React · Next.js · ...`) |
| `highlights` | `string[]` | Waajib | Modal bullet list |
| `repositoryUrl` | `string` | Ikhtiyaari | Modal button ("Visit GitHub") |
| `liveUrl` | `string` | Ikhtiyaari | **Lama isticmaalo UI-ga!** |
| `featured` | `boolean` | Ikhtiyaari | **Lama isticmaalo UI-ga!** |
| `published` | `boolean` | Ikhtiyaari | Filter gudaha `projects.service.ts` |
| `sortOrder` | `number` | Ikhtiyaari | Sorting gudaha `projects.service.ts` |
| `createdAt` / `updatedAt` | `string` | Ikhtiyaari | Ma ku jiraan seed data-da hadda |

### 2.3 Xaaladda 3-da diiwaan ee hadda
| Project | `category` | `technologies` | `highlights` | `liveUrl` | `repositoryUrl` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Shaam Show | Web Platform | 4 | 3 | Ma jiro | GitHub profile URL guud |
| Jigjiga Aluminum Co. | Corporate Site | 4 | 3 | Ma jiro | GitHub profile URL guud |
| H4H Solutions | Community Platform | 4 | 3 | Ma jiro | GitHub profile URL guud |

### 2.4 Waxa u baahan in la saxo (Projects)
1. **`liveUrl` ku dar Modal-ka:** Marka mashruuc yeesho live demo link, button-ka **"Live Demo"** hadda ma jiro (`ProjectsSection.tsx`).
2. **`statusLabel` vs `status`:** Hadda waa string guud (`'Featured Portfolio Project'`), taas oo ku celcelisa `featured: boolean`. Waxaa ka nadiifsan in la isticmaalo `project_status` (`'Completed' | 'In Progress' | 'Case Study' | 'Concept'`) + `featured: boolean`.
3. **`category` standard ka dhig:** Hadda waa `string` furan — haddii hadhow filter la rabo, ka dhig ENUM ama table (`project_categories`) si aanay u dhicin qoraallo isku mid ah oo kala duwan (sida `"Web App"` vs `"Web Platform"`).
4. **`coverImage` Storage Metadata:** Ku dar `coverStorageKey`, `coverWidth`, `coverHeight` marka Object Storage la geeyo.
5. **Link-ga "View All":** `ProjectsSection.tsx` line 92 wuxuu u baxaa dibadda (`githubUrl`), iyadoo ay fiicnaan lahayd in mustaqbalka uu furo bog `/projects` ama filter/archive gudaha portfolio-ga.
6. **Admin Validation:** `technologies` iyo `highlights` ku xaddid length macquul ah si aanay card-yadu u dheeraan.
7. **GitHub URLs:** Saddexda diiwaanba waxay leeyihiin isla link-ga profile-ka guud — marka DB la geliyo, ka hubi in mid walba yeesho repo link-kiisa rasmiga ah (ama `NULL` haddii uu private yahay).

---

## 3. Qaybta 2: My Experience & Recommendations (`CredentialItem`)

### 3.1 Faylasha la xidhiidha
- **Type:** `src/types/portfolio.ts` (lines 61–89)
- **Seed Data:** `src/data/portfolio.ts` (`CREDENTIALS`, 3 diiwaan)
- **Service:** `src/services/experience.service.ts` (`getPublishedCredentials`)
- **UI:** `src/components/sections/ExperienceSection.tsx` (Horizontal snap carousel + Modal + Full-image/PDF links)

### 3.2 Qaab-dhismeedka hadda jira

| Field | Nooca | Waajib / Ikhtiyaari | Isticmaalka UI-ga hadda |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Waajib | React `key` |
| `slug` | `string` | Waajib | Lama isticmaalo route/URL (diyaar u ah mustaqbalka) |
| `type` | `CredentialCategory` | Waajib | Shared card header + Modal header (`bold`) |
| `orientation` | `'portrait' \| 'landscape'` | Waajib | Kala doorta side-text vs bottom-text layout |
| `title` | `string` | Waajib | Shared card header + Modal title |
| `issuer` | `string` | Waajib | Shared card header + Modal subtitle |
| `issuerUnit` | `string` | Ikhtiyaari | Modal kaliya |
| `signatory` | `string` | Ikhtiyaari | Card footer fallback + Modal metadata |
| `referenceCode` | `string` | Ikhtiyaari | Shared card header + Modal metadata |
| `issuedAt` | `string` | Waajib | Formatted string (`'Nov 12, 2026'`) |
| `period` | `string` | Ikhtiyaari | Card footer + Modal metadata |
| `summary` | `string` | Waajib | Portrait right column / Landscape bottom strip / Modal |
| `highlights` | `string[]` | Waajib | Portrait right column + Modal list |
| `previewImageUrl` | `string` | Waajib | Card image + Modal image + Zoom/New-tab link |
| `previewAlt` | `string` | Waajib | Image `alt` text |
| `documentUrl` | `string` | Waajib | Modal "Open PDF" & "Download" |
| `published` | `boolean` | Ikhtiyaari | Filter gudaha `experience.service.ts` |
| `sortOrder` | `number` | Ikhtiyaari | Carousel order |
| `createdAt` / `updatedAt` | `string` | Ikhtiyaari | Ma ku jiraan seed data-da hadda |

### 3.3 Xaaladda 3-da diiwaan ee hadda
| Diiwaan | `type` | `orientation` | Cabbirka PNG dhabta ah | `period` | `referenceCode` |
| :--- | :--- | :--- | :--- | :--- | :--- |
| Jigjiga Project Experience | Experience Letter | `portrait` | `1818 x 2570` (`0.707`) | Jiraa | Ma jiro |
| Haramaya Recommendation | Recommendation Letter | `portrait` | `1870 x 2420` (`0.773`) | Ma jiro | Jiraa |
| Jigjiga Appreciation | Certificate of Appreciation | `landscape` | `2572 x 1819` (`1.414`) | Ma jiro | Jiraa |

### 3.4 Waxa u baahan in la saxo (Experience & Recommendations)
1. **Cabbirka sawirka modal-ka oo hardcoded ah:**  
   `ExperienceSection.tsx` wuxuu siiyaa `width={1818} height={2570}` dhammaan waraaqaha portrait-ka, inkastoo waraaqda Haramaya ay dhab ahaan tahay **`1870 x 2420`**. Ku dar `previewWidth` iyo `previewHeight` database-ka (si otomaatig ah looga cabbiro upload-ka Admin-ka).
2. **`issuedAt` -> ISO `DATE`:**  
   Hadda `'Nov 12, 2026'` laguma kala saari karo `ORDER BY`. Database-ka ku kaydi `DATE` (`2026-11-12`), UI-guna ha format-gareeyo.
3. **`period` -> `startDate` & `endDate` (nullable):**  
   Haddii mustaqbalka aad rabto inaad xisaabiso muddo ama ku sifeyso, `start_date` iyo `end_date` ayaa ka fiican hal string.
4. **Object Storage Keys:**  
   Hadda `documentUrl` wuxuu ku yaallaa `/assets/aistudio/...pdf`, `previewImageUrl` na `/images/credentials/...png`. Marka aad ku beddesho waraaqaha shaambada leh (ama Admin upload), ku dar **`previewStorageKey`** iyo **`documentStorageKey`** si faylasha hore si nadiif ah loo tirtiri karo.
5. **Admin Upload Flow (UX & Reliability):**  
   Marka Admin-ku upload-gareeyo PDF, waa inuu habku si otomaatig ah (ama option) u soo saaro page-1 PNG thumbnail + `orientation` (`width > height ? 'landscape' : 'portrait'`) + `previewWidth`/`previewHeight`, si aan gacanta loo khaldin.
6. **Card Text Overflow Check (Portrait):**  
   Qoraalka dhinaca midig wuxuu hadda adeegsadaa `absolute inset-0 overflow-hidden`, taas oo si fiican u ilaalisa dhererka card-ka. Si kastaba ha ahaatee, haddii Admin-ku geliyo `summary` aad u dheer, qoraalku wuu go'ayaa — markaa ku dar **character hint/limit** (tusaale: `summary <= 180 chars`) foomka Admin-ka.
7. **Verification Flag (Ikhtiyaari):**  
   Haddii mustaqbalka waraaqaha qaar yeeshaan QR verification URL (sida `JAC-TECH-2026-0881`), field ikhtiyaari ah sida `verificationUrl?: string` wuxuu noqonayaa mid aad u xirfad badan.

---

## 4. Qaybta 3: Blogs (`BlogArticle`, `BlogComment`, Engagement)

### 4.1 Faylasha la xidhiidha
- **Types:** `src/types/portfolio.ts` (lines 5–11, 91–124)
- **Seed Data:** `src/data/portfolio.ts` (`BLOG_CATEGORIES`, `BLOG_ARTICLES`, 4 diiwaan)
- **Service:** `src/services/blogs.service.ts` (`getPublishedBlogs`, `getBlogBySlug`, `getRelatedBlogs`, `getAllBlogSlugs`)
- **UI:** `src/components/blog/BlogCard.tsx`, `BlogExplorer.tsx`, `BlogCategoryIcon.tsx`, `ArticleEngagement.tsx`, `src/components/sections/BlogSection.tsx`, `src/app/blog/page.tsx`, `src/app/blog/[slug]/page.tsx`

### 4.2 Qaab-dhismeedka hadda jira (`BlogArticle`)

| Field | Nooca | Waajib / Ikhtiyaari | Isticmaalka UI-ga hadda |
| :--- | :--- | :--- | :--- |
| `id` | `string` | Waajib | React `key` iyo `excludeId` (Related) |
| `slug` | `string` | Waajib | URL `/blog/[slug]` **iyo `localStorage` engagement key!** |
| `title` | `string` | Waajib | Card, Article H1, SEO title |
| `excerpt` | `string` | Waajib | Card body & SEO description |
| `category` | `BlogCategory` | Waajib | Badge, Filter, `BlogCategoryIcon` |
| `publishedAt` | `string` | Waajib | Formatted string (`'Dec 24, 2026'`) |
| `readTime` | `string` | Waajib | Formatted string (`'6 min read'`) |
| `status` | `'Draft Outline' \| 'Coming Soon' \| 'Published'` | Waajib | **Lama muujiyo UI-ga**, wuxuuna is-khilaafayaa `published` |
| `coverImage` | `string` | Waajib | Card & Article hero cover |
| `coverAlt` | `string` | Waajib | Image `alt` text |
| `keyPoints` | `string[]` | Waajib | "Core Topics Covered" list |
| `featured` | `boolean` | Ikhtiyaari | **Lama isticmaalo UI-ga!** |
| `published` | `boolean` | Ikhtiyaari | Filter gudaha `blogs.service.ts` |
| `sortOrder` | `number` | Ikhtiyaari | Display order |
| `overview` | `string` | Ikhtiyaari | Article "Overview" section |
| `sections` | `{ heading: string; body: string }[]` | Ikhtiyaari | "Planned Sections" cards |
| `takeaways` | `string[]` | Ikhtiyaari | "Key Takeaways" box |
| `createdAt` / `updatedAt` | `string` | Ikhtiyaari | Ma ku jiraan seed data-da hadda |

### 4.3 Waxa u baahan in la saxo (Blogs — muhiimad sare!)
1. **Is-khilaafka `status` vs `published`:**  
   Hadda dhammaan 4-ta maqaal waxay wada leeyihiin `status: 'Coming Soon'` **iyo** `published: true`. Database-ka ku midayso hal source of truth:
   - `status`: `'draft' | 'outline' | 'published' | 'archived'`
   - Query-ga public-ka ah wuxuu soo celiyaa `status IN ('outline', 'published')` (ama `published_at IS NOT NULL AND status = 'published'`).
2. **Dhibaatada `slug` vs `id` ee Engagement-ka (`ArticleEngagement.tsx`):**  
   Hadda `views`, `likes`, iyo `BlogComment` dhammaan waxay ku kaydsan yihiin **`slug`**. Haddii maalin aad Admin-ka ka beddesho `slug`-ka maqaalka (tusaale SEO dartii), **dhammaan views, likes, iyo comments-ku way go'ayaan!**  
   -> Xalka saxda ah: U beddel dhammaan xiriirka engagement-ka iyo comments-ka **`articleId` (`blogs.id`)**.
3. **Hardcoded `BLOG_CATEGORIES` gudaha Client Component (`BlogExplorer.tsx`):**  
   `BlogExplorer.tsx` line 6 wuxuu toos u import-gareeyaa `BLOG_CATEGORIES` oo ka yimaada `@/data/portfolio`, line 21-na wuxuu ku sifeeyaa filter chips-ka liiskaas go'an. Haddii Admin-ku database-ka ku daro category cusub (sida `'Career'` ama `'DevOps'`), **ma soo baxayso filter chips-ka!**  
   -> Xalka saxda ah: Categories-ka ka soo dir Server Component-ka (`blog/page.tsx`) ama toos uga soo ururi `articles` / table `blog_categories`.
4. **Content format mustaqbalka:**  
   Hadda `sections` waa `{ heading, body }` plain text kaliya (code blocks, images gudaha maqaalka, links, lists ma taageerayaan). Ku dar `contentMarkdown` (ama MDX / TipTap JSON) si maqaallada dhabta ahi u taageeraan code snippets, headings, images, iyo links — iyadoo `overview`/`sections`/`keyPoints`/`takeaways` loo hayn karo outline mode ama laga dhigo optional.
5. **`publishedAt` & `readTime`:**  
   - `publishedAt`: u beddel `DATE` / `TIMESTAMPTZ` (`2026-12-24`) halkii aad ka kaydin lahayd `'Dec 24, 2026'`.
   - `readTime`: u beddel `readTimeMinutes: number` (`6`), oo UI-gu ha u qoro `"6 min read"` (si otomaatig ah ayaana looga xisaabin karaa tirada ereyada!).
6. **Comments Moderation & Security:**  
   `BlogComment` hadda wuxuu leeyahay `id`, `slug`, `name`, `message`, `createdAt`. Marka DB la geeyo, ku dar:
   - `blog_id` (FK -> `blogs.id`)
   - `status` (`'pending' | 'approved' | 'rejected'`) — si spam-ku aanu toos ugu soo bixin
   - `author_email` (ikhtiyaari / admin kaliya u muuqda, aan la bandhigin public-ka)
   - `is_admin_reply` / `parent_id` (ikhtiyaari, haddii aad rabto jawaabo threaded ah)
   - Ka saar ogeysiiska **"UI Preview Mode"** (`ArticleEngagement.tsx` line 562) marka DB rasmiga ah la xidho.
7. **Counters (`views_count`, `likes_count`):**  
   Marka DB la geliyo, `blogs` table-ka ha ku jiraan `views_count` iyo `likes_count` (cached/atomic increment) si aan `BlogCard` grid-ku u baahnayn query gooni ah mid walba!
8. **SEO & Revalidation (`src/app/blog/[slug]/page.tsx`):**
   - `generateMetadata`: ku dar `openGraph.images`, `openGraph.publishedTime`, iyo `twitter` card.
   - `generateStaticParams`: marka Admin-ku ku daro blog cusub, u isticmaal **`dynamicParams = true`** + **`revalidatePath('/blog')`** / **`revalidatePath('/')`** si uu boggu toos u cusboonaado build cusub la'aanteed.
9. **Related Articles logic:**  
   `getRelatedBlogs()` hadda wuxuu soo qaataa 4-tii ugu horreysay uun isagoon eegin `category`. Waxaa ka xirfad badan inuu marka hore soo hor mariyo maqaallada **isku category-ga ah**, ka dibna buuxiyo inta hadhay.

---

## 5. Qiimaynta Isku-xidhka: UI, UX, Code & Data

### 5.1 Direct `@/data/portfolio` imports (Coupling Audit)
Baadhitaanka codebase-ka wuxuu tusayaa **13 file** oo toos u import-gareeya `@/data/portfolio`:
- **Services (Sax):** `projects.service.ts`, `blogs.service.ts`, `experience.service.ts`
- **Pages (La aqbali karo `PROFILE` ahaan hadda):** `src/app/page.tsx`, `src/app/blog/page.tsx`, `src/app/blog/[slug]/page.tsx`
- **Components (Mudan in laga saaro marka DB la gaadho):**
  - `src/components/blog/BlogExplorer.tsx` (`BLOG_CATEGORIES`, `PROFILE`) — *waa tan ugu mudan in props loo soo mariyo!*
  - `src/components/sections/HeroSection.tsx` (`HERO_TECH_BADGES`, `PROFILE`, `SKILLS`)
  - `src/components/sections/AboutAndSkillsSection.tsx` (`EDUCATION`, `PROFILE`, `SKILLS`)
  - `src/components/sections/HighlightsStrip.tsx` (`HIGHLIGHTS`)
  - `src/components/sections/ContactSection.tsx` (`PROFILE`)
  - `src/components/layout/SiteHeader.tsx` & `SiteFooter.tsx` (`PROFILE`)

> **Talo:** Marka aad dhisto `site_settings` / `profile` DB-ga, dhammaan kuwaas u mari Server Components ama props halkii client components-ku toos u soo qaadan lahaayeen static file.

### 5.2 Code Duplication & Maintainability
- **`sortByDisplayOrder`** wuxuu si isku mid ah ugu celcelinayaa 3 file (`blogs.service.ts`, `projects.service.ts`, `experience.service.ts`). Ku soo ururi hal meel (`src/services/shared.ts`), marka SQL la xidhana u dhiib `ORDER BY sort_order ASC`.
- **Unused fields:** `ProjectItem.statusLabel`, `ProjectItem.featured`, `ProjectItem.liveUrl`, `BlogArticle.featured`, `BlogArticle.status` — ku xidh UI-ga ama nadiifi schema-ga.
- **Image Fallbacks:** `BlogCard.tsx` iyo `ProjectsSection.tsx` waxay leeyihiin `onError` fallback fiican; **`ExperienceSection.tsx`** sidoo kale ku dar fallback haddii sawirka PDF-ku maqnaado ama link-ku xumaado.

### 5.3 UI & UX Consistency across 3 Sections
- **Projects:** Card-yada mobile-ku waa horizontal (`120px` thumbnail bidix), desktop-kuna waa vertical 3-column grid. Modal-ku wuu nadiif yahay — ku dar button-ka `Live Demo` marka `liveUrl` jiro.
- **My Experience & Recommendations:**
  - Header iyo footer isku mid ah oo labada nooc (Portrait & Landscape) wadaagaan — aad bay u xirfad badan yihiin!
  - Arrows-ka mobile-ku waxay ku yaallaan labada dhinac ee carousel-ka, desktop-kana header-ka — UX aad u fiican.
  - Modal-ku wuu xalliyay jaridii header-ka waraaqda, wuxuuna leeyahay `Zoom` + sawir la taaban karo + `Open PDF` + `Download`.
  - **Talo yar:** Haddii waraaq la geliyo `highlights` ama `summary` aad u dheer, portrait right column wuxuu ku jaraa hoos (`overflow-hidden`). Ku xaddid foomka Admin-ka (`maxLength`) si aan qoraal muhiim ah u lumin.
- **Blogs:**
  - 2-column grid (mobile & desktop), stretched-link pattern (accessible!), `Views` + `Like` si fiican u qaabaysan.
  - Metadata-da article page-ku waxay hadda leedahay icon category u gaar ah (`BlogCategoryIcon`).
  - **Talo yar (Performance & Sync):** Hadda `BlogCard`-ku wuxuu akhriyaa `localStorage` views/likes. Marka DB la geeyo, `viewsCount` & `likesCount` ka soo qaad server-ka props ahaan (zero flicker/hydration delay!), isla markaana `liked` status-ka ha lagu hubiyo cookie/visitor hash.
- **Contact Form (`ContactSection.tsx`):**
  - Hadda fariimaha wuxuu ku kaydiyaa `localStorage` oo keliya. Marka backend la dhiso, ku xidh `POST /api/contact` + Zod validation + rate limiting + honeypot anti-spam.

---

## 6. Naqshadda Database-ka ee La Soo Jeedinayo (Recommended Schema)

Hoos waxaa ku yaalla **PostgreSQL / Supabase** schema nadiif ah oo la jaanqaadaya 3-da qaybood (si fududna loogu beddeli karo Drizzle, Prisma, ama Firestore):

### 6.1 `projects`
```sql
CREATE TYPE project_status AS ENUM ('concept', 'in_progress', 'completed');

CREATE TABLE projects (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug              TEXT NOT NULL UNIQUE,
  title             TEXT NOT NULL,
  subtitle          TEXT NOT NULL,
  summary           TEXT NOT NULL,
  description       TEXT NOT NULL,
  role              TEXT NOT NULL,
  category          TEXT NOT NULL,
  status            project_status NOT NULL DEFAULT 'completed',
  cover_image_url   TEXT NOT NULL,
  cover_storage_key TEXT,
  cover_alt         TEXT NOT NULL,
  cover_width       INTEGER,
  cover_height      INTEGER,
  technologies      TEXT[] NOT NULL DEFAULT '{}',
  highlights        TEXT[] NOT NULL DEFAULT '{}',
  repository_url    TEXT,
  live_url          TEXT,
  featured          BOOLEAN NOT NULL DEFAULT false,
  published         BOOLEAN NOT NULL DEFAULT false,
  sort_order        INTEGER NOT NULL DEFAULT 0,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_projects_public ON projects (published, sort_order ASC);
```

### 6.2 `credentials` (My Experience & Recommendations)
```sql
CREATE TYPE credential_type AS ENUM (
  'Experience Letter',
  'Recommendation Letter',
  'Certificate of Appreciation'
);

CREATE TYPE document_orientation AS ENUM ('portrait', 'landscape');

CREATE TABLE credentials (
  id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug                 TEXT NOT NULL UNIQUE,
  type                 credential_type NOT NULL,
  orientation          document_orientation NOT NULL,
  title                TEXT NOT NULL,
  issuer               TEXT NOT NULL,
  issuer_unit          TEXT,
  signatory            TEXT,
  reference_code       TEXT,
  issued_date          DATE NOT NULL,
  start_date           DATE,
  end_date             DATE,
  summary              TEXT NOT NULL,
  highlights           TEXT[] NOT NULL DEFAULT '{}',
  preview_image_url    TEXT NOT NULL,
  preview_storage_key  TEXT,
  preview_width        INTEGER NOT NULL,
  preview_height       INTEGER NOT NULL,
  preview_alt          TEXT NOT NULL,
  document_url         TEXT NOT NULL,
  document_storage_key TEXT,
  verification_url     TEXT,
  published            BOOLEAN NOT NULL DEFAULT false,
  sort_order           INTEGER NOT NULL DEFAULT 0,
  created_at           TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at           TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_credentials_public ON credentials (published, sort_order ASC);
CREATE INDEX idx_credentials_issued_date ON credentials (issued_date DESC);
```

### 6.3 `blog_categories`, `blogs`, iyo `blog_comments`
```sql
CREATE TYPE blog_status AS ENUM ('draft', 'outline', 'published', 'archived');
CREATE TYPE comment_status AS ENUM ('pending', 'approved', 'rejected');

CREATE TABLE blog_categories (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug        TEXT NOT NULL UNIQUE,
  name        TEXT NOT NULL UNIQUE,
  icon_key    TEXT NOT NULL DEFAULT 'tag', -- e.g. 'code2', 'palette', 'cpu', 'coffee'
  sort_order  INTEGER NOT NULL DEFAULT 0,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE blogs (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug                TEXT NOT NULL UNIQUE,
  category_id         UUID NOT NULL REFERENCES blog_categories(id) ON DELETE RESTRICT,
  title               TEXT NOT NULL,
  excerpt             TEXT NOT NULL,
  status              blog_status NOT NULL DEFAULT 'draft',
  published_at        TIMESTAMPTZ,
  read_time_minutes   INTEGER NOT NULL DEFAULT 5,
  cover_image_url     TEXT NOT NULL,
  cover_storage_key   TEXT,
  cover_alt           TEXT NOT NULL,
  overview            TEXT,
  content_markdown    TEXT,                       -- maqaallada dhabta ah
  sections_json       JSONB NOT NULL DEFAULT '[]', -- outline cards: [{heading, body}]
  key_points          TEXT[] NOT NULL DEFAULT '{}',
  takeaways           TEXT[] NOT NULL DEFAULT '{}',
  featured            BOOLEAN NOT NULL DEFAULT false,
  sort_order          INTEGER NOT NULL DEFAULT 0,
  views_count         INTEGER NOT NULL DEFAULT 0,
  likes_count         INTEGER NOT NULL DEFAULT 0,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_blogs_public ON blogs (status, sort_order ASC, published_at DESC);
CREATE INDEX idx_blogs_category ON blogs (category_id, status);

CREATE TABLE blog_comments (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  blog_id        UUID NOT NULL REFERENCES blogs(id) ON DELETE CASCADE,
  author_name    TEXT NOT NULL,
  author_email   TEXT,
  message        TEXT NOT NULL,
  status         comment_status NOT NULL DEFAULT 'pending',
  is_admin_reply BOOLEAN NOT NULL DEFAULT false,
  created_at     TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_blog_comments_visible ON blog_comments (blog_id, status, created_at DESC);
```

### 6.4 `contact_submissions` (Diyaar u ah Contact Form-ka)
```sql
CREATE TYPE submission_status AS ENUM ('new', 'read', 'replied', 'archived');

CREATE TABLE contact_submissions (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name       TEXT NOT NULL,
  email      TEXT NOT NULL,
  subject    TEXT NOT NULL,
  message    TEXT NOT NULL,
  status     submission_status NOT NULL DEFAULT 'new',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
```

---

## 7. Tallaabooyinka Xiga ee Lagu Taliyo (Priority Checklist)

Marka aad diyaar u noqoto u gudubka Backend / Database / Admin:

1. **Saxaadda Data Model-ka (Ka hor DB Migration):**
   - Ku beddel `issuedAt` & `publishedAt` ISO dates; `readTime` -> `readTimeMinutes: number`.
   - Midayso Blog `status` (ka saar is-khilaafka `published: true` + `'Coming Soon'`).
   - Ku beddel `ArticleEngagement` & `BlogComment` key-ga `slug` -> **`articleId`**.
   - Ku dar `previewWidth` / `previewHeight` diiwaannada `credentials` si modal-ku sax u noqdo.
   - Ka saar `BLOG_CATEGORIES` hardcoded import-ka `BlogExplorer.tsx`.
2. **Code Cleanup:**
   - Ku midayso `sortByDisplayOrder` hal utility (`src/services/shared.ts`).
   - Ku dar image `onError` fallback `ExperienceSection.tsx`.
   - Ku dar button-ka `Live Demo` (`liveUrl`) modal-ka `ProjectsSection.tsx`.
   - Ku dar **Zod validation schemas** (`src/lib/validation/`) oo wadaagaan API routes-ka iyo Admin forms-ka.
3. **Database & Storage Wiring:**
   - Samee tables-ka kore + RLS policies (public `SELECT` kaliya kuwa published ah; `INSERT`/`UPDATE`/`DELETE` admin kaliya).
   - U beddel local assets-ka Object Storage oo leh `storage_key` nadiif ah.
   - Ku beddel `localStorage` engagement/comments API routes dhab ah + rate limiting + comment moderation.
   - Ku dar `revalidatePath` si Admin edits-ku markiiba uga muuqdaan bogga public-ka.


## 8. Qodobbada cusub ee la ansixiyey (Implementation Constraints)

- **About page:** qorshaha About page cusub waa la joojiyey. Home/portfolio page-ka hadda jira ayaa sii ahaanaya; wax About-page redesign ah laguma darayo scope-kan.
- **Projects links:** repositoryUrl iyo liveUrl waa ikhtiyaari oo madax-bannaan. Project wuxuu yeelan karaa repo link keliya, live URL keliya, labadaba, ama midna. Ha isticmaalin GitHub profile URL guud sidii repo URL project gaar ah. UI-ga wuxuu muujinayaa action kasta oo URL-kiisu jiro.
- **Credentials:** jaamacad letters waxay isticmaalaan department; company documents waxay isticmaalaan role. Labada field looma isku qasayo issuerUnit generic.
- **Blog listing:** design-ka iyo interactions-ka listing page-ka hadda jira waa in la ilaaliyo. Lifestyle-specific rendering wuxuu khuseeyaa article detail page oo keliya.
- **Lifestyle detail:** Lifestyle wuxuu helayaa personal/social writing layout, prose dabiici ah iyo optional media. Kama muuqan doonaan On This Page, Key Takeaways, Core Topics Covered ama technical guide sections. Technical categories waxay sii haysan karaan structured layout.
- **Comments:** simple public flow, no Pending/Approved/Rejected statuses; valid comments isla markiiba way muuqdaan. Form-ku wuxuu leeyahay name, email iyo message; browser-ku wuu xasuusan karaa name/email, authentication mustaqbalka profile ayuu ka soo qaadan karaa. Email-ka public ma aha.
- **Comment security:** server-side validation, strict length limits, output escaping, rate limiting, honeypot + Turnstile (ama bot challenge u dhigma), origin/CSRF protection iyo database constraints. localStorage ma xaqiijin karo email ownership.
- **P0 implementation:** blog visibility waxaa hadda xukuma status; Draft Outline waa hidden, Coming Soon iyo Published waa public. Engagement key-gu waa articleId, legacy slug storage-na migration fallback ayuu leeyahay. Credential preview dimensions waa record-specific.


## 9. P1 implementation update (December 27, 2026)

- `ProjectsSection` now renders `Live Demo` only when `liveUrl` exists and `View Source` only when `repositoryUrl` exists. The fields remain independently optional; no public URLs were fabricated or added to project records without verification.
- Blog filter categories are now derived from the categories present in the supplied article data. The listing page layout and its existing content presentation have not been redesigned.
- `BlogCategory` now accepts data-driven string values rather than a closed union, allowing categories to be introduced from a future CMS/database.
- `sortByDisplayOrder` was extracted to `src/services/shared.ts` and reused by project, experience, and blog services.
- No About page was added. Lifestyle-specific article detail rendering and the comments redesign remain outside this P1 change set.


## 10. P2 — Blog Experience & Content Architecture (December 27, 2026)

- Added `BlogContentStyle` (`technical` / `lifestyle`) and typed `BlogContentBlock` variants (`paragraph`, `heading`, `quote`) to the blog domain model.
- Marked the Computer Science + Public Health reflection article as `contentStyle: 'lifestyle'` and converted its body to personal narrative blocks. Other articles retain the technical outline fields and renderer.
- Blog detail page now renders Lifestyle prose in a wider, editorial reading column; it omits the technical Overview, Article Sections, Core Topics, Key Takeaways, On This Page navigation and technical sidebar. Listing page was not changed.
- Comment preview form now collects name, email and message; validates name/email/message length; remembers name/email in this browser for subsequent comments; does not display email in the public comment card. Public comments remain immediately visible in this local preview, with no pending/approved/rejected status workflow.
- Removed public comment deletion control. Comment text is rendered as React text, not HTML.
- Important limitation: comments, likes and views still use browser `localStorage`; they are not shared across visitors or sent to the owner. Client-side validation is not server security. A production comments API still requires server-side validation, rate limiting, honeypot/Turnstile, origin/CSRF checks, database constraints and private email handling. No backend security or email verification is claimed in this phase.
- No changes were made to the Blog listing page. About page redesign remains out of scope.


## 11. P3.1 decisions and P3.2 data alignment (December 28, 2026)

- Owner confirmed credential preview images and original PDF documents are public. Before moving files into a public Storage bucket, verify the exact documents are approved for public distribution. Store Storage object keys, not hard-coded signed URLs.
- Owner confirmed commenter name/email convenience data stays in browser storage only. Email is not persisted in the comments table and must not be returned in public queries.
- Owner deferred persistent database-backed Views and Likes. Existing browser-local preview behavior remains until a later approved phase.
- Owner confirmed use of an existing Supabase project; no new project is authorized.
- P3.2 added `CredentialIssuerContext = 'academic' | 'company' | 'other'` to the domain types and populated the current seed records: Haramaya recommendation = academic; Jigjiga Aluminum experience and appreciation records = company. Existing `department` and `role` fields remain distinct.
- Supabase project discovery currently returns no projects for the connected Supabase account. Do not create a new project or attempt migrations. Project selection/connection is a blocker for remote schema inspection and subsequent migration work.
- No Supabase packages, environment variables, remote schema, Auth settings, Storage buckets or database migrations were changed in P3.2.


---

## 7. P3.2.2 — Go'aannada Database-ka ee la ansixiyey

Qaybaha kore waa audit-ka xaaladdii code-ka iyo talooyinkii hore; qodobadan hoose ayaa ah go'aannada ugu dambeeya ee database-ka, waxayna ka sarreeyaan talo kasta oo hore oo ka hor imanaysa:

1. **Blog comments:** `blog_comments` ma laha `status` moderation ah, mana kaydiso `author_email`. Comment la aqbalay kadib server-side validation iyo abuse checks si toos ah ayuu u muuqanayaa. Name/email convenience waxaa lagu hayaa browser-ka oo keliya.
2. **Views iyo Likes:** persistent database metrics waa la dib dhigay. Lama abuurayo `blog_post_metrics` ama counters table marxaladdan.
3. **Blog publication:** hal source of truth ayaa ah `status` (`draft`, `published`, `archived`) iyo `published_at`; public query-gu wuxuu soo celiyaa oo keliya published records waqtigoodu gaaray. `Coming Soon` ma aha database status.
4. **Credential fields:** `issuer_context` wuxuu kala saarayaa academic/company/other. Academic record-ku wuxuu adeegsadaa `department`; company record-ku wuxuu adeegsadaa `role`.
5. **Projects:** `repository_url` iyo `live_url` waa independently nullable.
6. **Storage:** hal public bucket ayaa loo qorsheeyey assets-ka la oggolaaday. Credential PDF/image kasta waa in la xaqiijiyaa inuu public distribution u fasaxan yahay ka hor upload. Private bucket waa deferred ilaa baahi dhab ahi timaaddo.
7. **Supabase:** waxaa la adeegsanayaa project-ka jira `My_portfolio` (`ynfjveoiilzqtsjtwkgv`); project cusub lama abuurayo.
8. **Execution gate:** migration plan-ku wuxuu yaal `supabase/MIGRATION_PLAN.md`. SQL migration generation iyo hosted execution waa marxalado kala duwan; wax SQL ah weli laguma fulin Supabase.

Faahfaahinta migration order, RLS/grants, Storage policies, test matrix iyo rollback waxay ku qoran yihiin `supabase/MIGRATION_PLAN.md`.
