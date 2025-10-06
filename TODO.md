# 📋 TODO LIST - Bảo Long Scrap Website

**Ngày tạo:** 06/10/2025  
**Dự án:** baolongscrap.vn  
**Repository:** https://github.com/cuongvongocfe/baolongscrap.vn

---

## 🔴 CRITICAL - Cần làm ngay (Priority 1)

### 1. ✉️ Setup Email Service cho Contact Form
**Status:** ❌ Chưa làm  
**Deadline:** Tuần 1  
**Estimated Time:** 1-2 ngày

**Vấn đề hiện tại:**
- Contact form chỉ console.log(), không gửi email thực sự
- Khách hàng liên hệ nhưng không nhận được phản hồi

**Cần làm:**
- [ ] Chọn email service provider:
  - Option 1: **Resend** (Recommended - 100 emails/day free)
  - Option 2: **SendGrid** (100 emails/day free)
  - Option 3: **AWS SES** (Rẻ nhưng phức tạp)
- [ ] Tạo account và lấy API key
- [ ] Cập nhật `.env.local`:
  ```env
  RESEND_API_KEY=re_xxxxx
  EMAIL_FROM=no-reply@baolongscrap.vn
  EMAIL_TO=info@baolongscrap.vn
  ```
- [ ] Sửa file `src/app/api/contact/route.js`:
  ```javascript
  import { Resend } from 'resend';
  
  const resend = new Resend(process.env.RESEND_API_KEY);
  
  export async function POST(request) {
    const { name, email, phone, service, message } = await request.json();
    
    // Validate
    if (!name || !email || !message) {
      return NextResponse.json({error: 'Missing required fields'}, {status: 400});
    }
    
    // Send email
    const { data, error } = await resend.emails.send({
      from: 'Bảo Long Scrap <no-reply@baolongscrap.vn>',
      to: ['info@baolongscrap.vn'],
      subject: `Liên hệ từ ${name} - ${service || 'Tư vấn chung'}`,
      html: `
        <h2>Liên hệ mới từ website</h2>
        <p><strong>Họ tên:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Số điện thoại:</strong> ${phone || 'Không cung cấp'}</p>
        <p><strong>Dịch vụ quan tâm:</strong> ${service || 'Tư vấn chung'}</p>
        <p><strong>Nội dung:</strong></p>
        <p>${message}</p>
      `
    });
    
    if (error) {
      console.error('Email error:', error);
      return NextResponse.json({error: 'Failed to send email'}, {status: 500});
    }
    
    // Save to database (sau khi setup database)
    // await supabase.from('contacts').insert({...});
    
    return NextResponse.json({success: true});
  }
  ```
- [ ] Test contact form
- [ ] Setup email templates (nếu cần đẹp hơn)

**Dependencies:**
```bash
npm install resend
```

---

### 2. 📊 Setup Supabase Database Schema
**Status:** ❌ Chưa làm  
**Deadline:** Tuần 1  
**Estimated Time:** 2-3 ngày

**Vấn đề hiện tại:**
- Chỉ có connection config, chưa có database schema
- Không lưu được contact submissions
- Không track được blog views/likes

**Cần làm:**
- [ ] Login vào Supabase Dashboard
- [ ] Tạo các tables:

```sql
-- 1. Contact Submissions Table
CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  service TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Index for faster queries
CREATE INDEX idx_contacts_created_at ON contacts(created_at DESC);
CREATE INDEX idx_contacts_status ON contacts(status);

-- 2. Blog Post Views & Engagement
CREATE TABLE post_analytics (
  post_slug TEXT PRIMARY KEY,
  views INTEGER DEFAULT 0,
  likes INTEGER DEFAULT 0,
  shares INTEGER DEFAULT 0,
  last_viewed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Newsletter Subscribers
CREATE TABLE subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  status TEXT DEFAULT 'active', -- active, unsubscribed
  subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  unsubscribed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_subscribers_email ON subscribers(email);
CREATE INDEX idx_subscribers_status ON subscribers(status);

-- 4. Contact Views Log (Analytics)
CREATE TABLE page_views (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  page_path TEXT NOT NULL,
  ip_address TEXT,
  user_agent TEXT,
  referrer TEXT,
  viewed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_page_views_path ON page_views(page_path);
CREATE INDEX idx_page_views_date ON page_views(viewed_at DESC);

-- 5. Service Requests (Optional - nếu cần track chi tiết hơn)
CREATE TABLE service_requests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  contact_id UUID REFERENCES contacts(id),
  service_type TEXT NOT NULL,
  location TEXT,
  estimated_volume TEXT,
  preferred_date DATE,
  status TEXT DEFAULT 'pending', -- pending, confirmed, completed, cancelled
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

- [ ] Setup Row Level Security (RLS):
```sql
-- Enable RLS
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE page_views ENABLE ROW LEVEL SECURITY;

-- Allow public inserts (for contact form)
CREATE POLICY "Allow public insert contacts" 
  ON contacts FOR INSERT 
  WITH CHECK (true);

-- Only authenticated users can read (for admin)
CREATE POLICY "Allow authenticated read contacts" 
  ON contacts FOR SELECT 
  USING (auth.role() = 'authenticated');
```

- [ ] Cập nhật API routes để lưu vào database:
```javascript
// src/app/api/contact/route.js
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY // Server-side key
);

// Sau khi send email thành công
const { data, error } = await supabase
  .from('contacts')
  .insert([
    {
      name,
      email,
      phone,
      service,
      message,
      status: 'new'
    }
  ])
  .select();
```

- [ ] Tạo API endpoint để track blog views:
```javascript
// src/app/api/analytics/view/route.js
export async function POST(request) {
  const { postSlug } = await request.json();
  
  const { data, error } = await supabase
    .rpc('increment_post_views', { slug: postSlug });
    
  return NextResponse.json({ success: !error });
}
```

- [ ] Test tất cả database operations

**Dependencies:**
```bash
npm install @supabase/supabase-js
```

---

### 3. 🐛 Setup Error Monitoring (Sentry)
**Status:** ❌ Chưa làm  
**Deadline:** Tuần 1-2  
**Estimated Time:** 1 ngày

**Vấn đề hiện tại:**
- Không biết khi website bị lỗi trên production
- Chỉ có console.log để debug
- Khó track performance issues

**Cần làm:**
- [ ] Tạo account tại [sentry.io](https://sentry.io) (Free tier đủ dùng)
- [ ] Run setup wizard:
```bash
npx @sentry/wizard@latest -i nextjs
```
- [ ] Wizard sẽ tạo tự động:
  - `sentry.client.config.js`
  - `sentry.server.config.js`
  - `sentry.edge.config.js`
  - Cập nhật `next.config.js`
- [ ] Thêm vào `.env.local`:
```env
NEXT_PUBLIC_SENTRY_DSN=https://xxxxx@xxxxx.ingest.sentry.io/xxxxx
SENTRY_ORG=your-org
SENTRY_PROJECT=baolongscrap
SENTRY_AUTH_TOKEN=xxxxx
```
- [ ] Tạo custom error boundary:
```javascript
// src/components/ErrorBoundary.js
'use client';
import * as Sentry from '@sentry/nextjs';
import { useEffect } from 'react';

export default function ErrorBoundary({ error, reset }) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">Có lỗi xảy ra</h2>
        <p className="text-gray-600 mb-4">Chúng tôi đã ghi nhận lỗi này.</p>
        <button 
          onClick={reset}
          className="bg-primary text-white px-6 py-2 rounded-lg"
        >
          Thử lại
        </button>
      </div>
    </div>
  );
}
```
- [ ] Thêm error tracking cho API routes
- [ ] Setup performance monitoring
- [ ] Test bằng cách tạo lỗi cố ý
- [ ] Configure alerts (email khi có lỗi critical)

**Dependencies:**
```bash
npm install @sentry/nextjs
```

---

### 4. 🚀 Setup CI/CD Pipeline (GitHub Actions)
**Status:** ❌ Chưa làm  
**Deadline:** Tuần 2  
**Estimated Time:** 1 tuần

**Vấn đề hiện tại:**
- Deploy thủ công, tốn thời gian
- Không có auto-testing trước khi deploy
- Dễ deploy code lỗi lên production

**Cần làm:**
- [ ] Tạo folder `.github/workflows/`
- [ ] Tạo file `ci.yml` (Auto test & build):
```yaml
name: CI

on:
  pull_request:
    branches: [master, main]
  push:
    branches: [master, main]

jobs:
  lint-and-build:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run ESLint
        run: npm run lint
      
      - name: Build project
        run: npm run build
        env:
          NEXT_PUBLIC_SUPABASE_URL: ${{ secrets.NEXT_PUBLIC_SUPABASE_URL }}
          NEXT_PUBLIC_SUPABASE_ANON_KEY: ${{ secrets.NEXT_PUBLIC_SUPABASE_ANON_KEY }}
      
      - name: Upload build artifacts
        uses: actions/upload-artifact@v3
        with:
          name: build
          path: .next
```

- [ ] Tạo file `deploy.yml` (Auto deploy to Vercel):
```yaml
name: Deploy to Vercel

on:
  push:
    branches: [master, main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
```

- [ ] Tạo file `lighthouse.yml` (Performance check):
```yaml
name: Lighthouse CI

on:
  pull_request:
    branches: [master, main]

jobs:
  lighthouse:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      
      - name: Install dependencies
        run: npm ci
      
      - name: Build
        run: npm run build
      
      - name: Run Lighthouse
        uses: treosh/lighthouse-ci-action@v9
        with:
          urls: |
            https://baolongscrap.vn
            https://baolongscrap.vn/blog
          uploadArtifacts: true
          temporaryPublicStorage: true
```

- [ ] Setup GitHub Secrets trong repo settings:
  - `VERCEL_TOKEN`
  - `VERCEL_ORG_ID`
  - `VERCEL_PROJECT_ID`
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `RESEND_API_KEY`
  - `SENTRY_AUTH_TOKEN`

- [ ] Tạo file `security.yml` (Security scanning):
```yaml
name: Security Scan

on:
  schedule:
    - cron: '0 0 * * 1' # Every Monday
  push:
    branches: [master, main]

jobs:
  security:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Run npm audit
        run: npm audit --audit-level=moderate
      
      - name: Run Snyk Security Scan
        uses: snyk/actions/node@master
        env:
          SNYK_TOKEN: ${{ secrets.SNYK_TOKEN }}
```

- [ ] Test workflows bằng cách push code

**Benefits:**
- ✅ Auto test trước khi merge PR
- ✅ Auto deploy khi push to master
- ✅ Performance checks với Lighthouse
- ✅ Security scanning weekly
- ✅ Build artifacts backup

---

## 🟡 IMPORTANT - Nên làm (Priority 2)

### 5. 🛡️ Add Rate Limiting
**Status:** ❌ Chưa làm  
**Deadline:** Tuần 3  
**Estimated Time:** 1 ngày

**Vấn đề:**
- API không có giới hạn requests
- Dễ bị spam contact form
- Dễ bị DDoS

**Cần làm:**
- [ ] Chọn rate limiting solution:
  - Option 1: **Upstash Redis** (Recommended - Free tier 10k requests/day)
  - Option 2: **Vercel Edge Config** (Nếu dùng Vercel)
- [ ] Install dependencies:
```bash
npm install @upstash/ratelimit @upstash/redis
```
- [ ] Tạo Upstash Redis database (free tier)
- [ ] Thêm vào `.env.local`:
```env
UPSTASH_REDIS_REST_URL=https://xxxxx.upstash.io
UPSTASH_REDIS_REST_TOKEN=xxxxx
```
- [ ] Tạo rate limit utility:
```javascript
// src/lib/ratelimit.js
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

export const ratelimit = new Ratelimit({
  redis: Redis.fromEnv(),
  limiter: Ratelimit.slidingWindow(10, "1 h"), // 10 requests per hour
  analytics: true,
});
```
- [ ] Apply to contact form API:
```javascript
// src/app/api/contact/route.js
import { ratelimit } from '@/lib/ratelimit';

export async function POST(request) {
  // Get IP address
  const ip = request.headers.get('x-forwarded-for') || 
             request.headers.get('x-real-ip') || 
             'unknown';
  
  // Check rate limit
  const { success, limit, remaining } = await ratelimit.limit(ip);
  
  if (!success) {
    return NextResponse.json(
      { error: 'Quá nhiều yêu cầu. Vui lòng thử lại sau.' },
      { status: 429 }
    );
  }
  
  // Process request...
}
```
- [ ] Add rate limit headers to response
- [ ] Test bằng cách gửi nhiều requests liên tiếp

---

### 6. ✅ Setup Testing Framework
**Status:** ❌ Chưa làm  
**Deadline:** Tuần 3-4  
**Estimated Time:** 1 tuần setup + 2-3 tuần viết tests

**Vấn đề:**
- Zero test coverage
- Dễ tạo bugs khi refactor
- Không tự tin khi deploy

**Cần làm:**

#### Phase 1: Setup Testing Tools
- [ ] Install dependencies:
```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom
npm install -D @playwright/test
npm install -D msw # Mock Service Worker cho API mocking
```

- [ ] Tạo `vitest.config.js`:
```javascript
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./vitest.setup.js'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        '.next/',
        'src/app/layout.js',
      ]
    }
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
```

- [ ] Tạo `vitest.setup.js`:
```javascript
import '@testing-library/jest-dom';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';

afterEach(() => {
  cleanup();
});
```

- [ ] Tạo `playwright.config.js`:
```javascript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'mobile',
      use: { ...devices['iPhone 12'] },
    },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
  },
});
```

- [ ] Cập nhật `package.json`:
```json
{
  "scripts": {
    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage",
    "test:e2e": "playwright test",
    "test:e2e:ui": "playwright test --ui"
  }
}
```

#### Phase 2: Write Unit Tests
- [ ] Test utilities:
```javascript
// src/utils/__tests__/formatDate.test.js
import { describe, it, expect } from 'vitest';
import { formatDate } from '../formatDate';

describe('formatDate', () => {
  it('should format date correctly', () => {
    const date = new Date('2025-10-06');
    expect(formatDate(date)).toBe('06/10/2025');
  });
});
```

- [ ] Test components:
```javascript
// src/components/Contact/__tests__/ContactForm.test.jsx
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import ContactForm from '../ContactForm';

describe('ContactForm', () => {
  it('renders contact form', () => {
    render(<ContactForm />);
    expect(screen.getByLabelText(/họ tên/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
  });

  it('shows validation errors', async () => {
    render(<ContactForm />);
    const submitBtn = screen.getByRole('button', { name: /gửi/i });
    
    fireEvent.click(submitBtn);
    
    await waitFor(() => {
      expect(screen.getByText(/vui lòng nhập họ tên/i)).toBeInTheDocument();
    });
  });

  it('submits form successfully', async () => {
    const mockSubmit = vi.fn();
    render(<ContactForm onSubmit={mockSubmit} />);
    
    fireEvent.change(screen.getByLabelText(/họ tên/i), {
      target: { value: 'Nguyễn Văn A' }
    });
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: 'test@example.com' }
    });
    
    fireEvent.click(screen.getByRole('button', { name: /gửi/i }));
    
    await waitFor(() => {
      expect(mockSubmit).toHaveBeenCalled();
    });
  });
});
```

#### Phase 3: Write E2E Tests
- [ ] Test homepage:
```javascript
// e2e/homepage.spec.js
import { test, expect } from '@playwright/test';

test('homepage loads correctly', async ({ page }) => {
  await page.goto('/');
  
  await expect(page).toHaveTitle(/Bảo Long Scrap/);
  await expect(page.getByRole('heading', { name: /thu mua phế liệu/i })).toBeVisible();
});

test('navigation works', async ({ page }) => {
  await page.goto('/');
  
  await page.click('text=Dịch vụ');
  await expect(page).toHaveURL(/.*dich-vu/);
});
```

- [ ] Test contact form:
```javascript
// e2e/contact.spec.js
import { test, expect } from '@playwright/test';

test('can submit contact form', async ({ page }) => {
  await page.goto('/');
  await page.click('text=Liên hệ');
  
  await page.fill('input[name="name"]', 'Nguyễn Văn A');
  await page.fill('input[name="email"]', 'test@example.com');
  await page.fill('input[name="phone"]', '0123456789');
  await page.fill('textarea[name="message"]', 'Test message');
  
  await page.click('button[type="submit"]');
  
  await expect(page.getByText(/gửi thành công/i)).toBeVisible();
});
```

- [ ] Test blog:
```javascript
// e2e/blog.spec.js
import { test, expect } from '@playwright/test';

test('blog listing loads', async ({ page }) => {
  await page.goto('/blog');
  
  const posts = page.locator('[data-testid="blog-post"]');
  await expect(posts).toHaveCount(await posts.count());
});

test('can read blog post', async ({ page }) => {
  await page.goto('/blog');
  
  const firstPost = page.locator('[data-testid="blog-post"]').first();
  await firstPost.click();
  
  await expect(page.locator('article')).toBeVisible();
});
```

#### Phase 4: Setup Coverage Thresholds
- [ ] Thêm vào `vitest.config.js`:
```javascript
coverage: {
  thresholds: {
    lines: 70,
    functions: 70,
    branches: 70,
    statements: 70
  }
}
```

- [ ] Tạo pre-commit hook:
```bash
# .husky/pre-commit
npm run test
npm run lint
```

**Target Coverage:**
- Week 1: 30% coverage (critical paths)
- Week 2: 50% coverage (main features)
- Week 3: 70% coverage (comprehensive)

---

### 7. 🔍 Implement Search Functionality
**Status:** ❌ Chưa làm  
**Deadline:** Tuần 5  
**Estimated Time:** 1 tuần

**Vấn đề:**
- Không có search trong blog
- User khó tìm nội dung
- 36 bài blog cần search

**Cần làm:**

#### Option 1: Algolia (Recommended)
- [ ] Tạo account tại [algolia.com](https://www.algolia.com) (Free: 10k searches/month)
- [ ] Install dependencies:
```bash
npm install algoliasearch instantsearch.js react-instantsearch
```
- [ ] Tạo search index script:
```javascript
// scripts/index-algolia.js
const algoliasearch = require('algoliasearch');
const { allBlogs } = require('../.contentlayer/generated');

const client = algoliasearch(
  process.env.ALGOLIA_APP_ID,
  process.env.ALGOLIA_ADMIN_KEY
);

const index = client.initIndex('blog_posts');

const records = allBlogs.map(post => ({
  objectID: post._id,
  title: post.title,
  description: post.description,
  content: post.body.raw,
  slug: post.slug,
  category: post.category,
  tags: post.tags,
  date: post.date,
}));

index.saveObjects(records);
```
- [ ] Thêm vào `package.json`:
```json
{
  "scripts": {
    "index:algolia": "node scripts/index-algolia.js"
  }
}
```
- [ ] Tạo search component:
```javascript
// src/components/Search/AlgoliaSearch.jsx
'use client';
import { InstantSearch, SearchBox, Hits } from 'react-instantsearch';
import algoliasearch from 'algoliasearch/lite';

const searchClient = algoliasearch(
  process.env.NEXT_PUBLIC_ALGOLIA_APP_ID,
  process.env.NEXT_PUBLIC_ALGOLIA_SEARCH_KEY
);

export default function AlgoliaSearch() {
  return (
    <InstantSearch searchClient={searchClient} indexName="blog_posts">
      <SearchBox 
        placeholder="Tìm kiếm bài viết..."
        className="w-full"
      />
      <Hits hitComponent={Hit} />
    </InstantSearch>
  );
}

function Hit({ hit }) {
  return (
    <a href={`/blog/${hit.slug}`} className="block p-4 hover:bg-gray-50">
      <h3 className="font-bold">{hit.title}</h3>
      <p className="text-sm text-gray-600">{hit.description}</p>
    </a>
  );
}
```

#### Option 2: FlexSearch (Client-side, Free)
- [ ] Install:
```bash
npm install flexsearch
```
- [ ] Tạo search index:
```javascript
// src/lib/search.js
import FlexSearch from 'flexsearch';
import { allBlogs } from 'contentlayer/generated';

const index = new FlexSearch.Document({
  document: {
    id: 'slug',
    index: ['title', 'description', 'body'],
    store: ['title', 'description', 'slug', 'category']
  }
});

allBlogs.forEach(post => {
  index.add({
    slug: post.slug,
    title: post.title,
    description: post.description,
    body: post.body.raw
  });
});

export function searchPosts(query) {
  return index.search(query);
}
```

- [ ] Tạo search UI component
- [ ] Add search to header/blog page
- [ ] Test search với các keywords khác nhau

---

### 8. 🖼️ Improve Image Optimization
**Status:** ⚠️ Partial (Next Image có basic optimization)  
**Deadline:** Tuần 5-6  
**Estimated Time:** 1 tuần

**Cần làm:**
- [ ] Tạo script convert sang WebP:
```javascript
// scripts/convert-to-webp.js
const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

async function convertToWebP(inputPath, outputPath) {
  await sharp(inputPath)
    .webp({ quality: 80 })
    .toFile(outputPath);
}

// Convert all images in public/blogs
const blogsDir = path.join(__dirname, '../public/blogs');
fs.readdirSync(blogsDir).forEach(async (file) => {
  if (file.match(/\.(jpg|jpeg|png)$/)) {
    const input = path.join(blogsDir, file);
    const output = path.join(blogsDir, file.replace(/\.(jpg|jpeg|png)$/, '.webp'));
    await convertToWebP(input, output);
    console.log(`Converted ${file} to WebP`);
  }
});
```

- [ ] Install sharp:
```bash
npm install -D sharp
```

- [ ] Tạo responsive image component:
```javascript
// src/components/UI/ResponsiveImage.jsx
import Image from 'next/image';

export default function ResponsiveImage({ src, alt, ...props }) {
  return (
    <picture>
      <source srcSet={src.replace(/\.(jpg|jpeg|png)$/, '.webp')} type="image/webp" />
      <Image src={src} alt={alt} {...props} />
    </picture>
  );
}
```

- [ ] Tạo blur placeholders:
```javascript
// scripts/generate-placeholders.js
const sharp = require('sharp');

async function generatePlaceholder(imagePath) {
  const buffer = await sharp(imagePath)
    .resize(10, 10, { fit: 'cover' })
    .blur()
    .toBuffer();
  
  return `data:image/jpeg;base64,${buffer.toString('base64')}`;
}
```

- [ ] Optimize tất cả images trong public/
- [ ] Setup image CDN (Cloudinary hoặc Imgix) - Optional

---

### 9. 💬 Add Comment System
**Status:** ❌ Chưa làm  
**Deadline:** Tuần 6  
**Estimated Time:** 2-3 ngày

**Options:**

#### Option 1: Giscus (Recommended - Free, dùng GitHub Discussions)
- [ ] Enable Discussions trong GitHub repo settings
- [ ] Vào [giscus.app](https://giscus.app) để config
- [ ] Install:
```bash
npm install @giscus/react
```
- [ ] Thêm vào blog post template:
```javascript
// src/components/Blog/Comments.jsx
'use client';
import Giscus from '@giscus/react';

export default function Comments() {
  return (
    <Giscus
      repo="cuongvongocfe/baolongscrap.vn"
      repoId="YOUR_REPO_ID"
      category="General"
      categoryId="YOUR_CATEGORY_ID"
      mapping="pathname"
      reactionsEnabled="1"
      emitMetadata="0"
      theme="light"
      lang="vi"
    />
  );
}
```

#### Option 2: Custom với Supabase
- [ ] Tạo table comments trong Supabase:
```sql
CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  post_slug TEXT NOT NULL,
  author_name TEXT NOT NULL,
  author_email TEXT NOT NULL,
  content TEXT NOT NULL,
  status TEXT DEFAULT 'pending', -- pending, approved, spam
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  FOREIGN KEY (post_slug) REFERENCES post_analytics(post_slug)
);

CREATE INDEX idx_comments_post ON comments(post_slug);
CREATE INDEX idx_comments_status ON comments(status);
```

- [ ] Tạo comment form component
- [ ] Tạo API routes để post/get comments
- [ ] Add moderation features

---

## 🟢 NICE TO HAVE - Có thể làm sau (Priority 3)

### 10. 📱 Enhance PWA Features
**Status:** ⚠️ Partial (có manifest & SW)  
**Deadline:** Tuần 7  
**Estimated Time:** 1 tuần

**Cần thêm:**
- [ ] Push notifications
- [ ] Background sync
- [ ] Install prompt
- [ ] Offline data caching
- [ ] Update notification

---

### 11. 🌐 Add Internationalization (i18n)
**Status:** ❌ Chưa làm  
**Deadline:** Tuần 8-9  
**Estimated Time:** 2 tuần

**Nếu cần tiếng Anh:**
- [ ] Install next-intl
- [ ] Tạo translation files
- [ ] Add language switcher
- [ ] Translate 36 blog posts

---

### 12. 🎨 Admin Dashboard
**Status:** ❌ Đã xóa trước đó  
**Deadline:** TBD  
**Estimated Time:** 2 tuần

**Features nếu cần:**
- [ ] View contact submissions
- [ ] Manage blog posts
- [ ] View analytics dashboard
- [ ] Moderate comments

---

### 13. 📦 Docker & Containerization
**Status:** ❌ Chưa làm  
**Deadline:** TBD  
**Estimated Time:** 2-3 ngày

**Cần làm:**
- [ ] Tạo Dockerfile
- [ ] Tạo docker-compose.yml
- [ ] Setup Docker Hub
- [ ] Document deployment

---

### 14. 📚 API Documentation
**Status:** ❌ Chưa làm  
**Deadline:** TBD  
**Estimated Time:** 1 ngày

**Cần làm:**
- [ ] Setup Swagger/OpenAPI
- [ ] Document all API routes
- [ ] Create Postman collection

---

### 15. 🎯 CMS Integration
**Status:** ❌ Chưa làm (Hiện dùng MDX files)  
**Deadline:** TBD  
**Estimated Time:** 1-2 tuần

**Options:**
- Sanity (Recommended)
- Contentful
- Strapi

---

## 📊 PROGRESS TRACKING

### Week 1-2: CRITICAL ✅
- [ ] Email service setup
- [ ] Database schema
- [ ] Error monitoring
- [ ] CI/CD pipeline

**Goal:** Website hoạt động đầy đủ, có thể nhận contacts thực sự

### Week 3-4: QUALITY ✅
- [ ] Rate limiting
- [ ] Testing framework
- [ ] Write critical tests
- [ ] Security audit

**Goal:** Code quality cao, secure, testable

### Week 5-6: UX ✅
- [ ] Search functionality
- [ ] Image optimization
- [ ] Comment system
- [ ] Performance improvements

**Goal:** User experience xuất sắc

### Week 7-8: ADVANCED 🎁
- [ ] Enhanced PWA
- [ ] i18n (if needed)
- [ ] Admin dashboard (if needed)
- [ ] Advanced analytics

**Goal:** Professional-grade production app

---

## 💰 ESTIMATED COSTS

### Development Time
- Critical: 2 weeks
- Quality: 2 weeks
- UX: 2 weeks
- Advanced: 2 weeks
- **Total: ~2 months full-time**

### Monthly Services
- Vercel Pro: $20
- Supabase: $0 (free tier)
- Resend: $0-20
- Sentry: $0 (free tier)
- Algolia: $0 (free tier)
- Upstash: $0 (free tier)
- **Total: $20-40/month**

---

## 🎯 SUCCESS METRICS

### Technical
- [ ] Test coverage > 70%
- [ ] Build time < 2 minutes
- [ ] Bundle size < 200KB
- [ ] Mobile score > 90%
- [ ] Zero critical errors in Sentry

### Business
- [ ] Contact form conversion > 5%
- [ ] Average time on page > 2 minutes
- [ ] Bounce rate < 40%
- [ ] Return visitor rate > 20%

---

## 📝 NOTES

### Decision Log
- **Email Service:** Chọn Resend vì có 100 emails/day free, API đơn giản
- **Testing:** Chọn Vitest + Playwright vì nhanh và dễ setup với Next.js
- **Search:** Chọn Algolia free tier vì có sẵn UI components
- **Comments:** Chọn Giscus vì free và không cần moderation
- **Monitoring:** Chọn Sentry vì free tier đủ dùng

### Future Considerations
- Analytics dashboard với charts
- Customer portal
- Quote/booking system
- Payment integration
- Mobile app

---

**Last Updated:** 06/10/2025  
**Next Review:** 13/10/2025

