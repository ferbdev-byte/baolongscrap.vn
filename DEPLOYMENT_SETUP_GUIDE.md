# 🚀 FIX DEPLOYMENT - Step by Step Guide

**Issue:** GitHub Actions và Vercel deployment đang FAIL do thiếu environment variables.

**Solution:** Add secrets vào GitHub và Vercel (15 phút)

---

## 📋 Environment Variables Cần Add

Từ file `.env.local`, bạn cần add các variables sau:

### 1. Supabase (Required)

```
NEXT_PUBLIC_SUPABASE_URL=https://qyoojspfuwbjsebmqciv.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF5b29qc3BmdXdianNlYm1xY2l2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDEyNTI0NTUsImV4cCI6MjA1NjgyODQ1NX0.uw88OxEaGsKXgTkWNxni85DgAs3ia1ySbsuPgzP03vI
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF5b29qc3BmdXdianNlYm1xY2l2Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc0MTI1MjQ1NSwiZXhwIjoyMDU2ODI4NDU1fQ.sTmJAfKezDVFSPRk4i414g1Hwarl4HaSj8eXuDTIN04
```

### 2. Resend Email (Required)

```
RESEND_API_KEY=re_aJcuPrPN_6QkiMq5C2e54BJszkJNBuqAW
EMAIL_FROM=onboarding@resend.dev
EMAIL_TO=baolongscrap@gmail.com
```

### 3. Sentry (Optional - for error tracking)

```
NEXT_PUBLIC_SENTRY_DSN=https://3e0ffdc212434a08f2c1df7d03e59931@o4510143701647360.ingest.us.sentry.io/4510143709970432
SENTRY_ORG=baolongscrap
SENTRY_PROJECT=javascript-nextjs
NEXT_PUBLIC_SENTRY_ENVIRONMENT=production
```

### 4. Google Analytics (Optional)

```
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-E54JLWXSZ5
```

### 5. Vercel (Required for GitHub Actions)

```
VERCEL_TOKEN=[Get from Vercel Dashboard]
VERCEL_ORG_ID=[Get from Vercel Project Settings]
VERCEL_PROJECT_ID=[Get from Vercel Project Settings]
```

---

## 🔧 PART 1: Add GitHub Secrets

### Step 1: Get Vercel Token

1. **Vào Vercel Dashboard:**

   ```
   https://vercel.com/account/tokens
   ```

2. **Create New Token:**
   - Click "Create Token"
   - Name: `GitHub Actions Deployment`
   - Scope: Full Account
   - Expiration: No Expiration (hoặc 1 year)
   - Click "Create"
   - **COPY TOKEN** (chỉ hiển thị 1 lần!)

### Step 2: Get Vercel Project IDs

1. **Vào Vercel Project Settings:**

   ```
   https://vercel.com/cuongvongocfe/baolongscrap-vn/settings
   ```

2. **Copy Project ID:**
   - Scroll xuống "Project ID"
   - Click "Copy" button
   - Save vào notepad

3. **Copy Organization ID:**
   - Trong Settings, tìm "Organization ID"
   - Click "Copy"
   - Save vào notepad

### Step 3: Add Secrets to GitHub

1. **Vào GitHub Repository Settings:**

   ```
   https://github.com/cuongvongocfe/baolongscrap.vn/settings/secrets/actions
   ```

2. **Click "New repository secret"**

3. **Add từng secret sau:**

#### Secret 1: NEXT_PUBLIC_SUPABASE_URL

```
Name: NEXT_PUBLIC_SUPABASE_URL
Value: https://qyoojspfuwbjsebmqciv.supabase.co
```

→ Click "Add secret"

#### Secret 2: NEXT_PUBLIC_SUPABASE_ANON_KEY

```
Name: NEXT_PUBLIC_SUPABASE_ANON_KEY
Value: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF5b29qc3BmdXdianNlYm1xY2l2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDEyNTI0NTUsImV4cCI6MjA1NjgyODQ1NX0.uw88OxEaGsKXgTkWNxni85DgAs3ia1ySbsuPgzP03vI
```

→ Click "Add secret"

#### Secret 3: SUPABASE_SERVICE_ROLE_KEY

```
Name: SUPABASE_SERVICE_ROLE_KEY
Value: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF5b29qc3BmdXdianNlYm1xY2l2Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc0MTI1MjQ1NSwiZXhwIjoyMDU2ODI4NDU1fQ.sTmJAfKezDVFSPRk4i414g1Hwarl4HaSj8eXuDTIN04
```

→ Click "Add secret"

#### Secret 4: RESEND_API_KEY

```
Name: RESEND_API_KEY
Value: re_aJcuPrPN_6QkiMq5C2e54BJszkJNBuqAW
```

→ Click "Add secret"

#### Secret 5: EMAIL_FROM

```
Name: EMAIL_FROM
Value: onboarding@resend.dev
```

→ Click "Add secret"

#### Secret 6: EMAIL_TO

```
Name: EMAIL_TO
Value: baolongscrap@gmail.com
```

→ Click "Add secret"

#### Secret 7: VERCEL_TOKEN

```
Name: VERCEL_TOKEN
Value: [Paste token from Step 1]
```

→ Click "Add secret"

#### Secret 8: VERCEL_ORG_ID

```
Name: VERCEL_ORG_ID
Value: [Paste from Step 2]
```

→ Click "Add secret"

#### Secret 9: VERCEL_PROJECT_ID

```
Name: VERCEL_PROJECT_ID
Value: [Paste from Step 2]
```

→ Click "Add secret"

#### (Optional) Secret 10-13: Sentry

```
Name: NEXT_PUBLIC_SENTRY_DSN
Value: https://3e0ffdc212434a08f2c1df7d03e59931@o4510143701647360.ingest.us.sentry.io/4510143709970432

Name: SENTRY_ORG
Value: baolongscrap

Name: SENTRY_PROJECT
Value: javascript-nextjs

Name: NEXT_PUBLIC_SENTRY_ENVIRONMENT
Value: production
```

#### (Optional) Secret 14: Google Analytics

```
Name: NEXT_PUBLIC_GA_MEASUREMENT_ID
Value: G-E54JLWXSZ5
```

### Step 4: Verify GitHub Secrets

Sau khi add xong, bạn sẽ thấy list secrets:

```
✅ NEXT_PUBLIC_SUPABASE_URL
✅ NEXT_PUBLIC_SUPABASE_ANON_KEY
✅ SUPABASE_SERVICE_ROLE_KEY
✅ RESEND_API_KEY
✅ EMAIL_FROM
✅ EMAIL_TO
✅ VERCEL_TOKEN
✅ VERCEL_ORG_ID
✅ VERCEL_PROJECT_ID
```

---

## 🔧 PART 2: Add Vercel Environment Variables

### Step 1: Vào Vercel Project Settings

```
https://vercel.com/cuongvongocfe/baolongscrap-vn/settings/environment-variables
```

### Step 2: Add Variables

Click "Add New" và add từng variable:

#### Variable 1: NEXT_PUBLIC_SUPABASE_URL

```
Key: NEXT_PUBLIC_SUPABASE_URL
Value: https://qyoojspfuwbjsebmqciv.supabase.co
Environments: ✅ Production ✅ Preview ✅ Development
```

→ Click "Save"

#### Variable 2: NEXT_PUBLIC_SUPABASE_ANON_KEY

```
Key: NEXT_PUBLIC_SUPABASE_ANON_KEY
Value: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF5b29qc3BmdXdianNlYm1xY2l2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDEyNTI0NTUsImV4cCI6MjA1NjgyODQ1NX0.uw88OxEaGsKXgTkWNxni85DgAs3ia1ySbsuPgzP03vI
Environments: ✅ Production ✅ Preview ✅ Development
```

→ Click "Save"

#### Variable 3: SUPABASE_SERVICE_ROLE_KEY

```
Key: SUPABASE_SERVICE_ROLE_KEY
Value: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InF5b29qc3BmdXdianNlYm1xY2l2Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc0MTI1MjQ1NSwiZXhwIjoyMDU2ODI4NDU1fQ.sTmJAfKezDVFSPRk4i414g1Hwarl4HaSj8eXuDTIN04
Environments: ✅ Production ✅ Preview ✅ Development
```

→ Click "Save"

#### Variable 4: RESEND_API_KEY

```
Key: RESEND_API_KEY
Value: re_aJcuPrPN_6QkiMq5C2e54BJszkJNBuqAW
Environments: ✅ Production ✅ Preview ✅ Development
```

→ Click "Save"

#### Variable 5: EMAIL_FROM

```
Key: EMAIL_FROM
Value: onboarding@resend.dev
Environments: ✅ Production ✅ Preview ✅ Development
```

→ Click "Save"

#### Variable 6: EMAIL_TO

```
Key: EMAIL_TO
Value: baolongscrap@gmail.com
Environments: ✅ Production ✅ Preview ✅ Development
```

→ Click "Save"

#### (Optional) Variables 7-10: Sentry

```
NEXT_PUBLIC_SENTRY_DSN
SENTRY_ORG
SENTRY_PROJECT
NEXT_PUBLIC_SENTRY_ENVIRONMENT=production
```

#### (Optional) Variable 11: Google Analytics

```
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-E54JLWXSZ5
```

---

## 🚀 PART 3: Trigger Redeploy

### Option 1: Từ GitHub (Recommended)

```bash
# Trong terminal local
git commit --allow-empty -m "chore: trigger redeploy after adding secrets"
git push
```

### Option 2: Từ Vercel Dashboard

1. Vào: https://vercel.com/cuongvongocfe/baolongscrap-vn
2. Tab "Deployments"
3. Click vào latest deployment
4. Click "Redeploy" button

---

## ✅ PART 4: Verify Deployment

### Step 1: Check GitHub Actions

1. Vào: https://github.com/cuongvongocfe/baolongscrap.vn/actions
2. Chờ workflow chạy (~2-3 minutes)
3. Kiểm tra status:
   - ✅ "Check Environment Variables" - Should PASS
   - ✅ "Build project" - Should PASS
   - ✅ "Deploy to Vercel" - Should PASS

### Step 2: Check Vercel

1. Vào: https://vercel.com/cuongvongocfe/baolongscrap-vn
2. Check deployment status:
   - Should show "Ready" with green checkmark ✅

### Step 3: Check Production Site

```
https://baolongscrap.vn (or your Vercel URL)
```

Test các features:

- [ ] Homepage loads
- [ ] Blog pages load
- [ ] Contact form works
- [ ] Admin dashboard accessible (if auth not yet implemented)
- [ ] Comments system works

---

## 🔍 Troubleshooting

### Issue 1: "Environment variable not found"

**Check:**

1. Secret name chính xác (case-sensitive)
2. Value không có dấu ngoặc thừa
3. Đã click "Add secret" để save

**Fix:**

- Edit secret trong GitHub
- Re-trigger deployment

### Issue 2: "Build still failing"

**Check GitHub Actions logs:**

```
https://github.com/cuongvongocfe/baolongscrap.vn/actions
```

Look for specific error message và fix accordingly.

### Issue 3: "Vercel deployment timeout"

**Try:**

1. Redeploy từ Vercel dashboard
2. Check Vercel logs cho specific error

---

## 📋 Checklist

### GitHub Secrets Added:

- [ ] NEXT_PUBLIC_SUPABASE_URL
- [ ] NEXT_PUBLIC_SUPABASE_ANON_KEY
- [ ] SUPABASE_SERVICE_ROLE_KEY
- [ ] RESEND_API_KEY
- [ ] EMAIL_FROM
- [ ] EMAIL_TO
- [ ] VERCEL_TOKEN
- [ ] VERCEL_ORG_ID
- [ ] VERCEL_PROJECT_ID

### Vercel Environment Variables Added:

- [ ] NEXT_PUBLIC_SUPABASE_URL
- [ ] NEXT_PUBLIC_SUPABASE_ANON_KEY
- [ ] SUPABASE_SERVICE_ROLE_KEY
- [ ] RESEND_API_KEY
- [ ] EMAIL_FROM
- [ ] EMAIL_TO

### Deployment:

- [ ] Triggered redeploy
- [ ] GitHub Actions passed
- [ ] Vercel deployment successful
- [ ] Production site working

---

## 🎉 Success!

Nếu tất cả steps đều pass:

- ✅ GitHub Actions workflow: GREEN ✓
- ✅ Vercel deployment: Ready ✓
- ✅ Production site: Live ✓

**Congratulations! Website is now deployed!** 🚀

---

## 📞 Need Help?

**Documentation:**

- Full troubleshooting: `docs/VERCEL_DEPLOYMENT_FIX.md`
- Action plan: `ACTION_PLAN.md`

**Quick Commands:**

```bash
# Check local build
npm run build

# Trigger redeploy
git commit --allow-empty -m "chore: redeploy"
git push

# Check deployment status
# Visit: https://github.com/cuongvongocfe/baolongscrap.vn/actions
```

---

**Created:** October 7, 2025  
**Status:** Ready to execute  
**Time Required:** ~15 minutes

---

🎯 **START HERE:** Follow Part 1, then Part 2, then Part 3!
