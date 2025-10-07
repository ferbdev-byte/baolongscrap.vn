# 🎯 Action Plan - Bảo Long Scrap Website

**Current Status:** 8.5/10 - Good, needs critical fixes before production

---

## 🔴 CRITICAL - Do NOW (Before Production)

### 1. Add GitHub Secrets (15 minutes)

**Status:** ❌ NOT DONE  
**Blocker:** Deployment failing

```bash
# Follow: DEPLOYMENT_ERROR_FIX.md
1. Go to: https://github.com/cuongvongocfe/baolongscrap.vn/settings/secrets/actions
2. Add all secrets from .env.local
3. Go to Vercel and add same env vars
4. Push to trigger redeploy
```

**Checklist:**

- [ ] NEXT_PUBLIC_SUPABASE_URL
- [ ] NEXT_PUBLIC_SUPABASE_ANON_KEY
- [ ] SUPABASE_SERVICE_ROLE_KEY
- [ ] RESEND_API_KEY
- [ ] EMAIL_FROM
- [ ] EMAIL_TO
- [ ] VERCEL_TOKEN
- [ ] VERCEL_ORG_ID
- [ ] VERCEL_PROJECT_ID

---

### 2. Implement Admin Authentication (2-3 hours)

**Status:** ❌ NOT DONE  
**Security Risk:** HIGH - Admin routes are PUBLIC!

**Current Issue:**

```
Anyone can access:
- /admin
- /admin/blogs
- /admin/blogs/analytics
- /admin/blogs/comments
```

**Implementation:**

#### Step A: Create Login Page

```javascript
// src/app/login/page.js
'use client';
import { useState } from 'react';
import { supabase } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  async function handleLogin(e) {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (!error) {
      router.push('/admin');
    }
  }

  return (
    <form onSubmit={handleLogin}>
      <input type="email" value={email} onChange={e => setEmail(e.target.value)} />
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <button type="submit">Login</button>
    </form>
  );
}
```

#### Step B: Protect Admin Routes

```javascript
// src/middleware.js - UPDATE
import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs';
import { NextResponse } from 'next/server';

export async function middleware(req) {
  const res = NextResponse.next();
  const supabase = createMiddlewareClient({ req, res });

  // Check auth for admin routes
  if (req.nextUrl.pathname.startsWith('/admin')) {
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
      return NextResponse.redirect(new URL('/login', req.url));
    }
  }

  return res;
}

export const config = {
  matcher: ['/admin/:path*'],
};
```

#### Step C: Add Logout Button

```javascript
// src/app/admin/layout.js - ADD
async function handleLogout() {
  await supabase.auth.signOut();
  router.push('/login');
}
```

**Testing:**

- [ ] Try to access /admin without login → Should redirect to /login
- [ ] Login with valid credentials → Should access admin
- [ ] Logout → Should redirect to homepage

---

### 3. Fix ESLint Warnings (30 minutes)

**Status:** ❌ NOT DONE  
**Impact:** SEO, Accessibility

#### Fix 1: Google Fonts Preconnect

```javascript
// src/app/layout.js
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
```

#### Fix 2: Image Alt Props

```javascript
// src/components/Shared/OptimizedImage.js
<Image alt={alt || title || 'Bảo Long Scrap - Waste Management'} {...otherProps} />
```

#### Fix 3: Convert img to Image

```javascript
// src/components/UltraLazyLoading.js
import Image from 'next/image';

// Replace all <img> with <Image />
<Image src={src} alt={alt} width={width} height={height} className={className} />;
```

**Verify:**

```bash
npm run lint
# Should have 0 warnings
```

---

## 🟡 HIGH PRIORITY - This Week

### 4. Optimize Performance (2-3 hours)

#### A. Dynamic Import Recharts

```javascript
// src/app/admin/blogs/analytics/page.js
import dynamic from 'next/dynamic';

const AnalyticsCharts = dynamic(() => import('./AnalyticsCharts'), {
  loading: () => <ChartsSkeleton />,
  ssr: false,
});

// Reduces bundle from 297KB to ~180KB
```

#### B. Compress Images

```bash
npm run perf:compress
```

#### C. Add PWA Support

```bash
npm install next-pwa
```

```javascript
// next.config.js
const withPWA = require('next-pwa')({
  dest: 'public',
  disable: process.env.NODE_ENV === 'development',
});

module.exports = withPWA({
  // existing config
});
```

---

### 5. Add Schema Markup (1 hour)

```javascript
// src/app/blogs/[slug]/page.js
export async function generateMetadata({ params }) {
  const post = await getPost(params.slug);

  return {
    // ... existing metadata

    // ADD THIS
    other: {
      'application/ld+json': JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title,
        image: post.image,
        datePublished: post.publishedAt,
        dateModified: post.updatedAt,
        author: {
          '@type': 'Organization',
          name: 'Bảo Long Scrap',
        },
        publisher: {
          '@type': 'Organization',
          name: 'Bảo Long Scrap',
          logo: {
            '@type': 'ImageObject',
            url: 'https://baolongscrap.vn/logo.png',
          },
        },
      }),
    },
  };
}
```

---

### 6. Add Error Tracking (30 minutes)

```bash
npm install @sentry/nextjs
npx @sentry/wizard@latest -i nextjs
```

```javascript
// sentry.client.config.js
import * as Sentry from '@sentry/nextjs';

Sentry.init({
  dsn: process.env.NEXT_PUBLIC_SENTRY_DSN,
  tracesSampleRate: 1.0,
  environment: process.env.NODE_ENV,
});
```

---

## 🟢 MEDIUM PRIORITY - Next Week

### 7. Write Tests (4-6 hours)

```bash
# Setup Jest & Testing Library
npm install -D jest @testing-library/react @testing-library/jest-dom
```

**Test Priority:**

1. Contact form validation
2. Blog search/filter
3. Comment submission
4. Admin moderation actions

---

### 8. Accessibility Audit (2-3 hours)

```bash
# Run Lighthouse
npm run build
npm run start
# Open Chrome DevTools → Lighthouse → Run audit
```

**Fix Items:**

- [ ] Color contrast ratios
- [ ] Keyboard navigation
- [ ] Screen reader labels
- [ ] Focus indicators

---

### 9. Add Analytics (1 hour)

Already have Google Analytics setup guide in:

- `docs/ANALYTICS_GUIDE.md`
- `docs/GOOGLE_ANALYTICS_SETUP.md`

Just need to:

1. Create GA4 property
2. Add tracking ID to env
3. Verify tracking works

---

## 🔵 LOW PRIORITY - Future

### 10. New Features

- [ ] Newsletter subscription
- [ ] User accounts
- [ ] Comment replies (nested)
- [ ] Dark mode
- [ ] Multi-language (i18n)

### 11. Upgrade Dependencies

- [ ] Next.js 14+
- [ ] Node.js 20 LTS
- [ ] React 19 (when stable)

---

## 📊 Progress Tracker

### Week 1 (Current)

- [ ] Add GitHub Secrets ⏰ 15m
- [ ] Implement admin auth ⏰ 2-3h
- [ ] Fix ESLint warnings ⏰ 30m
- [ ] Test deployment ⏰ 15m

**Total Time:** ~4 hours

### Week 2

- [ ] Optimize performance ⏰ 2-3h
- [ ] Add schema markup ⏰ 1h
- [ ] Add error tracking ⏰ 30m

**Total Time:** ~4 hours

### Week 3

- [ ] Write tests ⏰ 4-6h
- [ ] Accessibility audit ⏰ 2-3h
- [ ] Add analytics ⏰ 1h

**Total Time:** ~8 hours

---

## ✅ Definition of Done

### Critical (Must Have Before Production)

- [x] Website builds successfully
- [ ] Deployment working on Vercel
- [ ] Admin authentication implemented
- [ ] All ESLint errors fixed
- [ ] Security audit passed
- [ ] Basic SEO implemented

### Production Ready Checklist

- [ ] All critical items done
- [ ] Performance score > 80 (Lighthouse)
- [ ] SEO score > 90 (Lighthouse)
- [ ] Accessibility score > 90 (Lighthouse)
- [ ] Error tracking enabled
- [ ] Analytics tracking working
- [ ] Contact form working
- [ ] Admin dashboard functional
- [ ] All tests passing (when added)

---

## 🚀 Quick Start

**To start working on fixes:**

```bash
# 1. Fix deployment first
Follow: DEPLOYMENT_ERROR_FIX.md

# 2. Fix ESLint warnings
npm run lint:fix

# 3. Test build
npm run build

# 4. Start dev server
npm run dev

# 5. Implement admin auth
# See Step 2 above

# 6. Test everything
# Check all features work

# 7. Deploy
git add -A
git commit -m "fix: implement critical security and deployment fixes"
git push
```

---

## 📞 Help & Resources

**Documentation:**

- Full review: `docs/COMPREHENSIVE_WEBSITE_REVIEW.md`
- Deployment: `DEPLOYMENT_ERROR_FIX.md`
- Admin setup: `docs/ADMIN_SETUP.md`
- Security: `docs/SECURITY_SETUP.md`

**Quick Commands:**

```bash
npm run dev          # Start dev server
npm run build        # Test build
npm run lint         # Check errors
npm run lint:fix     # Fix errors
npm run format       # Format code
```

---

**Last Updated:** October 7, 2025  
**Status:** Action plan ready - Start with CRITICAL items!
