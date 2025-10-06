# 🔐 Security Setup Guide

This guide will help you secure your environment variables and API keys.

## ⚠️ CRITICAL: Protect Your API Keys

### Step 1: Check if .env.local is Secure

```bash
# Make sure .env.local is in .gitignore
cat .gitignore | grep ".env*.local"

# Check git history (should be empty)
git log --all --full-history -- .env.local
```

### Step 2: Rotate All API Keys

#### Supabase Keys

1. Go to [Supabase Dashboard](https://app.supabase.com/)
2. Navigate to: Settings → API
3. Click "Generate new key" for:
   - `anon` (public) key
   - `service_role` (secret) key
4. Update `.env.local` with new keys

#### Resend API Key

1. Go to [Resend Dashboard](https://resend.com/api-keys)
2. Delete old API key
3. Create new API key
4. Update `.env.local`

### Step 3: Update Vercel Environment Variables

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Set environment variables
vercel env add SUPABASE_SERVICE_ROLE_KEY production
vercel env add RESEND_API_KEY production
vercel env add NEXT_PUBLIC_GA_MEASUREMENT_ID production
```

### Step 4: Verify Security

```bash
# Run security audit
npm audit

# Fix vulnerabilities
npm audit fix

# Check for exposed secrets (optional)
npx secretlint "**/*"
```

---

## 📋 Environment Variables Checklist

### Required (Production)

- [ ] `NEXT_PUBLIC_SUPABASE_URL`
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [ ] `SUPABASE_SERVICE_ROLE_KEY` (⚠️ Keep secret!)
- [ ] `RESEND_API_KEY` (⚠️ Keep secret!)
- [ ] `EMAIL_FROM`
- [ ] `EMAIL_TO`

### Recommended

- [ ] `NEXT_PUBLIC_GA_MEASUREMENT_ID`
- [ ] `NEXT_PUBLIC_GTM_ID`

### Optional

- [ ] `NEXT_PUBLIC_SITE_URL`
- [ ] `NEXT_PUBLIC_SITE_NAME`
- [ ] `NEXT_PUBLIC_PHONE`
- [ ] `NEXT_PUBLIC_EMAIL`

---

## 🛡️ Security Best Practices

### 1. Never Commit Secrets

```bash
# ❌ NEVER do this
git add .env.local
git commit -m "Add env file"

# ✅ Check before committing
git status
# Make sure .env.local is NOT in the list
```

### 2. Use Different Keys for Each Environment

```bash
# Development
.env.local

# Staging
.env.staging

# Production
Vercel Environment Variables
```

### 3. Rotate Keys Regularly

- Development keys: Every 3 months
- Production keys: Every 6 months
- After team member leaves: Immediately

### 4. Limit Key Permissions

- Use `anon` key for client-side (public)
- Use `service_role` key ONLY on server-side
- Never expose `service_role` key to client

---

## 🚨 What to Do If Keys Are Compromised

### Immediate Actions (Within 1 Hour)

1. **Rotate ALL keys immediately**

   ```bash
   # Supabase: Generate new keys
   # Resend: Delete and create new key
   ```

2. **Review access logs**
   - Check Supabase logs
   - Check Resend logs
   - Look for suspicious activity

3. **Update all environments**

   ```bash
   # Update .env.local
   # Update Vercel env vars
   vercel env rm SUPABASE_SERVICE_ROLE_KEY production
   vercel env add SUPABASE_SERVICE_ROLE_KEY production
   ```

4. **Redeploy**
   ```bash
   vercel --prod
   ```

### Follow-up Actions (Within 24 Hours)

5. **Audit database**
   - Check for unauthorized data access
   - Review Row Level Security policies

6. **Notify stakeholders**
   - Inform team members
   - Document incident

7. **Improve security**
   - Review security practices
   - Add additional monitoring

---

## 🔍 Security Monitoring

### Regular Checks

```bash
# Weekly: Check for vulnerabilities
npm audit

# Monthly: Update dependencies
npm update

# Quarterly: Review access logs
# - Supabase Dashboard → Logs
# - Vercel Analytics → Security
```

### Automated Monitoring

Add to `.github/workflows/security.yml`:

```yaml
name: Security Audit
on:
  schedule:
    - cron: '0 0 * * 0' # Weekly
jobs:
  audit:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: npm audit --audit-level=high
```

---

## 📞 Support

If you suspect a security issue:

- 🚨 Email: security@baolongscrap.vn
- 📖 Read: [SECURITY.md](./SECURITY.md)

---

**Last Updated**: October 6, 2025
