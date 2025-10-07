# ✅ DEPLOYMENT FIX CHECKLIST

**Goal:** Fix deployment trong 15 phút

---

## 📝 PRE-WORK (You have this!)

✅ `.env.local` file with all values  
✅ Deployment guide created: `DEPLOYMENT_SETUP_GUIDE.md`

---

## 🎯 MAIN TASKS

### Task 1: Get Vercel Info (5 minutes)

#### A. Get Vercel Token

1. Go to: https://vercel.com/account/tokens
2. Click "Create Token"
3. Name: `GitHub Actions`
4. Click "Create"
5. **COPY TOKEN** → Save to notepad

#### B. Get Project IDs

1. Go to: https://vercel.com/cuongvongocfe/baolongscrap-vn/settings
2. Find "Project ID" → Click Copy → Save
3. Find "Organization ID" → Click Copy → Save

---

### Task 2: Add GitHub Secrets (5 minutes)

**Go to:** https://github.com/cuongvongocfe/baolongscrap.vn/settings/secrets/actions

**Click "New repository secret" và add:**

| #   | Name                          | Value (from .env.local)                    |
| --- | ----------------------------- | ------------------------------------------ |
| 1   | NEXT_PUBLIC_SUPABASE_URL      | `https://qyoojspfuwbjsebmqciv.supabase.co` |
| 2   | NEXT_PUBLIC_SUPABASE_ANON_KEY | `eyJhbGciOiJIUz...` (long key)             |
| 3   | SUPABASE_SERVICE_ROLE_KEY     | `eyJhbGciOiJIUz...` (long key)             |
| 4   | RESEND_API_KEY                | `re_aJcuPrPN_...`                          |
| 5   | EMAIL_FROM                    | `onboarding@resend.dev`                    |
| 6   | EMAIL_TO                      | `baolongscrap@gmail.com`                   |
| 7   | VERCEL_TOKEN                  | [From Task 1A]                             |
| 8   | VERCEL_ORG_ID                 | [From Task 1B]                             |
| 9   | VERCEL_PROJECT_ID             | [From Task 1B]                             |

**After adding, you should see 9 secrets in list!**

---

### Task 3: Add Vercel Environment Variables (5 minutes)

**Go to:** https://vercel.com/cuongvongocfe/baolongscrap-vn/settings/environment-variables

**Click "Add New" và add 6 variables:**

| #   | Key                           | Value                                      | Environments |
| --- | ----------------------------- | ------------------------------------------ | ------------ |
| 1   | NEXT_PUBLIC_SUPABASE_URL      | `https://qyoojspfuwbjsebmqciv.supabase.co` | ✅✅✅ All   |
| 2   | NEXT_PUBLIC_SUPABASE_ANON_KEY | [Long key from .env.local]                 | ✅✅✅ All   |
| 3   | SUPABASE_SERVICE_ROLE_KEY     | [Long key from .env.local]                 | ✅✅✅ All   |
| 4   | RESEND_API_KEY                | `re_aJcuPrPN_...`                          | ✅✅✅ All   |
| 5   | EMAIL_FROM                    | `onboarding@resend.dev`                    | ✅✅✅ All   |
| 6   | EMAIL_TO                      | `baolongscrap@gmail.com`                   | ✅✅✅ All   |

**Important:** Check tất cả 3 boxes: Production, Preview, Development!

---

### Task 4: Trigger Deployment (1 minute)

**Option A - From Terminal:**

```bash
git commit --allow-empty -m "chore: trigger redeploy after secrets"
git push
```

**Option B - From Vercel:**

1. Go to: https://vercel.com/cuongvongocfe/baolongscrap-vn
2. Click "Redeploy" button

---

### Task 5: Verify Success (2 minutes)

#### Check 1: GitHub Actions

**Go to:** https://github.com/cuongvongocfe/baolongscrap.vn/actions

**Wait for workflow to complete (~2-3 minutes)**

**Expected result:**

```
✅ Check Environment Variables - PASSED
✅ Build project - PASSED
✅ Deploy to Vercel (Production) - PASSED
```

#### Check 2: Vercel Dashboard

**Go to:** https://vercel.com/cuongvongocfe/baolongscrap-vn

**Expected result:**

```
✅ Status: Ready
✅ Latest deployment: Success
```

#### Check 3: Production Site

**Visit your site** (from Vercel dashboard URL)

**Test:**

- [ ] Homepage loads ✅
- [ ] Blog page loads ✅
- [ ] No console errors ✅

---

## 🎉 SUCCESS CRITERIA

### All green checkmarks:

- ✅ GitHub secrets added (9 secrets)
- ✅ Vercel env vars added (6 variables)
- ✅ GitHub Actions workflow: PASSED
- ✅ Vercel deployment: Ready
- ✅ Production site: Working

### You're done when:

```
GitHub Actions: ✅ All checks passed
Vercel: ✅ Deployment Ready
Website: ✅ Live and working
```

---

## 🚨 If Something Fails

### Error: "Environment variable not found"

→ Check secret name spelling (case-sensitive)  
→ Make sure you clicked "Add secret"  
→ Re-trigger deployment

### Error: "Build failed"

→ Check GitHub Actions logs for specific error  
→ May need to fix code issue  
→ Try: `npm run build` locally first

### Error: "Vercel token invalid"

→ Create new token from Vercel  
→ Update VERCEL_TOKEN secret in GitHub  
→ Re-trigger deployment

---

## 📚 Detailed Guide

For step-by-step screenshots and troubleshooting:
→ See: `DEPLOYMENT_SETUP_GUIDE.md`

---

## 🎯 START NOW!

**Time:** 15 minutes  
**Difficulty:** Easy (just copy-paste)  
**Impact:** Website goes live! 🚀

### Next Steps:

1. ✅ Get Vercel info (Task 1)
2. ✅ Add GitHub secrets (Task 2)
3. ✅ Add Vercel vars (Task 3)
4. ✅ Trigger deploy (Task 4)
5. ✅ Verify success (Task 5)

**Let's go!** 💪

---

**Created:** October 7, 2025  
**Status:** Ready to execute  
**Expected Result:** Deployment SUCCESS ✅
