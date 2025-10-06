# ✅ PRE-PUSH CHECKLIST

## 🔍 KIỂM TRA TRƯỚC KHI PUSH LÊN GITHUB

Checklist này giúp đảm bảo code của bạn sẵn sàng cho production và không có lỗi nghiêm trọng.

---

## 🚨 CRITICAL CHECKS (BẮT BUỘC)

### 1. ⚠️ Kiểm tra .env.local KHÔNG bị commit

```bash
# Kiểm tra git history
git log --all --full-history -- .env.local

# Kết quả phải RỖNG (không có output)
# Nếu có output → .env.local đã bị commit → XÓA NGAY!
```

**Nếu .env.local đã bị commit:**

```bash
# XÓA khỏi git history (NGUY HIỂM - backup trước)
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch .env.local" \
  --prune-empty --tag-name-filter cat -- --all

# Force push (cẩn thận!)
git push origin --force --all
```

### 2. 🔐 Kiểm tra API Keys không bị lộ

```bash
# Tìm kiếm các pattern nguy hiểm
git diff HEAD | grep -i "api_key\|apikey\|secret\|password\|token"

# Không được có kết quả trong các file commit
```

### 3. ✅ Build thành công

```bash
# Test production build
npm run build

# Phải thấy:
# ✓ Compiled successfully
# ✓ Generating static pages
# ✓ Collecting page data
# ✓ Finalizing page optimization
```

### 4. 🧪 ESLint không có errors

```bash
npm run lint

# Warnings OK, nhưng KHÔNG được có Errors
```

### 5. 🎨 Code đã được format

```bash
npm run format:check

# Nếu có warnings, chạy:
npm run format
```

---

## 📋 RECOMMENDED CHECKS (NÊN KIỂM TRA)

### 6. 📦 Dependencies không có vulnerabilities nghiêm trọng

```bash
npm audit

# Kiểm tra:
# - Critical vulnerabilities: 0
# - High vulnerabilities: < 5 (acceptable)
```

**Nếu có critical vulnerabilities:**

```bash
npm audit fix
# Hoặc
npm audit fix --force
```

### 7. 🔍 Kiểm tra files staged

```bash
git status

# Đảm bảo:
# ❌ KHÔNG có .env.local
# ❌ KHÔNG có node_modules/
# ❌ KHÔNG có .next/
# ❌ KHÔNG có build artifacts
# ✅ CHỈ có source code và docs
```

### 8. 📝 Commit message hợp lệ

```bash
# Test commitlint (nếu đã commit)
npx commitlint --from=HEAD~1

# Hoặc test message trước khi commit
echo "feat: your message" | npx commitlint
```

### 9. 🔄 Branch đã update với remote

```bash
# Fetch latest từ remote
git fetch origin

# Kiểm tra difference
git status

# Nếu behind, pull trước
git pull origin master --rebase
```

### 10. 🧹 Không có console.log debug

```bash
# Tìm console.log trong code
git diff HEAD | grep -n "console.log\|console.warn\|debugger"

# Xóa các debug code không cần thiết
```

---

## 🛡️ SECURITY CHECKS

### 11. 🔐 Environment Variables

```bash
# Kiểm tra .gitignore
cat .gitignore | grep -E "\.env|node_modules|\.next"

# Phải có:
# .env*.local
# node_modules/
# .next/
```

### 12. 🔑 Sensitive Data

```bash
# Tìm hardcoded secrets
git diff HEAD | grep -iE "password|secret|api.?key|token|credentials"

# KHÔNG được có sensitive data trong code
```

### 13. 📜 Headers & CORS

```bash
# Kiểm tra security headers trong next.config.js
cat next.config.js | grep -A 50 "async headers()"

# Phải có:
# - Strict-Transport-Security
# - X-Frame-Options
# - Content-Security-Policy
```

---

## 🧪 TESTING CHECKS (Nếu có tests)

### 14. All tests pass

```bash
# Chạy tests (nếu đã setup)
npm test

# Phải pass 100%
```

### 15. Coverage đủ (nếu yêu cầu)

```bash
npm run test:coverage

# Coverage > 80% (recommended)
```

---

## 📊 PERFORMANCE CHECKS

### 16. Bundle size không quá lớn

```bash
npm run analyze

# Kiểm tra:
# - First Load JS < 150KB (ideal)
# - Total bundle size hợp lý
```

### 17. Lighthouse score

```bash
# Chạy local và test
npm run build && npm run start

# Sau đó test với Lighthouse
# - Performance: > 90
# - Accessibility: > 90
# - Best Practices: > 90
# - SEO: > 90
```

---

## 📝 DOCUMENTATION CHECKS

### 18. README.md updated

```bash
# Kiểm tra README có đầy đủ:
# - Setup instructions
# - Environment variables
# - Scripts available
# - Deployment guide
```

### 19. CHANGELOG.md updated

```bash
# Thêm changes vào CHANGELOG.md
# Format:
# ## [Version] - Date
# ### Added/Changed/Fixed
```

### 20. API docs updated (nếu có API changes)

```bash
# Kiểm tra API.md
# - Endpoints mới
# - Request/Response format
# - Error codes
```

---

## 🚀 FINAL CHECKS BEFORE PUSH

### ✅ Final Checklist

- [ ] .env.local KHÔNG bị commit
- [ ] API keys KHÔNG bị lộ
- [ ] Build thành công (npm run build)
- [ ] ESLint pass (npm run lint)
- [ ] Code đã format (npm run format)
- [ ] Dependencies secure (npm audit)
- [ ] Files staged đúng (git status)
- [ ] Commit message hợp lệ
- [ ] Branch updated với remote
- [ ] Không có debug code
- [ ] .gitignore đầy đủ
- [ ] Security headers configured
- [ ] Tests pass (nếu có)
- [ ] Documentation updated
- [ ] CHANGELOG.md updated

---

## 🎯 PUSH WORKFLOW

### Option 1: Direct Push (Nếu bạn là owner)

```bash
# 1. Stage changes
git add -A

# 2. Commit (Husky sẽ tự động check)
git commit -m "feat: implement security and quality improvements"

# 3. Push
git push origin master
```

### Option 2: Feature Branch + PR (RECOMMENDED)

```bash
# 1. Create feature branch
git checkout -b feat/security-improvements

# 2. Stage changes
git add -A

# 3. Commit
git commit -m "feat: implement security and quality improvements

- Add security headers and rate limiting
- Setup code quality tools (Prettier, Husky)
- Add comprehensive documentation
- Fix ESLint configuration"

# 4. Push to feature branch
git push origin feat/security-improvements

# 5. Create Pull Request trên GitHub
# 6. Review và merge
```

---

## 🔍 POST-PUSH CHECKS

### Sau khi push thành công:

1. **Kiểm tra GitHub Actions**

```
https://github.com/cuongvongocfe/baolongscrap.vn/actions
```

- Build workflow phải pass
- Deployment phải thành công

2. **Kiểm tra Vercel Deployment**

```
https://vercel.com/dashboard
```

- Production deployment successful
- Preview deployment working

3. **Test Production Site**

```
https://baolongscrap.vn
```

- Site loads correctly
- No console errors
- All features working

4. **Verify Environment Variables (Vercel)**

```
Vercel Dashboard → Settings → Environment Variables
```

- All required env vars present
- Production values correct

---

## 🚨 ROLLBACK PLAN (Nếu có vấn đề)

### Nếu push gặp lỗi:

```bash
# 1. Rollback commit
git reset --soft HEAD~1

# 2. Fix issues
# ... make fixes ...

# 3. Commit lại
git add -A
git commit -m "fix: resolve issues"

# 4. Push again
git push origin master
```

### Nếu production bị break:

```bash
# 1. Revert commit nhanh
git revert HEAD
git push origin master

# 2. Hoặc rollback trên Vercel Dashboard
# Vercel → Deployments → Previous deployment → Promote to Production
```

---

## 📞 SUPPORT

Nếu gặp vấn đề:

- 📖 Xem: [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md)
- 🔐 Security: [SECURITY_SETUP.md](./SECURITY_SETUP.md)
- 🐛 Issues: https://github.com/cuongvongocfe/baolongscrap.vn/issues

---

**Last Updated**: October 7, 2025

✅ Checklist này giúp đảm bảo code chất lượng và an toàn trước khi deploy!
