# 🚀 GitHub Actions CI/CD Setup Guide

Hướng dẫn setup CI/CD tự động deploy lên Vercel khi push code lên GitHub.

## 📋 Prerequisites

- ✅ GitHub account
- ✅ Vercel account (đã link với GitHub)
- ✅ Repository đã có code

## 🔑 Bước 1: Lấy Vercel Token

### 1.1. Vào Vercel Dashboard
```
https://vercel.com/account/tokens
```

### 1.2. Tạo Token mới
- Click **"Create"**
- Name: `GitHub Actions Deploy Token`
- Scope: **Full Account**
- Expiration: **No Expiration** (hoặc chọn thời gian)
- Click **"Create Token"**

### 1.3. Copy Token
⚠️ **QUAN TRỌNG**: Token chỉ hiện 1 lần! Copy ngay!

Ví dụ token: `vercel_xxxxxxxxxxxxxxxxxxxxxxxxxxxxx`

---

## 🏢 Bước 2: Lấy Vercel Organization & Project IDs

### 2.1. Vào Project Settings
```
https://vercel.com/[your-username]/[project-name]/settings
```

### 2.2. Lấy Project ID
- Trong tab **General**
- Copy **Project ID** (dạng: `prj_xxxxxxxxxxxxx`)

### 2.3. Lấy Organization ID
- Vẫn trong **Settings**
- Scroll xuống phần **"Team Settings"** hoặc **"Account"**
- Copy **Team ID** / **Org ID** (dạng: `team_xxxxxxxxxxxxx`)

Hoặc chạy lệnh trong terminal:
```bash
cd your-project
npx vercel link
# Sau đó check file .vercel/project.json
```

---

## 🔐 Bước 3: Thêm Secrets vào GitHub

### 3.1. Vào Repository Settings
```
https://github.com/[username]/[repo]/settings/secrets/actions
```

### 3.2. Click **"New repository secret"**

### 3.3. Thêm các secrets sau:

#### 🔹 Vercel Secrets (3 secrets)

**Secret 1: VERCEL_TOKEN**
```
Name: VERCEL_TOKEN
Value: vercel_xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

**Secret 2: VERCEL_ORG_ID**
```
Name: VERCEL_ORG_ID
Value: team_xxxxxxxxxxxxx
```

**Secret 3: VERCEL_PROJECT_ID**
```
Name: VERCEL_PROJECT_ID
Value: prj_xxxxxxxxxxxxx
```

#### 🔹 Supabase Secrets (3 secrets)

**Secret 4: NEXT_PUBLIC_SUPABASE_URL**
```
Name: NEXT_PUBLIC_SUPABASE_URL
Value: https://qyoojspfuwbjsebmqciv.supabase.co
```

**Secret 5: NEXT_PUBLIC_SUPABASE_ANON_KEY**
```
Name: NEXT_PUBLIC_SUPABASE_ANON_KEY
Value: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF5b29qc3BmdXdianNlYm1xY2l2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDEyNTI0NTUsImV4cCI6MjA1NjgyODQ1NX0.uw88OxEaGsKXgTkWNxni85DgAs3ia1ySbsuPgzP03vI
```

**Secret 6: SUPABASE_SERVICE_ROLE_KEY**
```
Name: SUPABASE_SERVICE_ROLE_KEY
Value: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF5b29qc3BmdXdianNlYm1xY2l2Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc0MTI1MjQ1NSwiZXhwIjoyMDU2ODI4NDU1fQ.sTmJAfKezDVFSPRk4i414g1Hwarl4HaSj8eXuDTIN04
```

#### 🔹 Resend Email Secrets (3 secrets)

**Secret 7: RESEND_API_KEY**
```
Name: RESEND_API_KEY
Value: re_aJcuPrPN_6QkiMq5C2e54BJszkJNBuqAW
```

**Secret 8: EMAIL_FROM**
```
Name: EMAIL_FROM
Value: onboarding@resend.dev
```

**Secret 9: EMAIL_TO**
```
Name: EMAIL_TO
Value: baolongscrap@gmail.com
```

---

## ✅ Bước 4: Test CI/CD

### 4.1. Commit và Push code
```bash
git add .
git commit -m "feat: Setup GitHub Actions CI/CD"
git push origin master
```

### 4.2. Kiểm tra Actions
- Vào: `https://github.com/[username]/[repo]/actions`
- Sẽ thấy workflow đang chạy
- Đợi build xong (3-5 phút)
- Check Vercel dashboard xem có deploy mới không

---

## 🎉 Hoàn Thành!

Từ giờ, mỗi khi push code lên GitHub:
- ✅ GitHub Actions tự động chạy tests
- ✅ Build project
- ✅ Deploy lên Vercel
- ✅ Website tự động update!

---

## 🔧 Troubleshooting

### Lỗi: "Error: No Project Settings found"
→ Chưa link project với Vercel
→ Chạy: `npx vercel link` trong project

### Lỗi: "Error: Invalid token"
→ Vercel token sai hoặc hết hạn
→ Tạo token mới và update GitHub secret

### Lỗi: Build failed
→ Check logs trong GitHub Actions
→ Có thể thiếu environment variables

---

## 📚 Resources

- [Vercel CLI Docs](https://vercel.com/docs/cli)
- [GitHub Actions Docs](https://docs.github.com/en/actions)
- [Next.js Deployment](https://nextjs.org/docs/deployment)
