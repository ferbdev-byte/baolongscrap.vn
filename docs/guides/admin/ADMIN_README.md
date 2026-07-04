# 🔐 Admin Dashboard - Complete Guide

## 📋 Table of Contents

- [Quick Start](#-quick-start)
- [Admin Credentials](#-admin-credentials)
- [Features](#-features)
- [Routes](#-routes)
- [Security](#-security)
- [Documentation](#-documentation)

---

## 🚀 Quick Start

### Step 1: Tạo Admin User

**Option A: Script tự động (Default password)**

```bash
npm run admin:create
```

**Option B: Script interactive (Tự nhập thông tin)**

```bash
npm run admin:create-interactive
```

**Option C: Supabase Dashboard (Khuyến nghị cho Production)**

1. https://app.supabase.com/ → Your Project
2. Authentication → Users → "Add user"
3. Enter email & password
4. ✅ Enable "Auto Confirm User"

### Step 2: Login

**Local:** http://localhost:3000/admin/login  
**Production:** https://baolongscrap.vn/admin/login

**Default credentials (nếu dùng script tự động):**

```
Email: admin@baolongscrap.vn
Password: BaoLong@2025!Admin
```

⚠️ **LƯU Ý:** Đổi password ngay sau lần đăng nhập đầu tiên!

---

## 🔑 Admin Credentials

### Production Credentials (TỰ TẠO)

Bạn cần tự tạo admin user với thông tin:

- **Email:** admin@baolongscrap.vn (hoặc email của bạn)
- **Password:** [Tạo password mạnh]

### Password Requirements

- ✅ Tối thiểu 8 ký tự
- ✅ 1 chữ hoa
- ✅ 1 chữ thường
- ✅ 1 số
- ✅ 1 ký tự đặc biệt (khuyến nghị)

**Password examples:**

```
BaoLong@2025!Admin
Admin$BLS_SecurePass
BLS#Admin2025!
```

---

## ✨ Features

### ✅ Đã hoàn thành:

#### 1. Authentication & Security

- [x] Login page với Supabase Auth
- [x] Protected routes middleware
- [x] Session management
- [x] Auto redirect logic
- [x] Logout functionality

#### 2. Admin Layout

- [x] Responsive sidebar navigation
- [x] Glass effect design matching website
- [x] User profile dropdown
- [x] Mobile menu
- [x] Gradient backgrounds
- [x] Animated floating orbs

#### 3. Dashboard Overview

- [x] Stats cards (Visitors, Blogs, Contacts, Conversion)
- [x] Trend indicators
- [x] Quick actions
- [x] Recent activities feed
- [x] Responsive grid layout

### 🚧 Đang phát triển:

#### 4. Blog Management (In Progress)

- [ ] List all blog posts
- [ ] Create new post
- [ ] Edit existing post
- [ ] Delete post
- [ ] Draft management
- [ ] Category management
- [ ] Image upload
- [ ] Rich text editor

#### 5. Contact Messages

- [ ] View all messages
- [ ] Mark read/unread
- [ ] Reply functionality
- [ ] Search & filter
- [ ] Export to CSV

#### 6. Analytics Dashboard

- [ ] GA4 integration
- [ ] Pageviews chart
- [ ] Events tracking
- [ ] Conversion funnel
- [ ] Real-time visitors

#### 7. Settings

- [ ] Admin profile
- [ ] Change password
- [ ] User management
- [ ] Site configuration
- [ ] Role management

---

## 🗺️ Routes

### Public Routes

- `/admin/login` - Login page

### Protected Routes (Requires authentication)

- `/admin` - Dashboard homepage
- `/admin/blogs` - Blog management (Coming soon)
- `/admin/contacts` - Contact messages (Coming soon)
- `/admin/analytics` - Analytics dashboard (Coming soon)
- `/admin/settings` - Settings (Coming soon)

---

## 🛡️ Security

### Authentication

- **Provider:** Supabase Auth
- **Type:** Email/Password
- **Session:** JWT-based
- **Protection:** Middleware-based route protection

### Best Practices

#### 1. Password Security

```bash
# Strong password example
BaoLong@2025!Admin#Secure

# Weak passwords (DON'T USE)
admin123
password
baolongscrap
```

#### 2. Environment Variables

```env
# .env.local (NEVER commit this file)
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

#### 3. Database Security (RLS)

```sql
-- Enable Row Level Security
ALTER TABLE blogs ENABLE ROW LEVEL SECURITY;

-- Admin full access
CREATE POLICY "Admin full access"
ON blogs FOR ALL
TO authenticated
USING (true);
```

#### 4. Session Management

- Sessions auto-refresh
- Logout clears all cookies
- Middleware checks on every request

### Security Checklist

- [x] Environment variables secured
- [x] Protected routes with middleware
- [x] Supabase RLS enabled
- [x] Password validation
- [ ] 2FA (Optional - Setup in Supabase)
- [ ] Rate limiting on login
- [ ] Audit logging

---

## 📚 Documentation

### Setup Guides

- **Quick Start:** [ADMIN_QUICKSTART.md](./ADMIN_QUICKSTART.md)
- **Full Setup:** [ADMIN_SETUP.md](./ADMIN_SETUP.md)

### API Documentation

- **Supabase Auth:** https://supabase.com/docs/guides/auth
- **Next.js Middleware:** https://nextjs.org/docs/app/building-your-application/routing/middleware

### Video Tutorials

- [ ] Admin login demo
- [ ] Creating admin user
- [ ] Dashboard overview
- [ ] Blog management

---

## 🐛 Troubleshooting

### Cannot Login

**Problem:** "Invalid login credentials"

**Solutions:**

1. Check email & password
2. Verify user exists in Supabase Dashboard
3. Check user is confirmed (email_confirmed_at is set)
4. Clear cookies and cache
5. Try password reset

### Redirect Loop

**Problem:** Continuously redirecting between /admin and /admin/login

**Solutions:**

1. Clear all cookies
2. Logout completely
3. Restart dev server
4. Check middleware configuration

### Session Expired

**Problem:** Auto-logout after short time

**Solutions:**

1. Check Supabase JWT expiration settings
2. Verify session refresh is working
3. Check browser console for errors

### Build Errors

**Problem:** Build fails with Supabase errors

**Solutions:**

1. Verify all environment variables are set
2. Check Supabase client configuration
3. Ensure @supabase/ssr is installed
4. Run `npm install` again

---

## 🎯 Roadmap

### Phase 1: Foundation ✅

- [x] Authentication
- [x] Protected routes
- [x] Admin layout
- [x] Dashboard overview

### Phase 2: Content Management 🚧

- [ ] Blog CRUD
- [ ] Contact management
- [ ] File uploads

### Phase 3: Analytics 📊

- [ ] GA4 integration
- [ ] Custom reports
- [ ] Real-time stats

### Phase 4: Advanced Features 🚀

- [ ] User roles
- [ ] Permissions
- [ ] Audit logs
- [ ] Notifications

---

## 📞 Support

### Getting Help

- **Documentation:** Check docs/ folder
- **Supabase Support:** https://supabase.com/support
- **Next.js Docs:** https://nextjs.org/docs

### Common Issues

1. Login problems → Check Supabase Dashboard
2. Build errors → Verify environment variables
3. Session issues → Clear cookies
4. UI problems → Check browser console

---

## 🎨 Design System

Admin dashboard follows website's design:

- **Colors:** Blue (#3B82F6), Purple (#A855F7), Cyan (#06B6D4)
- **Effects:** Glass morphism, Gradients, Animations
- **Typography:** Inter font family
- **Spacing:** Consistent with main website
- **Responsive:** Mobile-first approach

---

**Version:** 1.0.0  
**Last Updated:** October 7, 2025  
**Status:** ✅ Phase 1 & 2 Complete | 🚧 Phase 3 In Progress
