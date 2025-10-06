# 🚀 QUICK START: Push lên GitHub

## ✅ CHECKLIST NHANH (5 phút)

### 1️⃣ Kiểm tra bảo mật (CỰC KỲ QUAN TRỌNG)

```bash
# Check .env.local KHÔNG bị commit
git log --all -- .env.local
# ✅ Phải rỗng (không có output)

# Check .env.local KHÔNG trong staged files
git status | grep .env.local
# ✅ Không có kết quả
```

### 2️⃣ Test Build

```bash
npm run build
# ✅ Phải thành công, không có errors
```

### 3️⃣ Format & Lint

```bash
npm run format
npm run lint:fix
# ✅ Auto-fix tất cả issues
```

---

## 📝 COMMIT & PUSH

### Option A: Tự động (KHUYẾN NGHỊ)

```bash
# Sử dụng script tự động
bash pre-push-check.sh

# Script sẽ:
# ✅ Check tất cả
# ✅ Commit tự động
# ✅ Push tự động
```

### Option B: Thủ công

```bash
# 1. Stage files
git add -A

# 2. Commit (Husky tự động check)
git commit -m "feat: implement security and quality improvements

- Add security headers and rate limiting
- Setup code quality tools (Prettier, Husky)
- Add comprehensive documentation

BREAKING CHANGE: ESLint now fails build on errors"

# 3. Push
git push origin master
```

---

## 🎯 COMMIT MESSAGE FORMAT

### Template

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation
- `style` - Formatting
- `refactor` - Code restructure
- `perf` - Performance
- `test` - Tests
- `build` - Build system
- `ci` - CI/CD
- `chore` - Other

### Examples

```bash
git commit -m "feat: add rate limiting middleware"
git commit -m "fix: resolve React hooks violation in RenderMdx"
git commit -m "docs: add security documentation"
git commit -m "style: format all files with Prettier"
```

---

## ⚠️ SAU KHI PUSH

### 1. Check GitHub Actions

```
https://github.com/cuongvongocfe/baolongscrap.vn/actions
```

✅ Build workflow phải pass

### 2. Check Vercel Deployment

```
https://vercel.com/dashboard
```

✅ Deployment phải thành công

### 3. Test Production

```
https://baolongscrap.vn
```

✅ Website phải hoạt động

### 4. QUAN TRỌNG: Rotate API Keys

```
1. Supabase: Generate new keys
2. Resend: Generate new key
3. Update Vercel env vars
```

📖 Chi tiết: `SECURITY_SETUP.md`

---

## 🚨 NẾU GẶP LỖI

### Build Failed

```bash
npm run build
# Đọc lỗi và fix
# Thường là ESLint errors
```

### ESLint Errors

```bash
npm run lint
npm run lint:fix
```

### Commit Message Invalid

```bash
# Format sai
git commit --amend -m "feat: correct message format"
```

### Push Rejected

```bash
# Pull trước khi push
git pull origin master --rebase
git push origin master
```

---

## 📚 TÀI LIỆU CHI TIẾT

- 📋 [PRE_PUSH_CHECKLIST.md](./PRE_PUSH_CHECKLIST.md) - Checklist đầy đủ
- 🔐 [SECURITY_SETUP.md](./SECURITY_SETUP.md) - Hướng dẫn bảo mật
- 🚀 [DEPLOYMENT_GUIDE.md](./DEPLOYMENT_GUIDE.md) - Hướng dẫn deploy
- 💬 [COMMIT_GUIDE.sh](./COMMIT_GUIDE.sh) - Ví dụ commit messages

---

## 🎯 TÓM TẮT

```bash
# Quick check & push
npm run build && \
npm run format && \
git add -A && \
git commit -m "feat: your message" && \
git push origin master
```

**⚠️ LƯU Ý:** Luôn rotate API keys sau lần push đầu tiên!

---

**Created**: October 7, 2025  
**Status**: ✅ Ready to push
