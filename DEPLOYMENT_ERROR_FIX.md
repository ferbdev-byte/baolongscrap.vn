# 🚨 DEPLOYMENT LỖI - HƯỚNG DẪN FIX NHANH

## ❌ Vấn đề hiện tại

GitHub Actions và Vercel deployment đang **FAIL** do **thiếu Environment Variables**.

---

## ✅ Giải pháp (5 phút)

### **Step 1: Add GitHub Secrets**

1. **Mở file `.env.local`** trên máy tính của bạn
2. **Copy tất cả values** (không commit file này!)
3. **Vào GitHub repository:**
   ```
   https://github.com/cuongvongocfe/baolongscrap.vn/settings/secrets/actions
   ```
4. **Click "New repository secret"** và thêm từng biến:

   ```
   Name: NEXT_PUBLIC_SUPABASE_URL
   Value: [paste từ .env.local]
   ```

**Danh sách secrets cần thêm:**

- [ ] `NEXT_PUBLIC_SUPABASE_URL`
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [ ] `SUPABASE_SERVICE_ROLE_KEY`
- [ ] `RESEND_API_KEY`
- [ ] `EMAIL_FROM`
- [ ] `EMAIL_TO`
- [ ] `VERCEL_TOKEN` (lấy từ Vercel Dashboard → Settings → Tokens)
- [ ] `VERCEL_ORG_ID` (lấy từ Vercel project settings)
- [ ] `VERCEL_PROJECT_ID` (lấy từ Vercel project settings)

### **Step 2: Add Vercel Environment Variables**

1. **Vào Vercel Dashboard:**
   ```
   https://vercel.com/dashboard
   ```
2. **Chọn project** `baolongscrap-vn`
3. **Settings → Environment Variables**
4. **Add từng biến** (giống Step 1, trừ VERCEL\_\* vars)

**✅ Important:** Chọn tất cả 3 environments:

- Production
- Preview
- Development

### **Step 3: Trigger Redeploy**

```bash
git commit --allow-empty -m "chore: trigger redeploy after adding secrets"
git push
```

### **Step 4: Verify**

1. **Check GitHub Actions:**
   - https://github.com/cuongvongocfe/baolongscrap.vn/actions
   - Workflow phải chuyển sang **green checkmark** ✅

2. **Check Vercel:**
   - https://vercel.com/cuongvongocfe/baolongscrap-vn
   - Deployment status phải là **Ready** ✅

---

## 🎯 Nếu vẫn lỗi

### **Lỗi: "Environment variable not found"**

**Check lại:**

- Secret name phải **chính xác** (case-sensitive)
- Value không có dấu ngoặc hoặc khoảng trắng thừa
- Đã click "Add secret" để save

### **Lỗi: "Build failed"**

**Test local build:**

```bash
npm run build
```

Nếu local build fail → Fix error trong code trước

### **Lỗi: "Vercel token invalid"**

**Regenerate Vercel token:**

1. https://vercel.com/account/tokens
2. Create new token
3. Update GitHub Secret `VERCEL_TOKEN`

---

## 📚 Chi tiết đầy đủ

Xem file: `docs/VERCEL_DEPLOYMENT_FIX.md`

---

## ⚠️ LƯU Ý QUAN TRỌNG

- ❌ **KHÔNG BAO GIỜ** commit file `.env.local`
- ✅ File `.env.local` phải nằm trong `.gitignore`
- ✅ Chỉ add secrets vào GitHub và Vercel, không commit vào code

---

**Hỗ trợ:** Nếu cần help, check file `VERCEL_DEPLOYMENT_FIX.md` có hướng dẫn chi tiết hơn.
