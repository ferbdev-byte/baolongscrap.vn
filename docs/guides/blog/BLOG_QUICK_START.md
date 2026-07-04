# 🚀 Blog Analytics System - Quick Start Guide

## 📌 Tổng quan

Hệ thống blog đã được nâng cấp với các tính năng:

- ✅ View tracking (lượt xem tự động)
- ✅ Like button (người dùng có thể like bài viết)
- ✅ Comment system (bình luận có replies, moderation)
- ✅ Admin dashboard (analytics, charts, comment moderation)
- ✅ SEO (sitemap.xml, RSS feed)
- ✅ Advanced search & filter

## 🗄️ Setup Database

### Bước 1: Run Migration trong Supabase

1. Truy cập https://app.supabase.com
2. Chọn project `baolongscrap.vn`
3. Vào **SQL Editor**
4. Tạo query mới
5. Copy nội dung file `supabase/migrations/002_create_blog_analytics_tables.sql`
6. Click **Run** ✅

### Bước 2: (Optional) Run Full-Text Search Migration

1. Trong SQL Editor, tạo query mới
2. Copy nội dung file `supabase/migrations/003_create_blog_full_text_search.sql`
3. Click **Run**

### Bước 3: Verify Tables

Vào **Table Editor** và kiểm tra các bảng sau đã được tạo:

- ✅ `blog_analytics`
- ✅ `blog_views_log`
- ✅ `blog_likes`
- ✅ `blog_comments`
- ✅ `comment_likes`

## 🔐 Environment Variables

Đảm bảo file `.env.local` có đầy đủ:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://qyoojspfuwbjsebmqciv.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key  # QUAN TRỌNG!

# Email (EmailJS hoặc Resend)
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

⚠️ **LƯU Ý:** `SUPABASE_SERVICE_ROLE_KEY` cần thiết cho API routes hoạt động đúng!

## 🏃 Run Development

```bash
npm run dev
```

Mở browser: http://localhost:3000

## 🧪 Testing Features

### 1. Test View Counter

1. Vào bất kỳ bài blog: `/blogs/[slug]`
2. View counter sẽ tự động tăng
3. Reload trang sau 30 phút để view tăng thêm (có throttle)
4. Kiểm tra trong Supabase:
   ```sql
   SELECT * FROM blog_analytics;
   SELECT * FROM blog_views_log;
   ```

### 2. Test Like Button

1. Click nút ❤️ Like
2. Số like tăng và nút đổi màu
3. Click lại để unlike
4. Kiểm tra trong Supabase:
   ```sql
   SELECT * FROM blog_likes;
   SELECT * FROM blog_analytics;
   ```

### 3. Test Comment System

1. Scroll xuống cuối bài blog
2. Điền form: Tên, Email, Nội dung
3. Click "Gửi bình luận"
4. Sẽ hiện thông báo "Bình luận cần được duyệt"
5. Kiểm tra trong Supabase:
   ```sql
   SELECT * FROM blog_comments;
   ```
   → `is_approved` sẽ là `false`

### 4. Test Admin Dashboard

#### Analytics Dashboard

1. Vào `/admin/blogs/analytics`
2. Xem:
   - Total stats (views, likes, comments)
   - Bar chart (Top 10 posts)
   - Pie chart (Top 5 by views)
   - Sortable table

#### Comment Moderation

1. Vào `/admin/blogs/comments`
2. Xem danh sách comments chờ duyệt
3. Click "Duyệt" để approve
4. Comment sẽ hiển thị trên blog
5. Có thể "Ẩn" hoặc "Xóa"

### 5. Test SEO

#### Sitemap

- Truy cập: http://localhost:3000/sitemap.xml
- Xem danh sách tất cả pages và blogs

#### RSS Feed

- Truy cập: http://localhost:3000/rss.xml
- Xem RSS feed với tất cả bài blog

### 6. Test Search & Filter

1. Vào `/blog`
2. Sử dụng search box
3. Filter theo tags
4. Filter theo date range
5. Sort theo views/title

## 📊 Database Schema Reference

### blog_analytics

```
slug            TEXT UNIQUE     - Blog identifier
title           TEXT            - Blog title
total_views     INTEGER         - Total view count
unique_views    INTEGER         - Unique visitor count
total_likes     INTEGER         - Total likes
total_comments  INTEGER         - Total approved comments
```

### blog_views_log

```
blog_slug       TEXT            - Which blog
user_id         UUID            - Authenticated user (nullable)
session_id      TEXT            - Anonymous session (nullable)
ip_address      TEXT            - Visitor IP
user_agent      TEXT            - Browser info
referrer        TEXT            - Where they came from
viewed_at       TIMESTAMP       - When viewed
```

### blog_likes

```
blog_slug       TEXT            - Which blog
user_id         UUID            - Who liked (nullable)
session_id      TEXT            - Session ID (nullable)
UNIQUE(blog_slug, user_id)
UNIQUE(blog_slug, session_id)
```

### blog_comments

```
blog_slug       TEXT            - Which blog
author_name     TEXT            - Commenter name
author_email    TEXT            - Commenter email
content         TEXT            - Comment text
parent_id       UUID            - Reply to (nullable)
is_approved     BOOLEAN         - Moderation status
likes_count     INTEGER         - Comment likes
```

## 🔧 Troubleshooting

### View counter không tăng?

**Kiểm tra:**

1. Migration đã chạy chưa?
2. `SUPABASE_SERVICE_ROLE_KEY` có trong `.env.local`?
3. Browser console có lỗi không?
4. Đợi 30 phút giữa các lần view (có throttling)

**Debug:**

```sql
-- Check if analytics row exists
SELECT * FROM blog_analytics WHERE slug = 'your-blog-slug';

-- Check view logs
SELECT * FROM blog_views_log WHERE blog_slug = 'your-blog-slug';
```

### Like button không hoạt động?

**Kiểm tra:**

1. Browser console có lỗi?
2. `blog_likes` table có data?
3. RLS policies có đúng?

**Debug:**

```sql
-- Check RLS policies
SELECT * FROM pg_policies WHERE tablename = 'blog_likes';

-- Check likes
SELECT * FROM blog_likes WHERE blog_slug = 'your-blog-slug';
```

### Comments không hiện?

**Lý do:** Comment cần được approve trước!

**Giải pháp:**

1. Vào `/admin/blogs/comments`
2. Click "Duyệt" cho comment
3. Reload blog page

**Debug:**

```sql
-- Check comments
SELECT * FROM blog_comments WHERE blog_slug = 'your-blog-slug';

-- Approve all comments (testing only!)
UPDATE blog_comments SET is_approved = true;
```

### Admin dashboard không có data?

**Kiểm tra:**

1. Đã track views chưa? (vào blog posts trước)
2. Migration đã chạy?
3. Supabase client connected?

**Debug:**

```sql
-- Check if any data exists
SELECT COUNT(*) FROM blog_analytics;
SELECT COUNT(*) FROM blog_views_log;
SELECT COUNT(*) FROM blog_comments;
```

## 🚀 Deployment

### Build Production

```bash
npm run build
```

### Vercel Deployment

1. Push code lên GitHub
2. Import project vào Vercel
3. Set environment variables:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - Các keys khác...
4. Deploy!

### Post-Deployment Checklist

- [ ] Run migration trong Supabase production
- [ ] Test view tracking
- [ ] Test like button
- [ ] Test comments
- [ ] Test admin dashboard
- [ ] Check sitemap.xml
- [ ] Check rss.xml
- [ ] Test on mobile

## 📝 API Endpoints

```
POST   /api/blogs/[slug]/view              - Track view
GET    /api/blogs/[slug]/view              - Get views
POST   /api/blogs/[slug]/like              - Toggle like
GET    /api/blogs/[slug]/like              - Get like status
GET    /api/blogs/[slug]/analytics         - Get full analytics
PUT    /api/blogs/[slug]/analytics         - Update metadata
GET    /api/blogs/[slug]/comments          - Get comments
POST   /api/blogs/[slug]/comments          - Add comment
PATCH  /api/blogs/[slug]/comments          - Update/moderate
DELETE /api/blogs/[slug]/comments          - Delete comment
POST   /api/blogs/[slug]/comments/[id]/like - Toggle comment like
```

## 📚 Documentation

Xem thêm:

- `docs/BLOG_SYSTEM_DOCUMENTATION.md` - Chi tiết đầy đủ
- `supabase/migrations/BLOG_ANALYTICS_README.md` - Database docs

## 🎯 Features Summary

| Feature            | Status | Description                      |
| ------------------ | ------ | -------------------------------- |
| View Tracking      | ✅     | Auto-track với throttling 30 min |
| Like System        | ✅     | Toggle like cho blog posts       |
| Comments           | ✅     | Nested replies, moderation       |
| Comment Likes      | ✅     | Like individual comments         |
| Admin Analytics    | ✅     | Charts, stats, rankings          |
| Comment Moderation | ✅     | Approve/reject/delete            |
| SEO Sitemap        | ✅     | Dynamic XML sitemap              |
| RSS Feed           | ✅     | Full RSS 2.0 feed                |
| Search             | ✅     | Full-text search (Supabase)      |
| Filters            | ✅     | Tags, date range, sort           |
| Share Buttons      | ✅     | FB, Twitter, LinkedIn, Zalo      |

## 🤝 Team Workflow

### Adding New Blog Post

1. Tạo folder mới trong `content/`
2. Tạo `index.mdx` với frontmatter
3. Build → Blog auto-generated
4. View count sẽ tự động track khi có người xem

### Moderating Comments

1. Vào `/admin/blogs/comments`
2. Xem pending comments
3. Approve hoặc reject
4. Delete nếu spam

### Viewing Analytics

1. Vào `/admin/blogs/analytics`
2. Xem top posts, trends
3. Export data nếu cần (TODO)

## 🔮 Future Enhancements

- [ ] Email notifications cho comments mới
- [ ] Social login (Google, FB)
- [ ] Advanced analytics (traffic sources)
- [ ] AI spam detection
- [ ] Comment reactions (😂😍🔥)
- [ ] Export analytics to CSV
- [ ] Real-time notifications
- [ ] Comment threading improvements

## 📞 Support

Nếu gặp vấn đề:

1. Check browser console
2. Check Supabase logs
3. Verify RLS policies
4. Check environment variables

---

**Created:** October 7, 2025  
**Version:** 1.0.0  
**Status:** ✅ Production Ready

Happy coding! 🚀
