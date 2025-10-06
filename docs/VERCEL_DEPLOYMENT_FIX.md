# 🔧 Fix: Vercel Deployment Errors

## ❌ Lỗi hiện tại

GitHub Actions shows:

- ❌ Deploy to Vercel / deploy (push) - Failing after 1m
- ❌ Tests and Quality Checks / test (18.x) (push) - Failing after 54s
- ❌ Vercel - Deployment has failed

---

## 🔍 Nguyên nhân thường gặp

### 1. **Thiếu Environment Variables trong GitHub Secrets**

Build cần các environment variables sau:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `RESEND_API_KEY`
- `EMAIL_FROM`
- `EMAIL_TO`
- `VERCEL_TOKEN`
- `VERCEL_ORG_ID`
- `VERCEL_PROJECT_ID`

### 2. **Environment Variables không set trong Vercel**

Vercel project cũng cần các biến môi trường giống GitHub.

### 3. **Build command fails**

Next.js build có thể fail do:

- ESLint errors
- TypeScript errors
- Missing dependencies
- contentlayer generation errors

---

## ✅ Giải pháp

### **Step 1: Kiểm tra GitHub Secrets**

1. Vào repository GitHub: `https://github.com/cuongvongocfe/baolongscrap.vn`
2. Settings → Secrets and variables → Actions
3. Kiểm tra các secrets sau có tồn tại không:

**Required Secrets:**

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

**Nếu thiếu, thêm từ file `.env.local`:**

```bash
# Copy từ .env.local
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxxx...
SUPABASE_SERVICE_ROLE_KEY=eyJxxx...
RESEND_API_KEY=re_xxx...
EMAIL_FROM=noreply@baolongscrap.vn
EMAIL_TO=your-email@example.com
```

**Vercel Secrets:**

- Vào Vercel Dashboard → Settings → Tokens
- Tạo token mới (nếu chưa có)
- Copy và paste vào GitHub Secrets

### **Step 2: Kiểm tra Vercel Environment Variables**

1. Vào Vercel Dashboard: `https://vercel.com/dashboard`
2. Chọn project `baolongscrap-vn`
3. Settings → Environment Variables
4. Thêm tất cả biến môi trường (giống GitHub Secrets)

**Important:** Chọn môi trường đúng:

- ✅ Production
- ✅ Preview
- ✅ Development

### **Step 3: Test Build Local**

Trước khi push, test build local:

```bash
# Clean build
npm run build

# Nếu có lỗi, fix trước khi push
```

**Common errors:**

**A. ESLint errors:**

```bash
npm run lint:fix
```

**B. contentlayer errors:**

```bash
# Delete cache
rm -rf .contentlayer .next
npm run build
```

**C. Missing dependencies:**

```bash
npm install
```

### **Step 4: Re-run GitHub Actions**

Sau khi add secrets:

1. Vào GitHub repository
2. Actions tab
3. Click vào failed workflow
4. Click "Re-run all jobs"

### **Step 5: Force Redeploy Vercel**

Nếu GitHub Actions pass nhưng Vercel vẫn fail:

**Option A: Redeploy từ Vercel Dashboard:**

1. Vào Vercel Dashboard
2. Deployments tab
3. Click "Redeploy" trên deployment mới nhất

**Option B: Force push:**

```bash
git commit --allow-empty -m "chore: trigger redeploy"
git push
```

---

## 🎯 Quick Fix

### **Nếu bạn chưa add GitHub Secrets:**

```bash
# 1. Get values from .env.local
cat .env.local

# 2. Add to GitHub:
# - Go to: https://github.com/cuongvongocfe/baolongscrap.vn/settings/secrets/actions
# - Click "New repository secret"
# - Add each variable one by one

# 3. Add to Vercel:
# - Go to: https://vercel.com/cuongvongocfe/baolongscrap-vn/settings/environment-variables
# - Add same variables

# 4. Re-run deployment:
git commit --allow-empty -m "chore: trigger redeploy after adding secrets"
git push
```

---

## 📊 Debugging

### **Check GitHub Actions logs:**

1. Go to: https://github.com/cuongvongocfe/baolongscrap.vn/actions
2. Click on failed workflow
3. Xem log chi tiết để tìm lỗi cụ thể

**Common log errors:**

**Error: "Environment variable not found"**

```
Error: NEXT_PUBLIC_SUPABASE_URL is not defined
```

→ **Fix:** Add missing secret to GitHub

**Error: "Command failed: npm run build"**

```
Error: Build failed
```

→ **Fix:** Run `npm run build` locally để xem lỗi cụ thể

**Error: "Vercel token invalid"**

```
Error: Invalid token
```

→ **Fix:** Regenerate Vercel token và update GitHub Secret

### **Check Vercel logs:**

1. Go to: https://vercel.com/cuongvongocfe/baolongscrap-vn
2. Click on failed deployment
3. View "Build Logs" tab

---

## 🔐 Security Note

**⚠️ IMPORTANT:**

- ❌ **NEVER** commit `.env.local` to git
- ❌ **NEVER** hardcode secrets in code
- ✅ **ALWAYS** use environment variables
- ✅ **ALWAYS** add `.env*.local` to `.gitignore`

---

## ✅ Verification Checklist

After fixing:

- [ ] GitHub Actions workflow passes (green checkmark)
- [ ] Vercel deployment succeeds
- [ ] Production site is live: https://baolongscrap.vn
- [ ] No errors in Vercel logs
- [ ] All environment variables set correctly
- [ ] Test site functionality (contact form, blog comments, etc.)

---

## 🚀 Next Steps

Once deployment succeeds:

1. **Test production site:**
   - Homepage loads correctly
   - Blog pages work
   - Contact form works
   - Admin dashboard accessible

2. **Monitor Vercel:**
   - Check performance metrics
   - Check error logs
   - Setup alerts

3. **Update README:**
   - Add deployment badge
   - Update live URL

---

## 📝 Common Commands

```bash
# Check if secrets are working (in GitHub Actions)
env | grep NEXT_PUBLIC

# Force new deployment
git commit --allow-empty -m "chore: trigger deployment"
git push

# View Vercel deployments
npx vercel ls

# View Vercel logs
npx vercel logs [deployment-url]
```

---

**Created:** October 7, 2025  
**Status:** 🔧 TROUBLESHOOTING  
**Priority:** 🔴 HIGH

---

🎯 **Fix order:** GitHub Secrets → Vercel Env Vars → Redeploy → Test
