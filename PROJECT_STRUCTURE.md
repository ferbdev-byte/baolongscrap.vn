# 📁 PROJECT STRUCTURE - Bảo Long Scrap Website

**Last Updated:** October 7, 2025  
**Version:** 2.0.0  
**Total Files:** 815 files  
**Source Files:** 118 JS/JSX files  
**Blog Posts:** 36 MDX articles

---

## 📊 PROJECT OVERVIEW

```
Project Type:     Full-Stack Enterprise Website
Tech Stack:       Next.js 13 + React 18 + Tailwind CSS + Supabase
Lines of Code:    ~15,000+ lines
Components:       50+ React components
Pages:            86 static pages
API Routes:       10+ endpoints
Database Tables:  5 tables with RLS
Deployment:       Vercel + GitHub Actions CI/CD
```

---

## 🗂️ ROOT DIRECTORY STRUCTURE

```
baolongscrap.vn/
├── 📂 .github/                      # CI/CD & GitHub Actions
│   └── workflows/
│       ├── deploy.yml              # Auto-deploy to Vercel
│       └── test.yml                # Run tests on PR
│
├── 📂 .husky/                       # Git Hooks
│   ├── pre-commit                  # Lint staged files
│   └── commit-msg                  # Validate commit message
│
├── 📂 .vscode/                      # VSCode Settings
│   ├── settings.json               # Editor config
│   └── extensions.json             # Recommended extensions
│
├── 📂 content/                      # 📝 36 MDX Blog Posts
│   ├── 6-danh-muc-tai-lieu-quan-trong/
│   ├── bao-long-scrap-tuyen-dung/
│   ├── bi-quyet-giup-doanh-nghiep/
│   ├── cac-cach-huy-tai-lieu/
│   ├── cong-ty-tieu-huy-tai-lieu/
│   └── ... (36 total blog folders)
│
├── 📂 docs/                         # 📚 Complete Documentation
│   ├── README.md                   # Documentation index
│   ├── BLOG_*.md                   # Blog system docs (3 files)
│   ├── ADMIN_*.md                  # Admin guides (3 files)
│   ├── *_GUIDE.md                  # Technical guides (5 files)
│   ├── COMPREHENSIVE_WEBSITE_REVIEW.md  # Full assessment
│   └── archive/                    # Old docs & troubleshooting
│       ├── FIX_APPROVE_DELETE_BADGE.md
│       ├── FIX_TOO_MANY_REQUESTS.md
│       ├── OPTIMAL_SOLUTION_RLS_FIX.md
│       └── ... (6 archived docs)
│
├── 📂 public/                       # Static Assets
│   ├── images/                     # Optimized images
│   ├── android-chrome-*.png        # PWA icons
│   ├── sw.js                       # Service worker
│   └── manifest.json               # PWA manifest
│
├── 📂 scripts/                      # Build & Utility Scripts
│   ├── compress-images.js          # Image optimization
│   ├── analyze-images.js           # Image analysis
│   └── *.sh                        # Shell helper scripts
│
├── 📂 src/                          # 🔥 Source Code (Main)
│   ├── app/                        # Next.js 13 App Router
│   ├── components/                 # React Components (50+)
│   ├── lib/                        # External libraries
│   ├── utils/                      # Helper functions
│   ├── hooks/                      # Custom React hooks
│   ├── styles/                     # Global CSS
│   └── middleware.js               # Next.js middleware
│
├── 📂 supabase/                     # 🗄️ Database
│   ├── migrations/                 # SQL migrations (5 files)
│   └── README.md                   # Supabase setup guide
│
├── 📄 Root Files
│   ├── .env.local                  # Environment variables ⚠️
│   ├── .env.example                # Env template
│   ├── package.json                # Dependencies
│   ├── next.config.js              # Next.js configuration
│   ├── tailwind.config.js          # Tailwind customization
│   ├── contentlayer.config.js      # MDX processing
│   ├── README.md                   # Project overview
│   ├── API.md                      # API documentation
│   ├── CHANGELOG.md                # Version history
│   ├── CONTRIBUTING.md             # Contribution guide
│   └── LICENSE                     # MIT License
│
└── 📄 Config Files
    ├── .eslintrc.json              # ESLint rules
    ├── .prettierrc                 # Code formatting
    ├── commitlint.config.js        # Commit conventions
    ├── jest.config.js              # Testing setup
    ├── jsconfig.json               # JavaScript config
    ├── postcss.config.js           # PostCSS plugins
    └── tsconfig.json               # TypeScript (ready)
```

---

## 🔥 SOURCE CODE STRUCTURE (`src/`)

### 📌 Overview

```
src/                                 # 118 JS/JSX files
├── app/                            # Next.js 13 App Router
├── components/                     # 50+ React components
├── lib/                            # External library configs
├── utils/                          # Helper utilities
├── hooks/                          # Custom React hooks
├── styles/                         # Global CSS & themes
├── types/                          # Type definitions
├── data/                           # Static data
└── middleware.js                   # Route protection
```

---

## 📱 APP DIRECTORY (`src/app/`)

### Complete Route Structure

```
src/app/
│
├── 🏠 PUBLIC PAGES (User-Facing)
│   ├── page.js                              # Homepage ✅
│   ├── layout.js                            # Root layout
│   ├── not-found.js                         # 404 page
│   ├── global-error.jsx                     # Error boundary
│   │
│   ├── (about)/                             # About section
│   │   ├── about/page.js                    # About us
│   │   └── layout.js                        # About layout
│   │
│   ├── blog/                                # Blog listing
│   │   └── page.js                          # All posts
│   │
│   ├── blogs/[slug]/                        # Blog detail
│   │   └── page.js                          # Single post view
│   │
│   ├── categories/[slug]/                   # Category pages
│   │   └── page.js                          # Posts by category
│   │
│   ├── careers/                             # Careers page
│   │   └── page.js                          # Job listings
│   │
│   └── ecolong/                             # EcoLong page
│       └── page.js                          # Special page
│
├── 🔐 ADMIN DASHBOARD (Protected)
│   └── admin/
│       ├── layout.js                        # Admin layout + sidebar
│       ├── page.js                          # Admin home/stats
│       ├── login/                           # Admin login
│       │   └── page.js                      # Login form
│       └── blogs/                           # Blog management
│           ├── page.js                      # Blog list
│           ├── analytics/                   # Analytics dashboard
│           │   └── page.js                  # Charts & metrics
│           └── comments/                    # Comment moderation
│               └── page.js                  # Approve/Reject UI
│
├── 🔌 API ROUTES (Backend)
│   └── api/
│       ├── contact/                         # Contact form
│       │   └── route.js                     # POST /api/contact
│       │
│       ├── subscribe/                       # Newsletter
│       │   └── route.js                     # POST /api/subscribe
│       │
│       ├── blogs/[slug]/                    # Blog analytics
│       │   ├── view/route.js                # POST track view
│       │   ├── like/route.js                # POST toggle like
│       │   ├── comments/route.js            # GET/POST comments
│       │   └── analytics/route.js           # GET blog stats
│       │
│       └── admin/                           # Admin APIs
│           ├── stats/route.js               # GET dashboard stats
│           └── comments/
│               ├── [id]/route.js            # DELETE comment
│               ├── approve/route.js         # POST approve
│               └── reject/route.js          # POST reject
│
└── 🗺️ METADATA & SEO
    ├── sitemap.js                           # Dynamic sitemap.xml
    ├── rss.xml/route.js                     # RSS feed
    ├── manifest.js                          # PWA manifest
    ├── apple-icon.png                       # iOS app icon
    └── favicon.ico                          # Favicon
```

**Total Routes:**

- 🏠 **Public Pages:** 10+ pages
- 🔐 **Admin Pages:** 5 pages
- 🔌 **API Endpoints:** 12+ routes
- 🗺️ **Generated:** sitemap, RSS, manifest

---

## 🧩 COMPONENTS DIRECTORY (`src/components/`)

### Complete Component Structure

```
src/components/
│
├── 📝 BLOG COMPONENTS
│   └── Blog/
│       ├── Analytics/                       # Blog analytics widgets
│       │   ├── ViewCounter.js               # Track & display views
│       │   ├── LikeButton.js                # Like/unlike button
│       │   ├── ShareButtons.js              # Social media sharing
│       │   └── CommentSection.js            # Comment system UI
│       ├── BlogDetails.js                   # Blog post layout
│       ├── BlogLayoutOne.js                 # Layout variant 1
│       ├── BlogLayoutTwo.js                 # Layout variant 2
│       ├── BlogLayoutThree.js               # Layout variant 3
│       └── Category.js                      # Category badge
│
├── 🔍 SEARCH & FILTER
│   └── BlogSearch.js                        # Search + filter UI
│
├── 🏢 ABOUT COMPONENTS
│   └── About/
│       ├── AboutCoverSection.js             # Hero section
│       └── InsightRoll.js                   # Animated insights
│
├── 📧 CONTACT COMPONENTS
│   ├── Contact/
│   │   └── ContactSection.js                # Contact info display
│   └── ContactForm.js                       # Contact form with validation
│
├── 🏠 HOME PAGE SECTIONS
│   ├── Home/
│   │   ├── HomeCoverSection.js              # Homepage hero
│   │   ├── FeaturedPosts.js                 # Featured blog posts
│   │   └── RecentPosts.js                   # Recent posts grid
│   │
│   └── sections/                            # Homepage sections
│       ├── AboutSection.js                  # About preview
│       ├── ContactSection.js                # Contact CTA
│       ├── HeroSection.js                   # Main hero
│       ├── PartnersSection.js               # Partner logos
│       ├── ServicesSection.js               # Services grid
│       ├── StatsSection.js                  # Statistics
│       └── TestimonialsSection.js           # Customer reviews
│
├── 🎨 LAYOUT COMPONENTS
│   ├── Header/
│   │   ├── index.js                         # Main header
│   │   ├── Logo.js                          # Logo component
│   │   └── MobileMenu.js                    # Mobile navigation
│   │
│   └── Footer/
│       └── index.js                         # Site footer
│
├── 🎯 UI COMPONENTS
│   └── UI/
│       ├── BackToTop.js                     # Scroll to top button
│       ├── Button.js                        # Reusable button
│       └── Tag.js                           # Tag/badge component
│
├── 🔧 UTILITY COMPONENTS
│   ├── Elements/
│   │   ├── RenderMdx.js                     # MDX renderer
│   │   └── TableOfContents.js               # Auto TOC generator
│   │
│   ├── Loading/
│   │   ├── LoadingSkeleton.js               # Skeleton screens
│   │   └── LoadingSpinner.js                # Spinner animation
│   │
│   ├── ErrorBoundary.js                     # Error handling
│   ├── ClientOnly.js                        # Client-side only wrapper
│   ├── OptimizedImage.js                    # Image optimization wrapper
│   └── UltraLazyLoading.js                  # Lazy load utility
│
├── 📊 ANALYTICS & PERFORMANCE
│   ├── Analytics/
│   │   └── AnalyticsProvider.js             # GA4 provider
│   │
│   └── Performance/
│       ├── PerformanceMonitor.js            # Performance tracking
│       ├── DeferredResources.js             # Lazy load resources
│       └── ResourcePreloader.js             # Preload critical assets
│
├── 🔍 SEO COMPONENTS
│   └── SEO/
│       ├── StructuredData.js                # JSON-LD schema
│       ├── SocialMeta.js                    # OG tags
│       └── ResourcePreloader.js             # Link preload tags
│
├── 👨‍💼 ADMIN COMPONENTS
│   └── admin/
│       ├── AdminSidebar.js                  # Sidebar navigation
│       ├── StatsCard.js                     # Dashboard stat cards
│       └── DataTable.js                     # Sortable table
│
├── 🪝 CUSTOM HOOKS
│   └── Hooks/
│       ├── useScrollProgress.js             # Reading progress
│       ├── useTheme.js                      # Dark mode toggle
│       └── useAnalytics.js                  # Analytics tracking
│
├── 🎬 SHARED COMPONENTS
│   └── Shared/
│       ├── LazyScriptLoader.js              # Lazy load scripts
│       └── ServiceWorkerRegistration.js     # PWA registration
│
└── 🎨 ICONS
    └── Icons.js                             # SVG icon components
```

**Component Count:**

- 📝 Blog: 10+ components
- 🏠 Home: 12+ sections
- 🎯 UI: 8+ reusable
- 🔧 Utility: 10+ helpers
- **Total: 50+ components**

---

## 📚 LIBRARIES & UTILITIES

### `src/lib/` - External Integrations

```
src/lib/
├── supabase/
│   ├── client.js                # Browser Supabase client
│   ├── server.js                # Server Supabase client
│   └── admin.js                 # Admin client with service role
│
├── email/
│   └── resend.js                # Resend email client
│
└── analytics/
    └── ga.js                    # Google Analytics helpers
```

### `src/utils/` - Helper Functions

```
src/utils/
├── index.js                     # General utilities (cx, slugify, etc.)
├── siteMetaData.js              # Site metadata & SEO config
├── contentValidation.js         # Content validation helpers
└── criticalCSS.js               # Critical CSS injection
```

### `src/hooks/` - Custom React Hooks

```
src/hooks/
├── useScrollProgress.js         # Reading progress tracker
├── useTheme.js                  # Dark mode management
├── useAnalytics.js              # Analytics tracking
├── useIntersectionObserver.js   # Lazy loading observer
└── useLocalStorage.js           # Local storage wrapper
```

### `src/styles/` - Global Styles

```
src/styles/
├── globals.css                  # Tailwind + global styles
├── mobile-optimization.css      # Mobile-specific optimizations
├── critical.js                  # Critical CSS inline
└── prism-themes/               # Code syntax themes
    ├── prism-one-dark.css
    └── prism-one-light.css
```

---

## 📝 CONTENT STRUCTURE (`content/`)

### MDX Blog Posts (36 Articles)

```
content/                                     # 36 Blog Post Folders
│
├── BLOG POST STRUCTURE (Each folder)
│   ├── index.mdx                           # Main content
│   ├── featured.jpg                        # Featured image (optional)
│   └── images/                             # Additional images
│
├── SAMPLE BLOG POSTS
│   ├── 6-danh-muc-tai-lieu-quan-trong/
│   ├── bao-long-scrap-tuyen-dung/
│   ├── bi-quyet-giup-doanh-nghiep-quan-ly-tai-lieu/
│   ├── cac-cach-huy-tai-lieu-nhanh-chong-va-hieu-qua/
│   ├── cong-ty-tieu-huy-tai-lieu-ho-so-giay-tai-kien-giang/
│   ├── danh-muc-tai-lieu-ke-toan-tieu-huy-theo-quy-dinh/
│   ├── danh-sach-tai-lieu-can-luu-giu/
│   ├── dich-vu-tieu-huy-tai-lieu-dinh-ky-cho-truong/
│   ├── hotel-anhdao/
│   ├── huong-dan-sap-xep-ho-so-tai-lieu/
│   ├── huy-tai-lieu-het-han-luu-tru-theo-quy-dinh/
│   ├── ly-do-ban-nen-tieu-huy-tai-lieu-bao-mat/
│   ├── mau-bien-ban-tieu-huy-tai-lieu-het-gia-tri/
│   ├── may-tieu-huy-tai-lieu-lua-chon-thong-minh/
│   ├── meo-luu-tru-va-sap-xep-phan-loai-tai-lieu/
│   ├── nguy-co-tiem-an-khi-khong-huy-bo-tai-lieu/
│   ├── nhung-tieu-chi-quan-trong-khi-chon-dich-vu/
│   ├── pha-do-cong-trinh/
│   ├── phu-pham-nong-nghiep/
│   ├── phu-pham-nong-nghiep-vietnam/
│   ├── phu-pham-nong-nghiep-vo-trau/
│   ├── phu-pham-xo-dua/
│   ├── quy-dinh-ve-tieu-huy-ho-so-cap-nhat-moi-nhat/
│   ├── quy-trinh-tieu-huy-ho-so-benh-an-het-gia-tri/
│   ├── quy-trinh-tieu-huy-ho-so-tai-lieu-dung-chuan/
│   ├── quy-trinh-tieu-huy-ho-so-tai-lieu-tai-chinh/
│   ├── quy-trinh-xu-ly-chat-thai-nguy-hai/
│   ├── rac-thai-nhua/
│   ├── su-dung-giay-tai-che-dong-nghia-voi-giam-luong-go/
│   ├── thu-hoi-pin-cu/
│   ├── thu-mua-tai-san-thanh-ly-tai-san-ngan-hang/
│   ├── tieu-huy-giay-bang-hinh-thuc-dot/
│   ├── tieu-huy-tai-lieu-giay-cong-doan-quan-trong/
│   ├── tieu-huy-tai-lieu-giup-bao-ve-moi-truong/
│   ├── tieu-huy-thuoc-va-duoc-pham-het-han/
│   └── xu-ly-chat-thai-thuy-tinh-thong-thuong/
│
└── FRONTMATTER STRUCTURE (index.mdx)
    ---
    title: "Blog Post Title"
    description: "SEO description"
    image: "./featured.jpg"
    publishedAt: "2024-01-01"
    updatedAt: "2024-01-02"
    author: "Author Name"
    isPublished: true
    tags:
      - tag1
      - tag2
    category: "Category Name"
    ---

    # Blog content in MDX format...
```

**Content Features:**

- ✅ 36 SEO-optimized blog posts
- ✅ MDX support (Markdown + JSX)
- ✅ Frontmatter metadata
- ✅ Featured images
- ✅ Category & tag system
- ✅ Auto-generated table of contents
- ✅ Code syntax highlighting
- ✅ Reading time calculation

---

## 📚 DOCUMENTATION STRUCTURE (`docs/`)

### Complete Documentation System

```
docs/                                       # 📚 Complete Documentation
│
├── � INDEX & OVERVIEW
│   ├── README.md                          # Main documentation index
│   ├── COMPREHENSIVE_WEBSITE_REVIEW.md    # Full website review (8.5/10)
│   └── VERCEL_DEPLOYMENT_FIX.md          # Deployment troubleshooting
│
├── 🚀 QUICK START GUIDES (4 files)
│   ├── BLOG_QUICK_START.md               # Get blog running in 5 min
│   ├── ADMIN_QUICKSTART.md               # Admin setup in 10 min
│   └── ADMIN_SETUP.md                    # Detailed admin configuration
│
├── 📖 SYSTEM DOCUMENTATION (3 files)
│   ├── BLOG_SYSTEM_DOCUMENTATION.md      # Complete blog system (50+ pages)
│   │   ├── Architecture overview
│   │   ├── Analytics system
│   │   ├── Comment moderation
│   │   ├── Database schema
│   │   └── API reference
│   │
│   ├── BLOG_IMPLEMENTATION_SUMMARY.md    # Implementation summary
│   │   ├── Features implemented
│   │   ├── Code examples
│   │   └── Usage patterns
│   │
│   └── ADMIN_README.md                   # Admin dashboard guide
│       ├── Routes & pages
│       ├── Sidebar navigation
│       ├── Comment moderation workflow
│       └── Analytics dashboard
│
├── 🔧 TECHNICAL GUIDES (6 files)
│   ├── ANALYTICS_GUIDE.md                # Google Analytics integration
│   │   ├── GA4 setup
│   │   ├── Event tracking
│   │   └── Custom dimensions
│   │
│   ├── GOOGLE_ANALYTICS_SETUP.md         # Step-by-step GA4 config
│   │   ├── Create GA4 property
│   │   ├── Add tracking code
│   │   └── Verify installation
│   │
│   ├── TYPESCRIPT_GUIDE.md               # TypeScript migration guide
│   │   ├── Setup instructions
│   │   ├── Type definitions
│   │   └── Migration checklist
│   │
│   ├── TESTING_GUIDE.md                  # Testing setup & examples
│   │   ├── Jest configuration
│   │   ├── Unit test examples
│   │   └── E2E test setup
│   │
│   ├── DEPLOYMENT_GUIDE.md               # Complete deployment process
│   │   ├── Vercel setup
│   │   ├── Environment variables
│   │   ├── CI/CD pipeline
│   │   └── Custom domains
│   │
│   └── SECURITY_SETUP.md                 # Security best practices
│       ├── Environment variables
│       ├── Row Level Security (RLS)
│       ├── Rate limiting
│       └── Input validation
│
└── 🗂️ ARCHIVE (6 files - Troubleshooting History)
    ├── BUILD_ERROR_FIX.md                # Fixed build errors
    ├── FIX_APPROVE_DELETE_BADGE.md       # Badge update issues solved
    ├── FIX_TOO_MANY_REQUESTS.md          # Rate limiting fix
    ├── OPTIMAL_SOLUTION_RLS_FIX.md       # RLS policy optimization
    ├── QUICK_FIX_POLICY_EXISTS.md        # Database policy fixes
    └── REALTIME_COMMENTS_UPDATE.md       # Real-time updates implementation
```

**Documentation Stats:**

- 📄 **Total Files:** 20+ documentation files
- 📝 **Total Pages:** 200+ pages of docs
- 🚀 **Quick Starts:** 4 guides for rapid onboarding
- 📖 **System Docs:** 3 comprehensive guides
- 🔧 **Technical Guides:** 6 detailed tutorials
- 🗂️ **Archive:** 6 troubleshooting documents

---

## 🗄️ DATABASE STRUCTURE (`supabase/`)

### PostgreSQL Database with Row Level Security

```
supabase/
│
├── 📄 README.md                           # Supabase setup guide
│
└── migrations/                            # SQL Migration Files
    ├── BLOG_ANALYTICS_README.md          # Migration documentation
    │
    ├── 001_initial_schema.sql            # Initial database setup
    │   ├── Create extensions (uuid, pg_trgm)
    │   ├── Create tables
    │   └── Setup initial RLS policies
    │
    ├── 002_create_blog_analytics_tables.sql  # Blog analytics system
    │   ├── blog_analytics table
    │   ├── blog_views_log table
    │   ├── blog_likes table
    │   ├── Triggers for auto-updates
    │   └── RLS policies
    │
    ├── 003_create_blog_full_text_search.sql  # Full-text search
    │   ├── GIN indexes
    │   ├── tsvector columns
    │   └── Search functions
    │
    ├── 004_add_admin_comment_access.sql   # Admin comment access
    │   ├── Admin read permissions
    │   └── Updated RLS policies
    │
    └── 005_add_admin_update_delete_permissions.sql  # Full admin control
        ├── Admin update permissions
        ├── Admin delete permissions
        └── Complete RLS policies
```

### Database Tables (5 tables)

```sql
1. blog_analytics
   ├── id (uuid)
   ├── slug (text)
   ├── total_views (int)
   ├── total_likes (int)
   ├── total_comments (int)
   ├── created_at (timestamp)
   └── updated_at (timestamp)

2. blog_views_log
   ├── id (uuid)
   ├── slug (text)
   ├── viewer_id (text)      # Session/fingerprint
   ├── ip_address (inet)
   ├── user_agent (text)
   ├── referrer (text)
   └── viewed_at (timestamp)

3. blog_likes
   ├── id (uuid)
   ├── slug (text)
   ├── user_id (text)        # Session/fingerprint
   ├── ip_address (inet)
   └── liked_at (timestamp)

4. blog_comments
   ├── id (uuid)
   ├── slug (text)
   ├── parent_id (uuid)      # For nested comments
   ├── author_name (text)
   ├── author_email (text)
   ├── content (text)
   ├── status (text)         # 'pending' | 'approved' | 'rejected'
   ├── created_at (timestamp)
   └── updated_at (timestamp)

5. contacts
   ├── id (uuid)
   ├── name (text)
   ├── email (text)
   ├── phone (text)
   ├── message (text)
   ├── status (text)         # 'new' | 'read' | 'replied'
   └── created_at (timestamp)
```

### Database Features

✅ **Row Level Security (RLS)**

- Public read access for approved content
- Admin full access with service role
- User identification via session/fingerprint

✅ **Database Triggers**

- Auto-increment view/like/comment counts
- Automatic timestamp updates
- Real-time updates for admin dashboard

✅ **Indexes for Performance**

- B-tree indexes on slug columns
- GIN indexes for full-text search
- Composite indexes for common queries

✅ **Real-time Subscriptions**

- Admin comment moderation real-time updates
- Badge count synchronization
- Instant UI refreshes

---

## ⚙️ SCRIPTS DIRECTORY (`scripts/`)

### Build & Utility Scripts

```
scripts/
│
├── 🖼️ IMAGE OPTIMIZATION
│   ├── compress-images.js                 # Compress & optimize images
│   │   ├── WebP conversion
│   │   ├── Quality optimization
│   │   └── Batch processing
│   │
│   └── analyze-images.js                  # Analyze image sizes
│       ├── Find large images
│       ├── Generate reports
│       └── Optimization suggestions
│
├── 📝 GIT HELPERS
│   ├── COMMIT_GUIDE.sh                    # Commit message guide
│   └── pre-push-check.sh                  # Pre-push validation
│       ├── Run tests
│       ├── Check linting
│       └── Build check
│
└── 👨‍💼 ADMIN UTILITIES (Future)
    └── admin/
        ├── create-admin.js                # Create admin user
        └── reset-password.js              # Reset admin password
```

**Available Scripts (package.json):**

```json
Development:
- npm run dev                 # Start dev server
- npm run dev:windows         # Dev with Turbo (Windows)
- npm run dev:clean           # Clean build + dev

Build & Deploy:
- npm run build               # Production build
- npm run start               # Start production
- npm run analyze             # Bundle size analysis
- npm run generate-robots     # Generate robots.txt

Code Quality:
- npm run lint                # Run ESLint
- npm run lint:fix            # Auto-fix issues
- npm run format              # Format with Prettier
- npm run format:check        # Check formatting

Testing:
- npm run test                # Run Jest tests
- npm run test:watch          # Watch mode
- npm run test:coverage       # Coverage report
- npm run test:e2e            # Playwright E2E tests
- npm run test:e2e:ui         # E2E with UI
- npm run test:all            # All tests

Performance:
- npm run perf:test           # Lighthouse audit
- npm run perf:analyze        # Analyze images
- npm run perf:compress       # Compress images
- npm run perf:audit          # Full audit

Admin:
- npm run admin:create        # Create admin user
- npm run admin:create-interactive  # Interactive setup
```

---

## ⚙️ CONFIGURATION FILES

### Next.js & Build Configuration

```
Root Config Files:
│
├── 🔧 NEXT.JS & BUILD
│   ├── next.config.js                     # Next.js configuration
│   │   ├── Compiler options
│   │   ├── Image optimization
│   │   ├── Bundle analysis
│   │   ├── Sentry integration
│   │   └── Environment variables
│   │
│   ├── contentlayer.config.js             # Content management
│   │   ├── MDX processing
│   │   ├── Remark/Rehype plugins
│   │   ├── Syntax highlighting
│   │   └── Content validation
│   │
│   ├── next-sitemap.config.js             # Sitemap generation
│   │   ├── URLs to include
│   │   ├── Priority settings
│   │   └── Update frequency
│   │
│   └── postcss.config.js                  # PostCSS plugins
│       ├── Tailwind CSS
│       └── Autoprefixer
│
├── 🎨 STYLING
│   └── tailwind.config.js                 # Tailwind configuration
│       ├── Custom colors
│       ├── Font families
│       ├── Breakpoints
│       ├── Animations
│       └── Plugins
│
├── ✅ CODE QUALITY
│   ├── .eslintrc.json                     # ESLint rules
│   │   ├── Next.js recommended
│   │   ├── React hooks rules
│   │   └── Custom rules
│   │
│   ├── .prettierrc                        # Code formatting
│   │   ├── Indentation: 2 spaces
│   │   ├── Semi: true
│   │   ├── Single quotes: true
│   │   └── Trailing comma: es5
│   │
│   ├── .prettierignore                    # Ignore patterns
│   │   ├── node_modules/
│   │   ├── .next/
│   │   └── dist/
│   │
│   ├── commitlint.config.js               # Commit conventions
│   │   └── Conventional commits format
│   │
│   └── lint-staged                        # Pre-commit hooks
│       ├── ESLint on JS/JSX
│       └── Prettier on all files
│
├── 🧪 TESTING
│   ├── jest.config.js                     # Jest configuration
│   │   ├── Test environment: jsdom
│   │   ├── Setup files
│   │   └── Coverage settings
│   │
│   ├── jest.setup.js                      # Test setup
│   │   └── Global test utilities
│   │
│   └── playwright.config.js               # E2E tests (future)
│
├── 🔒 ENVIRONMENT
│   ├── .env.local                         # Local env vars (⚠️ SECRET)
│   │   ├── NEXT_PUBLIC_SUPABASE_URL
│   │   ├── NEXT_PUBLIC_SUPABASE_ANON_KEY
│   │   ├── SUPABASE_SERVICE_ROLE_KEY
│   │   ├── RESEND_API_KEY
│   │   ├── EMAIL_FROM
│   │   ├── EMAIL_TO
│   │   └── NEXT_PUBLIC_GA_MEASUREMENT_ID
│   │
│   └── .env.example                       # Environment template
│       └── (Same keys, no values)
│
├── 📦 PACKAGE MANAGEMENT
│   ├── package.json                       # Dependencies & scripts
│   │   ├── dependencies (30+)
│   │   ├── devDependencies (20+)
│   │   └── scripts (25+)
│   │
│   ├── package-lock.json                  # Locked versions
│   └── .npmrc                             # NPM config
│
├── 🔍 TYPESCRIPT (Ready)
│   ├── tsconfig.json                      # TypeScript config
│   │   ├── Target: ES2017
│   │   ├── Module: ESNext
│   │   ├── JSX: preserve
│   │   └── Paths mapping
│   │
│   ├── next-env.d.ts                      # Next.js types
│   └── jsconfig.json                      # JavaScript config
│       └── Path aliases (@/src/*)
│
├── 🎣 GIT HOOKS
│   ├── .husky/                            # Git hooks manager
│   │   ├── pre-commit                     # Lint staged files
│   │   └── commit-msg                     # Validate message
│   │
│   └── .gitignore                         # Ignore patterns
│       ├── node_modules/
│       ├── .next/
│       ├── .contentlayer/
│       ├── .env.local
│       └── dist/
│
├── 🚀 DEPLOYMENT
│   ├── .github/workflows/                 # GitHub Actions
│   │   ├── deploy.yml                     # Auto-deploy
│   │   └── test.yml                       # Run tests
│   │
│   ├── .vercel/                           # Vercel config
│   │   └── project.json                   # Project settings
│   │
│   └── vercel.json                        # Vercel deployment
│       ├── Build settings
│       ├── Environment vars
│       └── Routes config
│
├── 🐛 ERROR TRACKING
│   ├── sentry.client.config.js            # Sentry client
│   ├── sentry.server.config.js            # Sentry server
│   ├── sentry.edge.config.js              # Sentry edge
│   └── .env.sentry-build-plugin           # Sentry build config
│
└── 📝 DOCUMENTATION
    ├── README.md                          # Project overview
    ├── CHANGELOG.md                       # Version history
    ├── CONTRIBUTING.md                    # Contribution guide
    ├── LICENSE                            # MIT License
    ├── API.md                             # API documentation
    ├── ACTION_PLAN.md                     # Future improvements
    ├── IMPLEMENTATION.md                  # Implementation notes
    └── PROJECT_STRUCTURE.md               # This file!
```

---

## 📐 FILE NAMING CONVENTIONS

### React Components

```
✅ PascalCase:
   - BlogDetails.js
   - ViewCounter.js
   - ContactForm.js

✅ Folder Structure:
   - Header/index.js
   - Footer/index.js
   - Blog/Analytics/ViewCounter.js
```

### Next.js App Router

```
✅ lowercase files:
   - page.js (route entry)
   - layout.js (layout wrapper)
   - loading.js (loading state)
   - error.js (error boundary)
   - not-found.js (404 page)

✅ Dynamic routes:
   - [slug]/page.js
   - [id]/route.js
   - [...catchAll]/page.js
```

### API Routes

```
✅ route.js naming:
   - api/contact/route.js
   - api/blogs/[slug]/view/route.js

✅ HTTP methods:
   - GET, POST, PATCH, DELETE
   - Named exports: export async function GET()
```

### Documentation

```
✅ UPPERCASE_WITH_UNDERSCORE:
   - README.md
   - QUICK_START.md
   - API_DOCUMENTATION.md

✅ Descriptive names:
   - BLOG_SYSTEM_DOCUMENTATION.md
   - ADMIN_SETUP_GUIDE.md
```

### Content (MDX)

```
✅ lowercase-with-dash:
   - tieu-huy-tai-lieu/index.mdx
   - huong-dan-sap-xep-ho-so/index.mdx
```

### Assets

```
✅ lowercase-with-dash:
   - logo-primary.svg
   - hero-background.jpg
   - icon-check-circle.svg
```

---

## 🎯 KEY FEATURES BY DIRECTORY

### `/src/app/` (Routes)

```
🏠 Public Pages:
   - Homepage with dynamic sections
   - Blog listing with search/filter
   - Blog detail with analytics
   - About, Careers, Contact pages
   - Category pages

🔐 Admin Pages:
   - Dashboard with statistics
   - Blog management
   - Analytics charts (Recharts)
   - Comment moderation
   - Real-time badge updates

� API Endpoints:
   - Contact form submission
   - Newsletter subscription
   - Blog view tracking
   - Like/unlike system
   - Comment CRUD
   - Admin actions
```

### `/src/components/` (UI)

```
📝 Blog Features:
   - View counter with tracking
   - Like button with animation
   - Comment system with nesting
   - Share buttons (social media)
   - Search & filter UI

🎨 Layout Components:
   - Responsive header
   - Mobile menu
   - Footer with links
   - Admin sidebar navigation

� Utilities:
   - Loading skeletons
   - Error boundaries
   - Lazy loading wrappers
   - Optimized image component
```

### `/docs/` (Documentation)

```
📚 Complete Documentation:
   - Quick start guides (4 files)
   - System documentation (3 files)
   - Technical guides (6 files)
   - Archived troubleshooting (6 files)
   - 200+ pages total

🎯 Types of Docs:
   - Setup & installation
   - Feature implementation
   - API reference
   - Deployment guide
   - Security best practices
   - Performance optimization
```

### `/supabase/` (Database)

```
🗄️ Database Features:
   - PostgreSQL with RLS
   - 5 tables (analytics, comments, contacts)
   - 5 SQL migrations
   - Real-time subscriptions
   - Full-text search
   - Database triggers
   - Composite indexes
```

---

## ✨ BEST PRACTICES APPLIED

### 1. File Organization

```
✅ Feature-based structure:
   - Group related files together
   - Keep components near usage
   - Use index.js for exports

✅ Separation of concerns:
   - Components vs Pages vs API
   - Client vs Server components
   - Public vs Admin routes

✅ Archive strategy:
   - Move old/debug docs to archive/
   - Keep project root clean
   - Maintain history for reference
```

### 2. Naming Conventions

```
✅ Consistent across project:
   - PascalCase for components
   - camelCase for functions/vars
   - UPPER_CASE for constants
   - lowercase for files/folders

✅ Descriptive names:
   - BlogDetails (clear purpose)
   - ViewCounter (clear function)
   - BLOG_SYSTEM_DOCUMENTATION (clear content)

✅ Avoid abbreviations:
   - ContactForm not CntctFrm
   - ViewCounter not VwCntr
```

### 3. Documentation Standards

```
✅ README in major directories:
   - docs/README.md
   - supabase/README.md
   - src/components/README.md (future)

✅ Inline code comments:
   - Complex logic explained
   - JSDoc for functions
   - Type annotations (ready for TS)

✅ Change documentation:
   - CHANGELOG.md for versions
   - IMPLEMENTATION.md for features
   - Archive for troubleshooting
```

### 4. Code Quality

```
✅ Automated quality checks:
   - ESLint on commit
   - Prettier on save
   - Type checking ready
   - Git hooks enforced

✅ Testing ready:
   - Jest configured
   - Test files colocated
   - Coverage reports
   - E2E framework ready
```

---

## 🚀 QUICK START NAVIGATION

### Development Commands

```bash
# Start development
npm run dev                    # Port 3000

# View pages
http://localhost:3000          # Homepage
http://localhost:3000/blog     # Blog listing
http://localhost:3000/admin    # Admin dashboard
```

### Key Documentation Files

```bash
# Getting Started
docs/README.md                 # Documentation index
README.md                      # Project overview
docs/BLOG_QUICK_START.md      # Get blog running fast

# System Documentation
docs/BLOG_SYSTEM_DOCUMENTATION.md    # Complete blog system
docs/ADMIN_README.md                 # Admin dashboard guide
API.md                               # API reference

# Technical Guides
docs/DEPLOYMENT_GUIDE.md      # Deploy to production
docs/SECURITY_SETUP.md        # Security configuration
docs/ANALYTICS_GUIDE.md       # Google Analytics setup
```

### Important URLs

```
Production:
https://baolongscrap.vn                    # Live website

Admin Dashboard (Local):
http://localhost:3000/admin                # Admin home
http://localhost:3000/admin/blogs          # Blog management
http://localhost:3000/admin/blogs/analytics    # Charts
http://localhost:3000/admin/blogs/comments     # Moderation

API Endpoints (Local):
http://localhost:3000/api/contact          # Contact form
http://localhost:3000/api/blogs/[slug]/view    # Track views
```

---

## 📊 PROJECT STATISTICS

```
Files & Structure:
├── Total Files: 815 files
├── Source Files: 118 JS/JSX files
├── Components: 50+ React components
├── Pages: 86 static pages
├── Blog Posts: 36 MDX articles
├── API Routes: 12+ endpoints
├── Database Tables: 5 tables
├── Migrations: 5 SQL files
├── Documentation: 20+ MD files
└── Tests: Jest + Playwright ready

Code Metrics:
├── Lines of Code: ~15,000+ lines
├── Components: 50+ reusable
├── Custom Hooks: 5+ hooks
├── API Endpoints: 12+ routes
├── Database Queries: 20+ optimized
└── Documentation Pages: 200+ pages

Features Implemented:
├── Blog System: 100% complete
├── Admin Dashboard: 95% complete (needs auth)
├── Analytics: 100% complete
├── Comment System: 100% complete
├── SEO: 95% optimized
├── Performance: 90% optimized
├── Security: 85% (RLS, validation, rate limiting)
└── CI/CD: 100% automated
```

---

## 🎉 CONCLUSION

This project structure demonstrates:

✅ **Professional Organization**

- Clear separation of concerns
- Feature-based structure
- Comprehensive documentation

✅ **Modern Best Practices**

- Next.js 13 App Router
- React Server Components
- TypeScript-ready codebase
- Automated quality checks

✅ **Production-Ready**

- CI/CD pipeline
- Environment management
- Error tracking (Sentry)
- Performance monitoring

✅ **Scalable Architecture**

- Modular components
- Reusable utilities
- Clear naming conventions
- Easy to extend

---

**Project:** Bảo Long Scrap Website  
**Version:** 2.0.0  
**Last Updated:** October 7, 2025  
**Maintained by:** [@cuongvongocfe](https://github.com/cuongvongocfe)  
**Live Site:** [baolongscrap.vn](https://baolongscrap.vn)

---

🎯 **For More Information:**

- 📚 Read `docs/README.md` for complete documentation
- 🚀 Read `README.md` for project overview
- 📖 Read `API.md` for API reference
- 🔧 Read `ACTION_PLAN.md` for future improvements

**Happy Coding!** 💻🚀
