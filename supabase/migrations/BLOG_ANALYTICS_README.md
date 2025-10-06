# Blog Analytics System - Setup Guide

## 📊 Overview

This migration creates a complete blog analytics system with:

- **View Tracking**: Total views and unique views per blog
- **Like System**: Users can like blog posts
- **Comment System**: Nested comments with moderation
- **Real-time Updates**: Automatic counters via database triggers

## 🗄️ Database Tables

### 1. `blog_analytics`

Summary table for each blog post:

```sql
- id: UUID (Primary Key)
- slug: TEXT (Unique, blog identifier)
- title: TEXT
- total_views: INTEGER
- unique_views: INTEGER
- total_likes: INTEGER
- total_comments: INTEGER
- created_at, updated_at: TIMESTAMP
```

### 2. `blog_views_log`

Detailed view tracking:

```sql
- id: UUID
- blog_slug: TEXT
- user_id: UUID (optional, for authenticated users)
- session_id: TEXT (for anonymous users)
- ip_address, user_agent, referrer: TEXT
- viewed_at: TIMESTAMP
```

### 3. `blog_likes`

Track who liked which posts:

```sql
- id: UUID
- blog_slug: TEXT
- user_id: UUID (optional)
- session_id: TEXT
- created_at: TIMESTAMP
- UNIQUE constraint on (blog_slug, user_id)
```

### 4. `blog_comments`

Comment system with nesting:

```sql
- id: UUID
- blog_slug: TEXT
- user_id: UUID (optional)
- author_name, author_email, author_avatar: TEXT
- content: TEXT
- parent_id: UUID (for replies)
- is_approved: BOOLEAN (moderation)
- likes_count: INTEGER
- created_at, updated_at: TIMESTAMP
```

### 5. `comment_likes`

Track comment likes:

```sql
- id: UUID
- comment_id: UUID
- user_id: UUID (optional)
- session_id: TEXT
- created_at: TIMESTAMP
```

## 🔐 Security (RLS Policies)

### Read Access

- ✅ Everyone can read analytics, likes, and approved comments
- ✅ Users can see their own unapproved comments
- ✅ Service role has full access for admin dashboard

### Write Access

- ✅ Anyone can track views, add likes, and submit comments
- ✅ Users can edit/delete their own comments and likes
- ✅ Admin (service role) can moderate all comments

## 🚀 Installation

### Option 1: Supabase Dashboard

1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Select your project
3. Go to **SQL Editor**
4. Create a new query
5. Copy the contents of `002_create_blog_analytics_tables.sql`
6. Click **Run**

### Option 2: Supabase CLI

```bash
# Make sure you're logged in
supabase login

# Link your project
supabase link --project-ref your-project-ref

# Run migration
supabase db push
```

### Option 3: Manual SQL Execution

```bash
# From your project root
psql your-database-url < supabase/migrations/002_create_blog_analytics_tables.sql
```

## 🧪 Testing the Setup

After running the migration, test with these queries:

### 1. Check tables were created

```sql
SELECT table_name
FROM information_schema.tables
WHERE table_schema = 'public'
AND table_name LIKE 'blog_%' OR table_name LIKE 'comment_%';
```

### 2. Check RLS policies

```sql
SELECT tablename, policyname
FROM pg_policies
WHERE schemaname = 'public'
AND tablename LIKE 'blog_%';
```

### 3. Insert test data

```sql
-- Add a test blog analytics entry
INSERT INTO blog_analytics (slug, title)
VALUES ('test-blog', 'Test Blog Post');

-- Simulate a view
INSERT INTO blog_views_log (blog_slug, session_id)
VALUES ('test-blog', 'test-session-123');

-- Check if counter was updated
SELECT * FROM blog_analytics WHERE slug = 'test-blog';
```

## 📈 Automatic Triggers

The migration includes triggers that automatically:

1. **Update `total_views`** when a new view is logged
2. **Update `total_likes`** when likes are added/removed
3. **Update `total_comments`** when comments are added/removed
4. **Update `likes_count`** on comments when comment_likes change
5. **Update `updated_at`** timestamps automatically

## 🔧 API Integration

Next steps after migration:

1. **Create API routes** (Phase 2):
   - `POST /api/blogs/[slug]/view` - Track views
   - `POST /api/blogs/[slug]/like` - Toggle likes
   - `GET /api/blogs/[slug]/analytics` - Get stats
   - `POST /api/blogs/[slug]/comments` - Add comments
   - `GET /api/blogs/[slug]/comments` - Get comments

2. **Update blog pages** (Phase 3):
   - Add view counter component
   - Add like button component
   - Add comment section component

3. **Update admin dashboard** (Phase 5):
   - Show analytics charts
   - Comment moderation interface
   - Top posts by views/likes

## 🐛 Troubleshooting

### Error: "relation already exists"

The tables already exist. Either:

- Drop them first: `DROP TABLE IF EXISTS blog_analytics CASCADE;`
- Or skip this migration if already applied

### Error: "permission denied"

Make sure you're using a role with sufficient permissions:

```sql
-- Check your role
SELECT current_user, session_user;

-- If needed, grant permissions
GRANT ALL ON ALL TABLES IN SCHEMA public TO your_role;
```

### RLS blocking requests

Check RLS policies are correctly applied:

```sql
-- Disable RLS temporarily for testing (NOT for production!)
ALTER TABLE blog_analytics DISABLE ROW LEVEL SECURITY;

-- Re-enable after testing
ALTER TABLE blog_analytics ENABLE ROW LEVEL SECURITY;
```

## 📊 Performance Optimization

The migration includes indexes on:

- `blog_slug` for fast lookups
- `user_id` and `session_id` for user-specific queries
- `created_at` for time-based queries
- `total_views`, `total_likes` for sorting/ranking

## 🔄 Next Steps

After successful migration:

1. ✅ Run the migration
2. ⏭️ Phase 2: Create API routes
3. ⏭️ Phase 3: Update blog UI components
4. ⏭️ Phase 4: Build comment system
5. ⏭️ Phase 5: Update admin dashboard

## 📝 Notes

- **Anonymous users** are tracked via `session_id` (generated client-side)
- **Authenticated users** use `user_id` from Supabase Auth
- **Comments require moderation** by default (`is_approved = false`)
- **All timestamps** are in UTC with timezone

## 🆘 Support

If you encounter issues:

1. Check Supabase logs in Dashboard > Logs
2. Verify environment variables in `.env.local`
3. Ensure service role key is set for admin operations
4. Check browser console for API errors

---

**Created:** 2025-10-07  
**Version:** 1.0.0  
**Next Migration:** 003_create_blog_full_text_search.sql (Phase 7)
