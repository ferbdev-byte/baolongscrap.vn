# 🔐 Admin Dashboard - Setup Guide

## 📋 Yêu cầu

- Supabase account
- Environment variables đã cấu hình

## 🚀 Setup Admin User

### Option 1: Tạo user qua Supabase Dashboard (Khuyến nghị)

1. **Truy cập Supabase Dashboard:**

   ```
   https://app.supabase.com/
   ```

2. **Chọn project của bạn**

3. **Vào Authentication → Users:**
   - Click **"Add user"** hoặc **"Invite"**
   - Chọn tab **"Create new user"**

4. **Nhập thông tin:**

   ```
   Email: admin@baolongscrap.vn
   Password: [Tạo password mạnh của bạn]
   ```

   **Password khuyến nghị:**
   - Tối thiểu 8 ký tự
   - Bao gồm chữ hoa, chữ thường, số, ký tự đặc biệt
   - Ví dụ: `BaoLong@2025!Admin`

5. **Confirm email:**
   - ✅ Bật "Auto Confirm User" để không cần xác nhận email
   - Hoặc check email và click link xác nhận

6. **Xong!** Bây giờ bạn có thể login với:
   ```
   Email: admin@baolongscrap.vn
   Password: [Password bạn vừa tạo]
   ```

### Option 2: Sử dụng Script Setup

Tạo file `scripts/create-admin.js`:

```javascript
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

async function createAdminUser() {
  const { data, error } = await supabase.auth.admin.createUser({
    email: 'admin@baolongscrap.vn',
    password: 'BaoLong@2025!Admin', // Thay đổi password này
    email_confirm: true, // Auto confirm
    user_metadata: {
      role: 'admin',
      name: 'Admin',
    },
  });

  if (error) {
    console.error('❌ Error creating admin:', error.message);
    return;
  }

  console.log('✅ Admin user created successfully!');
  console.log('📧 Email:', data.user.email);
  console.log('🔑 User ID:', data.user.id);
  console.log('\n🎉 You can now login at: http://localhost:3000/admin/login');
}

createAdminUser();
```

Chạy script:

```bash
node scripts/create-admin.js
```

## 🔑 Login Credentials

Sau khi tạo xong, login tại:

```
http://localhost:3000/admin/login
```

**Default credentials (nếu dùng script):**

```
Email: admin@baolongscrap.vn
Password: BaoLong@2025!Admin
```

⚠️ **QUAN TRỌNG:** Đổi password ngay sau lần đăng nhập đầu tiên!

## 🛡️ Security Best Practices

### 1. Password Requirements

- ✅ Tối thiểu 12 ký tự
- ✅ Bao gồm: chữ hoa, chữ thường, số, ký tự đặc biệt
- ✅ Không dùng thông tin cá nhân
- ✅ Không dùng password đơn giản như "admin123"

### 2. Recommended Password Examples

```
BaoLong@2025#Admin!Secure
Admin$BaoLongScrap_2025
BLS_Admin!Pass@2025
```

### 3. Enable 2FA (Tùy chọn)

Trong Supabase Dashboard:

1. Authentication → Settings
2. Enable "Multi-factor authentication"
3. Yêu cầu admin enable 2FA

## 📱 Password Reset

Nếu quên password:

### Via Supabase Dashboard:

1. Authentication → Users
2. Tìm user admin
3. Click menu (...)
4. "Send password reset email"

### Via Code (API):

```javascript
const { error } = await supabase.auth.resetPasswordForEmail('admin@baolongscrap.vn', {
  redirectTo: 'http://localhost:3000/admin/reset-password',
});
```

## 🔐 Database Security

### Row Level Security (RLS) - Khuyến nghị

Tạo policy trong Supabase:

```sql
-- Enable RLS on your tables
ALTER TABLE blogs ENABLE ROW LEVEL SECURITY;
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

-- Allow authenticated users (admins) full access
CREATE POLICY "Allow authenticated users full access"
ON blogs
FOR ALL
TO authenticated
USING (true);

CREATE POLICY "Allow authenticated users full access"
ON contacts
FOR ALL
TO authenticated
USING (true);

-- Public can only read published blogs
CREATE POLICY "Public can read published blogs"
ON blogs
FOR SELECT
TO anon
USING (published = true);
```

## 🚨 Troubleshooting

### 1. Không thể login

**Lỗi:** "Invalid login credentials"

**Giải pháp:**

- Kiểm tra email và password
- Verify user đã được confirm (check Supabase Dashboard)
- Xóa cookies và thử lại
- Check console log để xem error message

### 2. Redirect loop

**Lỗi:** Redirect liên tục giữa /admin và /admin/login

**Giải pháp:**

- Clear cookies: `document.cookie.split(";").forEach(c => document.cookie = c.replace(/^ +/, "").replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/"));`
- Restart dev server
- Check middleware configuration

### 3. Session expired

**Giải pháp:**

- Login lại
- Check Supabase session settings
- Verify JWT expiration time

## 📊 Admin User Management

### View All Admin Users (SQL)

```sql
SELECT
  id,
  email,
  created_at,
  last_sign_in_at,
  user_metadata->>'role' as role
FROM auth.users
WHERE user_metadata->>'role' = 'admin';
```

### Revoke Admin Access

```sql
UPDATE auth.users
SET user_metadata = jsonb_set(user_metadata, '{role}', '"user"')
WHERE email = 'user@example.com';
```

## 🎯 Next Steps

1. ✅ Tạo admin user
2. ✅ Login vào admin dashboard
3. ✅ Đổi password
4. ✅ Setup 2FA (optional)
5. ✅ Test các chức năng admin

## 📞 Support

Nếu gặp vấn đề:

- Check Supabase logs: Dashboard → Logs
- Check browser console: F12 → Console
- Verify environment variables in `.env.local`

---

**Created:** October 7, 2025  
**Version:** 1.0.0
