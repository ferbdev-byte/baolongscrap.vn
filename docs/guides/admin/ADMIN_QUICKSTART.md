# 🔐 Quick Start - Admin Login

## 🚀 Cách tạo Admin User

### Option 1: Script tự động (Nhanh nhất)

```bash
node scripts/create-admin.js
```

**Default credentials sẽ được tạo:**

- Email: `admin@baolongscrap.vn`
- Password: `BaoLong@2025!Admin`

⚠️ **Nhớ đổi password sau khi login lần đầu!**

### Option 2: Supabase Dashboard (Khuyến nghị cho Production)

1. Vào https://app.supabase.com/
2. Chọn project → Authentication → Users
3. Click "Add user"
4. Nhập:
   - Email: `admin@baolongscrap.vn`
   - Password: [Password mạnh của bạn]
5. ✅ Bật "Auto Confirm User"

## 🔑 Login

Truy cập:

- **Local:** http://localhost:3000/admin/login
- **Production:** https://baolongscrap.vn/admin/login

Nhập:

- Email: `admin@baolongscrap.vn`
- Password: [Password bạn đã tạo]

## 📚 Full Documentation

Xem file [ADMIN_SETUP.md](./ADMIN_SETUP.md) để biết thêm chi tiết về:

- Security best practices
- Password reset
- Troubleshooting
- Database security (RLS)

---

**Quick support:**

- ❌ Lỗi login? → Check Supabase Dashboard → Users
- 🔐 Quên password? → Supabase Dashboard → Send password reset
- 🐛 Bug? → Check browser console (F12)
