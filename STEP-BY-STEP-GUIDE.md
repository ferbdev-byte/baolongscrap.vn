# 🚀 HƯỚNG DẪN TỪNG BƯỚC - Bảo Long Scrap Website

**Ngày tạo:** 06/10/2025  
**Dành cho:** Người không chuyên về code  
**Thời gian:** 2-3 ngày cho phần CRITICAL

---

## 📌 MỤC LỤC

1. [Setup Email Service (Resend) - 30 phút](#1-setup-email-service-resend)
2. [Setup Database (Supabase) - 1 giờ](#2-setup-database-supabase)
3. [Cập nhật Code cho Email & Database - 1 giờ](#3-cập-nhật-code)
4. [Setup Error Monitoring (Sentry) - 30 phút](#4-setup-error-monitoring-sentry)
5. [Setup GitHub Actions CI/CD - 1 giờ](#5-setup-github-actions-cicd)
6. [Test & Deploy - 30 phút](#6-test--deploy)

---

## 🔴 PHẦN 1: CRITICAL TASKS (Cần làm ngay)

---

## 1. Setup Email Service (Resend)

### ⏱️ Thời gian: 30 phút
### 🎯 Mục đích: Contact form có thể gửi email thật đến info@baolongscrap.vn

### Bước 1.1: Đăng ký tài khoản Resend

1. **Truy cập:** https://resend.com
2. **Click:** "Start Building" hoặc "Sign Up"
3. **Đăng ký bằng GitHub:**
   - Click "Continue with GitHub"
   - Authorize Resend app
4. **Hoặc đăng ký bằng Email:**
   - Nhập email: `cuongvongocfe@gmail.com` (hoặc email của bạn)
   - Nhập password mạnh
   - Verify email

### Bước 1.2: Tạo API Key

1. **Sau khi login, vào Dashboard:** https://resend.com/api-keys
2. **Click:** "Create API Key"
3. **Điền thông tin:**
   - Name: `baolongscrap-production`
   - Permission: `Full Access` (hoặc `Sending access`)
4. **Click:** "Create"
5. **QUAN TRỌNG:** Copy API key ngay (chỉ hiện 1 lần!)
   - Ví dụ: `re_123abc456def789ghi012jkl345mno678`
   - Lưu vào notepad tạm thời

### Bước 1.3: Verify Domain (Tùy chọn - cần domain riêng)

**Nếu bạn có domain `baolongscrap.vn`:**

1. **Vào:** https://resend.com/domains
2. **Click:** "Add Domain"
3. **Nhập:** `baolongscrap.vn`
4. **Copy các DNS records Resend cung cấp:**
   - SPF record
   - DKIM record
   - DMARC record
5. **Vào nhà cung cấp domain (Cloudflare/GoDaddy/etc.):**
   - Add các DNS records này
   - Đợi 5-10 phút để DNS propagate
6. **Quay lại Resend, click:** "Verify"

**Nếu chưa có domain verified:**
- Bạn vẫn dùng được với `onboarding@resend.dev`
- Nhưng chỉ gửi được đến email đã verify trong account

### Bước 1.4: Cập nhật file .env.local

1. **Mở VS Code**
2. **Tìm file:** `.env.local` (ở root folder)
   - Nếu chưa có, tạo file mới tên `.env.local`
3. **Copy nội dung từ `.env.example`** (nếu có)
4. **Thêm/Cập nhật các dòng sau:**

```env
# Resend Email Service
RESEND_API_KEY=re_123abc456def789ghi012jkl345mno678
EMAIL_FROM=no-reply@baolongscrap.vn
EMAIL_TO=info@baolongscrap.vn,087.6789.252@gmail.com

# Nếu chưa verify domain, dùng này:
EMAIL_FROM=onboarding@resend.dev
```

5. **Lưu file** (Ctrl+S)

### Bước 1.5: Cài package Resend

1. **Mở Terminal trong VS Code** (Ctrl+`)
2. **Chạy lệnh:**

```powershell
npm install resend
```

3. **Đợi cài đặt xong** (~10 giây)

### Bước 1.6: Test Email (Optional)

1. **Tạo file test:** `test-email.js` ở root folder
2. **Copy code này:**

```javascript
const { Resend } = require('resend');

const resend = new Resend('re_123abc456def789ghi012jkl345mno678'); // Thay bằng API key của bạn

async function testEmail() {
  try {
    const { data, error } = await resend.emails.send({
      from: 'onboarding@resend.dev', // Hoặc domain của bạn
      to: ['info@baolongscrap.vn'],
      subject: 'Test Email từ Bảo Long Scrap',
      html: '<h1>Email hoạt động!</h1><p>Contact form đã sẵn sàng.</p>'
    });

    if (error) {
      console.error('Error:', error);
      return;
    }

    console.log('✅ Email sent successfully!');
    console.log('Email ID:', data.id);
  } catch (error) {
    console.error('Failed:', error);
  }
}

testEmail();
```

3. **Chạy test:**

```powershell
node test-email.js
```

4. **Kiểm tra email** info@baolongscrap.vn
5. **Nếu thành công, xóa file test-email.js**

✅ **XONG BƯỚC 1!** Email service đã sẵn sàng.

---

## 2. Setup Database (Supabase)

### ⏱️ Thời gian: 1 giờ
### 🎯 Mục đích: Lưu contact submissions vào database

### Bước 2.1: Đăng ký tài khoản Supabase

1. **Truy cập:** https://supabase.com
2. **Click:** "Start your project"
3. **Đăng nhập bằng GitHub:**
   - Click "Sign in with GitHub"
   - Authorize Supabase app
4. **Hoặc đăng ký bằng Email**

### Bước 2.2: Tạo Project mới

1. **Sau khi login, click:** "New Project"
2. **Điền thông tin:**
   - **Name:** `baolongscrap-production`
   - **Database Password:** Tạo password mạnh (ví dụ: `BaoLong2025!@#$`)
     - ⚠️ **LÀM VÀO NOTEPAD, RẤT QUAN TRỌNG!**
   - **Region:** `Southeast Asia (Singapore)` (gần VN nhất)
   - **Pricing Plan:** `Free` (đủ dùng)
3. **Click:** "Create new project"
4. **Đợi 2-3 phút** để Supabase setup project

### Bước 2.3: Lấy API Keys & Connection String

1. **Sau khi project ready, click:** Settings (icon bánh răng bên trái)
2. **Click:** "API" trong menu
3. **Copy các thông tin sau:**
   
   **Project URL:**
   ```
   https://abcdefghijklmnop.supabase.co
   ```
   
   **anon public key:**
   ```
   eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoiYW5vbiIsImlhdCI6MTY5NzQ2NzIwMCwiZXhwIjoyMDEzMDQzMjAwfQ.xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
   ```
   
   **service_role secret key:**
   ```
   eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFiY2RlZmdoaWprbG1ub3AiLCJyb2xlIjoic2VydmljZV9yb2xlIiwiaWF0IjoxNjk3NDY3MjAwLCJleHAiOjIwMTMwNDMyMDB9.yyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyyy
   ```

4. **Lưu vào notepad** hoặc file an toàn

### Bước 2.4: Cập nhật .env.local

1. **Mở file `.env.local`** trong VS Code
2. **Thêm các dòng:**

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

3. **Lưu file** (Ctrl+S)

### Bước 2.5: Tạo Database Tables

1. **Quay lại Supabase Dashboard**
2. **Click:** "SQL Editor" (icon database bên trái)
3. **Click:** "New query"
4. **Copy & Paste toàn bộ SQL này:**

```sql
-- =====================================================
-- BẢNG 1: CONTACTS (Lưu liên hệ từ contact form)
-- =====================================================
CREATE TABLE contacts (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  service TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'new',
  ip_address TEXT,
  user_agent TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Tạo indexes để query nhanh hơn
CREATE INDEX idx_contacts_created_at ON contacts(created_at DESC);
CREATE INDEX idx_contacts_status ON contacts(status);
CREATE INDEX idx_contacts_email ON contacts(email);

-- Auto update timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_contacts_updated_at 
  BEFORE UPDATE ON contacts
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- =====================================================
-- BẢNG 2: POST ANALYTICS (Lưu views, likes blog posts)
-- =====================================================
CREATE TABLE post_analytics (
  post_slug TEXT PRIMARY KEY,
  views INTEGER DEFAULT 0,
  likes INTEGER DEFAULT 0,
  shares INTEGER DEFAULT 0,
  last_viewed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Function để tăng view count
CREATE OR REPLACE FUNCTION increment_post_views(slug TEXT)
RETURNS void AS $$
BEGIN
  INSERT INTO post_analytics (post_slug, views, last_viewed_at)
  VALUES (slug, 1, NOW())
  ON CONFLICT (post_slug) 
  DO UPDATE SET 
    views = post_analytics.views + 1,
    last_viewed_at = NOW();
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- BẢNG 3: SUBSCRIBERS (Newsletter subscribers)
-- =====================================================
CREATE TABLE subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  status TEXT DEFAULT 'active',
  subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  unsubscribed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_subscribers_email ON subscribers(email);
CREATE INDEX idx_subscribers_status ON subscribers(status);

-- =====================================================
-- BẢNG 4: PAGE VIEWS (Track traffic)
-- =====================================================
CREATE TABLE page_views (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  page_path TEXT NOT NULL,
  ip_address TEXT,
  user_agent TEXT,
  referrer TEXT,
  country TEXT,
  city TEXT,
  viewed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX idx_page_views_path ON page_views(page_path);
CREATE INDEX idx_page_views_date ON page_views(viewed_at DESC);

-- =====================================================
-- ROW LEVEL SECURITY (RLS)
-- =====================================================

-- Enable RLS
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE subscribers ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_analytics ENABLE ROW LEVEL SECURITY;
ALTER TABLE page_views ENABLE ROW LEVEL SECURITY;

-- Policy: Cho phép public insert contacts (từ contact form)
CREATE POLICY "Allow public insert contacts" 
  ON contacts FOR INSERT 
  WITH CHECK (true);

-- Policy: Chỉ authenticated users mới đọc được (cho admin)
CREATE POLICY "Allow authenticated read contacts" 
  ON contacts FOR SELECT 
  USING (auth.role() = 'authenticated');

-- Policy: Cho phép public đọc post analytics
CREATE POLICY "Allow public read post_analytics" 
  ON post_analytics FOR SELECT 
  USING (true);

-- Policy: Cho phép public insert post views
CREATE POLICY "Allow public insert post_analytics" 
  ON post_analytics FOR INSERT 
  WITH CHECK (true);

CREATE POLICY "Allow public update post_analytics" 
  ON post_analytics FOR UPDATE 
  USING (true);

-- Policy: Subscribers
CREATE POLICY "Allow public insert subscribers" 
  ON subscribers FOR INSERT 
  WITH CHECK (true);

CREATE POLICY "Allow public read active subscribers" 
  ON subscribers FOR SELECT 
  USING (status = 'active');

-- =====================================================
-- INSERT SAMPLE DATA (Optional - để test)
-- =====================================================
INSERT INTO contacts (name, email, phone, service, message, status) VALUES
  ('Nguyễn Văn A', 'test1@example.com', '0123456789', 'Thu mua phế liệu', 'Tôi muốn bán sắt vụn', 'new'),
  ('Trần Thị B', 'test2@example.com', '0987654321', 'Tiêu hủy tài liệu', 'Cần tiêu hủy hồ sơ công ty', 'new');

INSERT INTO post_analytics (post_slug, views, likes) VALUES
  ('quy-trinh-tieu-huy-ho-so-tai-lieu-dung-chuan-huong-dan-chi-tiet-tu-a-den-z', 150, 12),
  ('ly-do-ban-nen-tieu-huy-tai-lieu-bao-mat', 89, 7);

-- =====================================================
-- DONE! ✅
-- =====================================================
```

5. **Click:** "Run" (hoặc Ctrl+Enter)
6. **Đợi ~5 giây**
7. **Kiểm tra kết quả:**
   - Nếu thấy "Success. No rows returned" → OK!
   - Nếu có lỗi, đọc error message và fix

### Bước 2.6: Kiểm tra Tables đã tạo

1. **Click:** "Table Editor" (icon table bên trái)
2. **Bạn sẽ thấy 4 tables:**
   - ✅ `contacts` - 2 rows (sample data)
   - ✅ `post_analytics` - 2 rows
   - ✅ `subscribers` - 0 rows
   - ✅ `page_views` - 0 rows

3. **Click vào từng table để xem structure**
4. **Click vào row để xem data**

### Bước 2.7: Cài Supabase Client

1. **Mở Terminal trong VS Code**
2. **Chạy:**

```powershell
npm install @supabase/supabase-js
```

3. **Đợi cài xong**

✅ **XONG BƯỚC 2!** Database đã sẵn sàng.

---

## 3. Cập nhật Code

### ⏱️ Thời gian: 1 giờ
### 🎯 Mục đích: Kết nối email + database với contact form

### Bước 3.1: Tạo Supabase Client Utility

1. **Tạo file mới:** `src/lib/supabase.js`
2. **Paste code này:**

```javascript
import { createClient } from '@supabase/supabase-js';

// Client-side (dùng anon key - public)
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

// Server-side (dùng service role key - có quyền admin)
export const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);
```

3. **Lưu file**

### Bước 3.2: Cập nhật Contact Form API Route

1. **Mở file:** `src/app/api/contact/route.js`
2. **BACKUP file cũ:** Copy toàn bộ nội dung vào file `route.js.backup`
3. **Thay thế toàn bộ nội dung bằng code mới:**

```javascript
import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { supabaseAdmin } from '@/lib/supabase';

// Initialize Resend
const resend = new Resend(process.env.RESEND_API_KEY);

// Email template
function getEmailTemplate(data) {
  const { name, email, phone, service, message } = data;
  
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: #16a34a; color: white; padding: 20px; text-align: center; }
        .content { background: #f9fafb; padding: 20px; margin-top: 20px; border-radius: 8px; }
        .field { margin-bottom: 15px; }
        .label { font-weight: bold; color: #16a34a; }
        .value { color: #374151; margin-top: 5px; }
        .footer { text-align: center; margin-top: 30px; color: #6b7280; font-size: 12px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>🔔 Liên hệ mới từ Website</h1>
          <p>Bảo Long Scrap - Kiên Giang</p>
        </div>
        
        <div class="content">
          <div class="field">
            <div class="label">👤 Họ và tên:</div>
            <div class="value">${name}</div>
          </div>
          
          <div class="field">
            <div class="label">📧 Email:</div>
            <div class="value">${email}</div>
          </div>
          
          <div class="field">
            <div class="label">📱 Số điện thoại:</div>
            <div class="value">${phone || 'Không cung cấp'}</div>
          </div>
          
          <div class="field">
            <div class="label">🏷️ Dịch vụ quan tâm:</div>
            <div class="value">${service || 'Tư vấn chung'}</div>
          </div>
          
          <div class="field">
            <div class="label">💬 Nội dung:</div>
            <div class="value" style="white-space: pre-wrap;">${message}</div>
          </div>
        </div>
        
        <div class="footer">
          <p>Email được gửi tự động từ hệ thống baolongscrap.vn</p>
          <p>Ngày: ${new Date().toLocaleString('vi-VN')}</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

// Main API handler
export async function POST(request) {
  try {
    // Parse request body
    const body = await request.json();
    const { name, email, phone, service, message } = body;

    // Validation
    if (!name || !email || !message) {
      return NextResponse.json(
        { error: 'Vui lòng điền đầy đủ thông tin bắt buộc (Họ tên, Email, Nội dung)' },
        { status: 400 }
      );
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: 'Email không hợp lệ' },
        { status: 400 }
      );
    }

    // Get request metadata
    const ip = request.headers.get('x-forwarded-for') || 
               request.headers.get('x-real-ip') || 
               'unknown';
    const userAgent = request.headers.get('user-agent') || 'unknown';

    // 1. SEND EMAIL via Resend
    console.log('📧 Sending email...');
    
    const emailData = {
      from: process.env.EMAIL_FROM || 'onboarding@resend.dev',
      to: [process.env.EMAIL_TO || 'info@baolongscrap.vn'],
      subject: `🔔 Liên hệ từ ${name} - ${service || 'Tư vấn chung'}`,
      html: getEmailTemplate({ name, email, phone, service, message }),
      // Optional: Add reply-to
      reply_to: email,
    };

    const { data: emailResult, error: emailError } = await resend.emails.send(emailData);

    if (emailError) {
      console.error('❌ Email error:', emailError);
      // Không return error, vẫn tiếp tục lưu database
    } else {
      console.log('✅ Email sent successfully:', emailResult.id);
    }

    // 2. SAVE TO DATABASE via Supabase
    console.log('💾 Saving to database...');
    
    const { data: dbResult, error: dbError } = await supabaseAdmin
      .from('contacts')
      .insert([
        {
          name,
          email,
          phone: phone || null,
          service: service || null,
          message,
          status: 'new',
          ip_address: ip,
          user_agent: userAgent,
        }
      ])
      .select();

    if (dbError) {
      console.error('❌ Database error:', dbError);
      return NextResponse.json(
        { error: 'Có lỗi xảy ra khi lưu thông tin. Vui lòng thử lại.' },
        { status: 500 }
      );
    }

    console.log('✅ Saved to database:', dbResult[0].id);

    // 3. SUCCESS RESPONSE
    return NextResponse.json({
      success: true,
      message: 'Cảm ơn bạn đã liên hệ! Chúng tôi sẽ phản hồi trong 24 giờ.',
      data: {
        id: dbResult[0].id,
        emailId: emailResult?.id,
      }
    }, { status: 200 });

  } catch (error) {
    console.error('❌ Unexpected error:', error);
    
    return NextResponse.json(
      { error: 'Có lỗi xảy ra. Vui lòng thử lại sau.' },
      { status: 500 }
    );
  }
}

// Optional: GET method to retrieve contacts (for admin only)
export async function GET(request) {
  try {
    // Check if request has valid auth (implement your auth logic)
    const authHeader = request.headers.get('authorization');
    
    if (!authHeader || authHeader !== `Bearer ${process.env.ADMIN_SECRET_KEY}`) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Get all contacts from database
    const { data, error } = await supabaseAdmin
      .from('contacts')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(100);

    if (error) {
      throw error;
    }

    return NextResponse.json({
      success: true,
      count: data.length,
      contacts: data,
    });

  } catch (error) {
    console.error('❌ Error fetching contacts:', error);
    
    return NextResponse.json(
      { error: 'Failed to fetch contacts' },
      { status: 500 }
    );
  }
}
```

4. **Lưu file** (Ctrl+S)

### Bước 3.3: Cập nhật Contact Form Component (Frontend)

1. **Tìm file:** `src/components/Contact/ContactForm.jsx` (hoặc tương tự)
2. **Tìm phần submit handler**
3. **Đảm bảo nó hiển thị success/error message:**

```javascript
const onSubmit = async (data) => {
  setIsSubmitting(true);
  setSubmitStatus(null);

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.error || 'Có lỗi xảy ra');
    }

    // SUCCESS
    setSubmitStatus({
      type: 'success',
      message: result.message || 'Gửi thành công!',
    });
    
    // Reset form
    reset();

  } catch (error) {
    // ERROR
    setSubmitStatus({
      type: 'error',
      message: error.message || 'Có lỗi xảy ra. Vui lòng thử lại.',
    });
  } finally {
    setIsSubmitting(false);
  }
};
```

### Bước 3.4: Test Local

1. **Mở Terminal**
2. **Chạy dev server:**

```powershell
npm run dev
```

3. **Mở browser:** http://localhost:3000
4. **Tìm contact form** (thường ở footer hoặc /contact)
5. **Điền form và submit:**
   - Họ tên: Test User
   - Email: test@example.com
   - Số điện thoại: 0123456789
   - Dịch vụ: Thu mua phế liệu
   - Nội dung: This is a test message
6. **Click "Gửi"**
7. **Kiểm tra:**
   - ✅ Có thông báo "Gửi thành công"?
   - ✅ Check email `info@baolongscrap.vn` có nhận được không?
   - ✅ Check Supabase Table Editor → contacts → có row mới không?

8. **Nếu có lỗi:**
   - Mở Console (F12)
   - Đọc error message
   - Check Terminal logs
   - Verify lại .env.local

✅ **XONG BƯỚC 3!** Email + Database đã hoạt động.

---

## 4. Setup Error Monitoring (Sentry)

### ⏱️ Thời gian: 30 phút
### 🎯 Mục đích: Track lỗi production, debugging dễ hơn

### Bước 4.1: Đăng ký Sentry

1. **Truy cập:** https://sentry.io
2. **Click:** "Get Started" hoặc "Sign Up"
3. **Đăng ký bằng GitHub:**
   - Click "Continue with GitHub"
   - Authorize Sentry app
4. **Hoặc đăng ký bằng Email**

### Bước 4.2: Tạo Project

1. **Sau khi login, click:** "Create Project"
2. **Chọn platform:** "Next.js"
3. **Set alert frequency:** "Alert me on every new issue" (recommended)
4. **Điền:**
   - Project name: `baolongscrap-vn`
   - Team: Default (hoặc tạo team mới)
5. **Click:** "Create Project"

### Bước 4.3: Run Setup Wizard

1. **Sau khi tạo project, Sentry sẽ show setup instructions**
2. **Quay lại VS Code Terminal**
3. **Chạy wizard:**

```powershell
npx @sentry/wizard@latest -i nextjs
```

4. **Wizard sẽ hỏi các câu:**
   - "Do you already have a Sentry account?" → `Yes`
   - "Log in to Sentry?" → `Yes` (sẽ mở browser)
   - **Browser mở** → Login Sentry → Click "Authorize"
   - "Select project" → `baolongscrap-vn`
   - "Configure Sentry?" → `Yes`
   - "Upload source maps?" → `Yes` (recommended)
   - "Create example page?" → `No` (không cần)

5. **Wizard sẽ tự động:**
   - Cài package `@sentry/nextjs`
   - Tạo `sentry.client.config.js`
   - Tạo `sentry.server.config.js`
   - Tạo `sentry.edge.config.js`
   - Cập nhật `next.config.js`
   - Tạo `.sentryclirc`
   - Thêm vào `.env.local`

6. **Đợi setup hoàn tất** (~1 phút)

### Bước 4.4: Verify Sentry Config

1. **Check files đã được tạo:**
   - ✅ `sentry.client.config.js`
   - ✅ `sentry.server.config.js`
   - ✅ `sentry.edge.config.js`
   - ✅ `.sentryclirc` (chứa auth token)

2. **Check `.env.local` có thêm:**
```env
SENTRY_AUTH_TOKEN=sntrys_xxxxxxxxxxxxxxxxxxxxx
NEXT_PUBLIC_SENTRY_DSN=https://xxxxx@xxxxx.ingest.sentry.io/xxxxx
```

3. **Check `next.config.js` có thêm:**
```javascript
const { withSentryConfig } = require('@sentry/nextjs');
// ... at the end of file
module.exports = withSentryConfig(
  module.exports,
  { ... }
);
```

### Bước 4.5: Test Sentry

1. **Tạo file test:** `src/app/test-sentry/page.js`

```javascript
'use client';

export default function TestSentryPage() {
  function throwError() {
    throw new Error('Test Sentry Error - Please ignore!');
  }

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-2xl font-bold mb-4">Test Sentry</h1>
      <button 
        onClick={throwError}
        className="bg-red-500 text-white px-4 py-2 rounded"
      >
        Throw Test Error
      </button>
    </div>
  );
}
```

2. **Lưu file**
3. **Restart dev server:**

```powershell
# Stop server (Ctrl+C)
npm run dev
```

4. **Truy cập:** http://localhost:3000/test-sentry
5. **Click button "Throw Test Error"**
6. **Sẽ thấy error page**
7. **Quay lại Sentry Dashboard:** https://sentry.io/organizations/[your-org]/issues/
8. **Sau 10-30 giây, sẽ thấy error xuất hiện!**
9. **Click vào error để xem chi tiết:**
   - Stack trace
   - Breadcrumbs
   - User info
   - Environment

10. **Nếu thấy error → Sentry hoạt động! ✅**
11. **Xóa file test:** `src/app/test-sentry/page.js`

### Bước 4.6: Setup Alerts

1. **Vào Sentry Project Settings**
2. **Click:** "Alerts" → "New Alert Rule"
3. **Chọn:** "Issues"
4. **Configure:**
   - When: "A new issue is created"
   - Then: "Send a notification to Email"
   - Email: Nhập email của bạn
5. **Click:** "Save Rule"

✅ **XONG BƯỚC 4!** Error monitoring đã sẵn sàng.

---

## 5. Setup GitHub Actions CI/CD

### ⏱️ Thời gian: 1 giờ
### 🎯 Mục đích: Auto test & deploy khi push code

### Bước 5.1: Tạo GitHub Secrets

1. **Truy cập repo:** https://github.com/cuongvongocfe/baolongscrap.vn
2. **Click:** "Settings" (tab trên cùng)
3. **Sidebar bên trái, click:** "Secrets and variables" → "Actions"
4. **Click:** "New repository secret"
5. **Thêm từng secret sau:**

**Secret 1: VERCEL_TOKEN**
- Truy cập: https://vercel.com/account/tokens
- Click "Create"
- Name: `GitHub Actions CI/CD`
- Scope: `Full Account`
- Click "Create Token"
- Copy token
- Quay lại GitHub, paste vào `VERCEL_TOKEN`

**Secret 2: VERCEL_ORG_ID**
- Truy cập: https://vercel.com/account
- Scroll xuống "Your ID"
- Copy ID (ví dụ: `team_xxxxxxxxxxxxx`)
- Paste vào `VERCEL_ORG_ID`

**Secret 3: VERCEL_PROJECT_ID**
- Truy cập: https://vercel.com/[your-team]/baolongscrap-vn/settings
- Tab "General"
- Scroll xuống "Project ID"
- Copy ID (ví dụ: `prj_xxxxxxxxxxxxx`)
- Paste vào `VERCEL_PROJECT_ID`

**Secret 4-7: Environment Variables**
- Copy từ `.env.local` và paste vào GitHub Secrets:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
  - `SUPABASE_SERVICE_ROLE_KEY`
  - `RESEND_API_KEY`
  - `SENTRY_AUTH_TOKEN`
  - `EMAIL_FROM`
  - `EMAIL_TO`

### Bước 5.2: Tạo Workflow Files

1. **Trong VS Code, tạo folder:** `.github/workflows/`
2. **Tạo file 1:** `.github/workflows/ci.yml`

```yaml
name: CI - Test & Build

on:
  pull_request:
    branches: [master, main]
  push:
    branches: [master, main]

jobs:
  test-and-build:
    name: 🧪 Test and Build
    runs-on: ubuntu-latest
    
    steps:
      - name: 📥 Checkout code
        uses: actions/checkout@v4
      
      - name: 🟢 Setup Node.js 18
        uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: 📦 Install dependencies
        run: npm ci
      
      - name: 🔍 Run ESLint
        run: npm run lint
        continue-on-error: true
      
      - name: 🏗️ Build project
        run: npm run build
        env:
          NEXT_PUBLIC_SUPABASE_URL: ${{ secrets.NEXT_PUBLIC_SUPABASE_URL }}
          NEXT_PUBLIC_SUPABASE_ANON_KEY: ${{ secrets.NEXT_PUBLIC_SUPABASE_ANON_KEY }}
          SENTRY_AUTH_TOKEN: ${{ secrets.SENTRY_AUTH_TOKEN }}
          NEXT_PUBLIC_SENTRY_DSN: ${{ secrets.NEXT_PUBLIC_SENTRY_DSN }}
      
      - name: 📊 Upload build artifacts
        uses: actions/upload-artifact@v4
        with:
          name: nextjs-build
          path: .next
          retention-days: 1
      
      - name: ✅ Build successful
        run: echo "Build completed successfully!"
```

3. **Tạo file 2:** `.github/workflows/deploy.yml`

```yaml
name: Deploy to Production

on:
  push:
    branches: [master, main]

jobs:
  deploy:
    name: 🚀 Deploy to Vercel
    runs-on: ubuntu-latest
    environment:
      name: production
      url: https://baolongscrap.vn
    
    steps:
      - name: 📥 Checkout code
        uses: actions/checkout@v4
      
      - name: 🚀 Deploy to Vercel Production
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'
          github-token: ${{ secrets.GITHUB_TOKEN }}
      
      - name: ✅ Deployment successful
        run: |
          echo "🎉 Deployed successfully to production!"
          echo "🌐 URL: https://baolongscrap.vn"
```

4. **Tạo file 3:** `.github/workflows/lighthouse.yml`

```yaml
name: Lighthouse Performance Check

on:
  pull_request:
    branches: [master, main]
  schedule:
    - cron: '0 0 * * 1' # Every Monday at midnight

jobs:
  lighthouse:
    name: 🔦 Lighthouse CI
    runs-on: ubuntu-latest
    
    steps:
      - name: 📥 Checkout code
        uses: actions/checkout@v4
      
      - name: 🟢 Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
          cache: 'npm'
      
      - name: 📦 Install dependencies
        run: npm ci
      
      - name: 🏗️ Build
        run: npm run build
        env:
          NEXT_PUBLIC_SUPABASE_URL: ${{ secrets.NEXT_PUBLIC_SUPABASE_URL }}
          NEXT_PUBLIC_SUPABASE_ANON_KEY: ${{ secrets.NEXT_PUBLIC_SUPABASE_ANON_KEY }}
      
      - name: 🔦 Run Lighthouse
        uses: treosh/lighthouse-ci-action@v10
        with:
          urls: |
            https://baolongscrap.vn
            https://baolongscrap.vn/blog
          uploadArtifacts: true
          temporaryPublicStorage: true
```

5. **Lưu tất cả files**

### Bước 5.3: Commit & Push

1. **Stage files:**

```powershell
git add .
git commit -m "feat: Add email service, database, Sentry, and CI/CD"
git push origin master
```

2. **Đợi ~2-3 phút**
3. **Check GitHub Actions:**
   - Truy cập: https://github.com/cuongvongocfe/baolongscrap.vn/actions
   - Sẽ thấy 2 workflows đang chạy:
     - ✅ CI - Test & Build
     - ✅ Deploy to Production
4. **Click vào workflow để xem progress**
5. **Đợi tất cả steps hoàn thành (màu xanh ✅)**

### Bước 5.4: Setup Vercel Environment Variables

1. **Truy cập:** https://vercel.com/[your-team]/baolongscrap-vn/settings/environment-variables
2. **Add các environment variables:**
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY`
   - `RESEND_API_KEY`
   - `EMAIL_FROM`
   - `EMAIL_TO`
   - `SENTRY_AUTH_TOKEN`
   - `NEXT_PUBLIC_SENTRY_DSN`

3. **Cho mỗi variable:**
   - Name: [tên variable]
   - Value: [copy từ .env.local]
   - Environment: Check cả 3 (Production, Preview, Development)
4. **Click "Save"**

5. **Sau khi add xong, redeploy:**
   - Vào Deployments tab
   - Click "..." trên deployment mới nhất
   - Click "Redeploy"

✅ **XONG BƯỚC 5!** CI/CD đã tự động hóa.

---

## 6. Test & Deploy

### ⏱️ Thời gian: 30 phút
### 🎯 Mục đích: Verify mọi thứ hoạt động trên production

### Bước 6.1: Test Production Website

1. **Truy cập:** https://baolongscrap.vn
2. **Test contact form:**
   - Điền thông tin thật
   - Click "Gửi"
   - Đợi thông báo "Gửi thành công"
3. **Check email** info@baolongscrap.vn
4. **Check Supabase Table Editor:**
   - Refresh table `contacts`
   - Thấy row mới chưa?

### Bước 6.2: Monitor Errors

1. **Vào Sentry Dashboard:** https://sentry.io
2. **Check "Issues" tab**
3. **Nếu có error, click để investigate**

### Bước 6.3: Check Analytics

1. **Vào Vercel Dashboard:** https://vercel.com/[team]/baolongscrap-vn
2. **Click "Analytics" tab**
3. **Xem performance metrics**

### Bước 6.4: Performance Check

1. **Chạy Lighthouse:**
   - Mở Chrome DevTools (F12)
   - Tab "Lighthouse"
   - Check "Performance", "Accessibility", "Best Practices", "SEO"
   - Click "Analyze page load"
2. **Target scores:**
   - Performance: >85
   - Accessibility: >90
   - Best Practices: >95
   - SEO: >95

✅ **XONG BƯỚC 6!** Website production-ready.

---

## 🎉 HOÀN THÀNH!

Bạn đã setup xong:
- ✅ Email service (Resend)
- ✅ Database (Supabase)
- ✅ Error monitoring (Sentry)
- ✅ CI/CD (GitHub Actions)
- ✅ Auto deployment (Vercel)

---

## 📚 NEXT STEPS (Optional)

### Tuần 3-4: Quality & Security
- [ ] Add rate limiting (Upstash Redis)
- [ ] Setup testing (Vitest + Playwright)
- [ ] Security audit

### Tuần 5-6: UX Improvements
- [ ] Add search (Algolia)
- [ ] Optimize images (WebP)
- [ ] Add comments (Giscus)

---

## 🆘 TROUBLESHOOTING

### Vấn đề: Email không gửi được
**Giải pháp:**
1. Check `.env.local` có `RESEND_API_KEY` chưa?
2. Verify domain trong Resend dashboard
3. Check Console logs trong Terminal
4. Try dùng `onboarding@resend.dev` thay vì custom domain

### Vấn đề: Database connection error
**Giải pháp:**
1. Check Supabase project có active không?
2. Verify API keys trong `.env.local`
3. Check RLS policies trong Supabase
4. Try disable RLS để test

### Vấn đề: Build failed
**Giải pháp:**
1. Check `npm run build` locally
2. Check environment variables
3. Check dependencies: `npm install`
4. Check Node version: `node -v` (cần 18+)

### Vấn đề: CI/CD không chạy
**Giải pháp:**
1. Check GitHub Secrets đã add chưa?
2. Check workflow files syntax
3. Check Vercel token còn valid không?
4. Re-run workflow manually

---

## 📞 HỖ TRỢ

**Nếu cần help:**
- GitHub Issues: https://github.com/cuongvongocfe/baolongscrap.vn/issues
- Email: cuongvongocfe@gmail.com
- Discord: (nếu có)

**Useful Links:**
- Resend Docs: https://resend.com/docs
- Supabase Docs: https://supabase.com/docs
- Sentry Docs: https://docs.sentry.io/platforms/javascript/guides/nextjs/
- Next.js Docs: https://nextjs.org/docs

---

**Chúc may mắn! 🚀**

Last updated: 06/10/2025
