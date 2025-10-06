# 📁 Project Structure

## Root Directory Organization

```
baolongscrap.vn/
├── 📂 .github/              # GitHub workflows & CI/CD
├── 📂 .husky/               # Git hooks (pre-commit, commit-msg)
├── 📂 .vscode/              # VSCode settings
├── 📂 content/              # 36+ MDX blog posts
├── 📂 docs/                 # 📚 All documentation
│   ├── README.md           # Documentation index
│   ├── QUICK_START.md      # Quick start guides
│   ├── BLOG_*.md           # Blog system docs
│   ├── ADMIN_*.md          # Admin guides
│   └── archive/            # Old docs & debug notes
├── 📂 public/               # Static assets
│   ├── images/             # Optimized images
│   └── sw.js               # Service worker
├── 📂 scripts/              # Build & utility scripts
│   ├── admin/              # Admin helper scripts
│   ├── compress-images.js  # Image optimization
│   └── *.sh                # Shell scripts
├── 📂 src/                  # Source code
│   ├── app/                # Next.js App Router
│   ├── components/         # React components
│   ├── lib/                # Libraries (Supabase)
│   └── utils/              # Helper functions
├── 📂 supabase/             # Database
│   └── migrations/         # SQL migrations
├── 📄 .env.local            # Environment variables
├── 📄 package.json          # Dependencies
├── 📄 next.config.js        # Next.js config
├── 📄 tailwind.config.js    # Tailwind config
├── 📄 README.md             # Project overview
└── 📄 LICENSE               # MIT License
```

---

## Source Code Structure (`src/`)

```
src/
├── app/
│   ├── (routes)/           # Main pages
│   │   ├── page.js         # Homepage
│   │   ├── about/          # About page
│   │   ├── blogs/          # Blog listing & detail
│   │   └── careers/        # Careers page
│   ├── admin/              # Admin dashboard
│   │   ├── layout.js       # Admin layout with sidebar
│   │   ├── page.js         # Admin home
│   │   └── blogs/          # Blog management
│   │       ├── page.js              # Blog list
│   │       ├── analytics/page.js    # Analytics dashboard
│   │       └── comments/page.js     # Comment moderation
│   ├── api/                # API routes
│   │   ├── contact/        # Contact form endpoint
│   │   ├── blogs/          # Blog APIs
│   │   │   └── [slug]/
│   │   │       ├── view/           # Track views
│   │   │       ├── like/           # Like/unlike
│   │   │       ├── comments/       # CRUD comments
│   │   │       └── analytics/      # Get stats
│   │   └── admin/          # Admin APIs
│   │       └── comments/   # Comment management
│   ├── sitemap.js          # Dynamic sitemap
│   └── rss.xml/            # RSS feed
│
├── components/
│   ├── About/              # About page components
│   ├── Blog/               # Blog components
│   │   ├── Analytics/      # Analytics widgets
│   │   │   ├── ViewCounter.js      # View tracker
│   │   │   ├── LikeButton.js       # Like button
│   │   │   ├── ShareButtons.js     # Social share
│   │   │   └── CommentSection.js   # Comment system
│   │   ├── BlogDetails.js          # Blog detail view
│   │   └── BlogSearchFilter.js     # Search & filter
│   ├── Contact/            # Contact form
│   ├── Footer/             # Site footer
│   ├── Header/             # Site header
│   └── Home/               # Homepage sections
│
├── lib/
│   └── supabase/           # Supabase client
│       ├── client.js       # Browser client
│       └── server.js       # Server client
│
└── utils/
    ├── siteMetaData.js     # SEO metadata
    └── index.js            # Helper functions
```

---

## Content Structure (`content/`)

```
content/
├── 6-danh-muc-tai-lieu-quan-trong/
├── bao-long-scrap-tuyen-dung/
├── bi-quyet-giup-doanh-nghiep-quan-ly/
├── cac-cach-huy-tai-lieu-nhanh-chong/
├── cong-ty-tieu-huy-tai-lieu-kien-giang/
└── ... (36+ blog posts)

Each blog:
├── index.mdx              # Content (frontmatter + MDX)
└── images/                # Blog images (optional)
```

---

## Documentation Structure (`docs/`)

```
docs/
├── README.md                              # 📚 Documentation index
│
├── 🚀 Quick Start
│   ├── QUICK_START.md                     # Project quick start
│   ├── BLOG_QUICK_START.md                # Blog system quick start
│   ├── ADMIN_QUICKSTART.md                # Admin quick start
│   └── ADMIN_SETUP.md                     # Admin setup guide
│
├── 📖 System Documentation
│   ├── BLOG_SYSTEM_DOCUMENTATION.md       # Complete blog system docs
│   ├── BLOG_IMPLEMENTATION_SUMMARY.md     # Implementation summary
│   ├── ADMIN_README.md                    # Admin system overview
│   └── API.md                             # API reference
│
├── 🔧 Technical Guides
│   ├── ANALYTICS_GUIDE.md                 # Google Analytics
│   ├── GOOGLE_ANALYTICS_SETUP.md          # GA4 setup
│   ├── TYPESCRIPT_GUIDE.md                # TypeScript guide
│   ├── TESTING_GUIDE.md                   # Testing guide
│   ├── DEPLOYMENT_GUIDE.md                # Deployment guide
│   └── SECURITY_SETUP.md                  # Security configuration
│
└── 🗂️ archive/                            # Old docs & debug notes
    ├── FIX_APPROVE_DELETE_BADGE.md
    ├── FIX_TOO_MANY_REQUESTS.md
    ├── OPTIMAL_SOLUTION_RLS_FIX.md
    ├── QUICK_FIX_POLICY_EXISTS.md
    └── REALTIME_COMMENTS_UPDATE.md
```

---

## Database Structure (`supabase/migrations/`)

```
supabase/migrations/
├── BLOG_ANALYTICS_README.md               # Migration guide
├── 001_initial_schema.sql                 # Initial setup
├── 002_create_blog_analytics_tables.sql   # Blog analytics
├── 003_create_blog_full_text_search.sql   # Search functionality
├── 004_add_admin_comment_access.sql       # RLS for admin
└── 005_add_admin_update_delete_permissions.sql  # Full admin access
```

**Tables:**

- `blog_analytics` - View/like/comment counts
- `blog_views_log` - Detailed view tracking
- `blog_likes` - User likes
- `blog_comments` - Comments with nesting
- `comment_likes` - Comment likes

---

## Scripts Directory (`scripts/`)

```
scripts/
├── admin/                  # Admin helper scripts (future)
├── compress-images.js      # Image optimization
├── analyze-images.js       # Image analysis
├── COMMIT_GUIDE.sh         # Git commit helper
└── pre-push-check.sh       # Pre-push validation
```

---

## Configuration Files

### Essential Config

- `next.config.js` - Next.js configuration
- `tailwind.config.js` - Tailwind CSS customization
- `contentlayer.config.js` - Content management
- `next-sitemap.config.js` - Sitemap generation

### Code Quality

- `.eslintrc.json` - ESLint rules
- `.prettierrc` - Prettier formatting
- `commitlint.config.js` - Commit message format
- `jest.config.js` - Jest testing setup

### Build & Deploy

- `.github/workflows/` - GitHub Actions CI/CD
- `vercel.json` - Vercel deployment config
- `.env.example` - Environment template

---

## File Naming Conventions

### Components

- PascalCase: `BlogDetails.js`, `ViewCounter.js`
- Folder per component: `Header/index.js`

### Pages (App Router)

- lowercase with dash: `page.js`, `layout.js`
- Dynamic routes: `[slug]/page.js`

### API Routes

- lowercase: `route.js`
- REST conventions: GET, POST, PATCH, DELETE

### Documentation

- UPPERCASE_WITH_UNDERSCORE: `README.md`, `QUICK_START.md`
- Descriptive names: `BLOG_SYSTEM_DOCUMENTATION.md`

### Content (MDX)

- lowercase-with-dash: `tieu-huy-tai-lieu/index.mdx`

---

## Key Features by Directory

### `/src/app/admin/`

- 🔐 Protected admin routes
- 📊 Analytics dashboard
- 💬 Comment moderation
- 📝 Blog management

### `/src/components/Blog/Analytics/`

- 👁️ View tracking
- ❤️ Like system
- 💬 Comment section
- 🔗 Social sharing

### `/src/app/api/`

- 📧 Contact form submission
- 📊 Analytics tracking
- 💬 Comment CRUD
- 👍 Like/unlike

### `/docs/`

- 📚 Complete documentation
- 🚀 Setup guides
- 🔧 Technical references
- 🗂️ Archived troubleshooting

---

## Best Practices

### File Organization

✅ Group by feature, not by type
✅ Keep components near their usage
✅ Use index.js for main exports
✅ Archive old/debug files

### Naming

✅ Descriptive names
✅ Consistent conventions
✅ Avoid abbreviations
✅ Use prefixes (API*, ADMIN*)

### Documentation

✅ README in each major directory
✅ Inline comments for complex logic
✅ JSDoc for functions
✅ Update docs with code changes

---

## Quick Navigation

- **Start developing:** `npm run dev`
- **View docs:** Open `docs/README.md`
- **Admin dashboard:** http://localhost:3000/admin
- **Blog analytics:** http://localhost:3000/admin/blogs/analytics
- **API reference:** `API.md`

---

**Last Updated:** October 7, 2025  
**Version:** 1.0.0
