# 🎯 Hướng Dẫn Lấy Google Analytics 4 Measurement ID

## Bước 1: Truy cập Google Analytics

1. Mở trình duyệt và truy cập: **https://analytics.google.com/**
2. Đăng nhập bằng tài khoản Google của bạn
   - Nếu chưa có tài khoản, đăng ký miễn phí tại: https://accounts.google.com/

## Bước 2: Tạo Google Analytics Account (Nếu chưa có)

### Nếu lần đầu sử dụng GA:

1. Click nút **"Start measuring"** hoặc **"Bắt đầu đo lường"**
2. Điền thông tin Account:
   ```
   Account name: Bảo Long Scrap
   ☑️ Account data sharing settings (tích hết các ô)
   ```
3. Click **"Next"** / **"Tiếp theo"**

## Bước 3: Tạo Property (GA4)

1. **Property name:** `Bảo Long Scrap Website`
2. **Reporting time zone:**
   - Chọn: `(GMT+07:00) Indochina Time - Ho Chi Minh`
   - Hoặc tìm: `Vietnam`
3. **Currency:**
   - Chọn: `Vietnamese Dong (₫)`
   - Hoặc: `US Dollar ($)` nếu muốn
4. Click **"Next"** / **"Tiếp theo"**

## Bước 4: Điền Business Information

1. **Industry category:**
   - Chọn: `Business and Industrial Markets`
   - Hoặc: `Other`
2. **Business size:**
   - Chọn: `Small - 1 to 10 employees`
3. **How you plan to use Google Analytics:**
   - ☑️ Examine user behavior
   - ☑️ Measure advertising ROI
   - ☑️ Get insights into customer base
4. Click **"Create"** / **"Tạo"**
5. Đồng ý với Terms of Service (tích 2 ô)
6. Click **"I Accept"** / **"Chấp nhận"**

## Bước 5: Tạo Data Stream (Web)

Sau khi tạo Property, bạn sẽ thấy màn hình "Choose a platform":

1. Click nút **"Web"** (biểu tượng màn hình máy tính)
2. Điền thông tin:

   ```
   Website URL: https://baolongscrap.vn
   Stream name: Bảo Long Scrap Website

   ☑️ Enable enhanced measurement (BẬT LÊN - quan trọng!)
   ```

3. Click **"Create stream"** / **"Tạo luồng dữ liệu"**

## Bước 6: Lấy Measurement ID ⭐

Sau khi tạo stream, bạn sẽ thấy màn hình **"Web stream details"**:

### Cách 1: Trong Web Stream Details

```
┌─────────────────────────────────────────┐
│  Web stream details                     │
├─────────────────────────────────────────┤
│                                         │
│  MEASUREMENT ID                         │
│  G-XXXXXXXXXX  📋                       │  ← COPY CÁI NÀY!
│                                         │
│  Stream name: Bảo Long Scrap Website    │
│  Stream URL: https://baolongscrap.vn    │
│  Stream ID: 1234567890                  │
│                                         │
└─────────────────────────────────────────┘
```

**Click vào icon 📋 để copy Measurement ID**

### Cách 2: Tìm lại sau này

Nếu bạn đóng màn hình:

1. Vào **Admin** (bánh răng ⚙️ ở góc dưới bên trái)
2. Cột **Property** → Click **Data Streams**
3. Click vào stream **"Bảo Long Scrap Website"**
4. Xem **Measurement ID** ở đầu trang

## Bước 7: Thêm vào Project

### 1. Mở file `.env.local`

Trong VS Code, mở file `.env.local` (nằm ở thư mục gốc của project)

### 2. Thêm Measurement ID

Tìm dòng này:

```bash
# Google Analytics 4
NEXT_PUBLIC_GA_MEASUREMENT_ID=""
```

Thay thế bằng ID của bạn (giữ nguyên dấu ngoặc kép):

```bash
# Google Analytics 4
NEXT_PUBLIC_GA_MEASUREMENT_ID="G-XXXXXXXXXX"
```

**⚠️ Lưu ý:**

- ✅ Đúng: `NEXT_PUBLIC_GA_MEASUREMENT_ID="G-ABC123XYZ"`
- ❌ Sai: `NEXT_PUBLIC_GA_MEASUREMENT_ID=G-ABC123XYZ` (thiếu dấu ngoặc kép)
- ❌ Sai: `GA_MEASUREMENT_ID="G-ABC123XYZ"` (thiếu prefix NEXT*PUBLIC*)

### 3. Lưu file (Ctrl + S)

## Bước 8: Restart Development Server

### Trong terminal, dừng server hiện tại:

- Nhấn **Ctrl + C** để dừng server

### Chạy lại server:

```bash
npm run dev
```

Hoặc trong VS Code:

1. Mở Terminal (Ctrl + `)
2. Gõ: `npm run dev`
3. Đợi server start: `✓ Ready in X.Xs`

## Bước 9: Kiểm Tra Hoạt Động

### 1. Mở website:

```
http://localhost:3000
```

### 2. Mở Chrome DevTools:

- Nhấn **F12** hoặc **Ctrl + Shift + I**
- Chọn tab **Console**

### 3. Kiểm tra GA4 đã load:

Gõ trong Console:

```javascript
window.gtag;
```

**Kết quả:**

- ✅ Hiện `function gtag()` → GA4 đã load thành công
- ❌ Hiện `undefined` → GA4 chưa load, check lại Measurement ID

### 4. Xem Cookie Consent Banner:

Bạn sẽ thấy banner ở cuối trang:

```
┌────────────────────────────────────────┐
│ 🍪 Chúng tôi sử dụng cookies          │
│                                        │
│ [Chấp nhận] [Từ chối] [Tìm hiểu thêm]│
└────────────────────────────────────────┘
```

Click **"Chấp nhận"** để enable Analytics

## Bước 10: Xem Real-time Data trong GA4

### 1. Quay lại Google Analytics:

```
https://analytics.google.com/
```

### 2. Vào Realtime Report:

- Sidebar bên trái → Click **"Reports"**
- Click **"Realtime"**

### 3. Kiểm tra:

Bạn sẽ thấy:

```
┌─────────────────────────────────────┐
│  Realtime                           │
├─────────────────────────────────────┤
│                                     │
│  Users in last 30 minutes           │
│           1                         │  ← Đây là bạn!
│                                     │
│  Users by page title and screen...  │
│  Bảo Long Scrap                  1  │
│                                     │
└─────────────────────────────────────┘
```

### 4. Test các events:

Trong website local, thực hiện các hành động:

- Click vào nút "Liên hệ"
- Click số điện thoại
- Navigate giữa các trang
- Mở contact popup

Trong GA4 Realtime, bạn sẽ thấy events xuất hiện trong vài giây!

## Bước 11: Xem Debug View (Optional)

Để xem chi tiết hơn:

### 1. Bật Debug Mode:

Thêm vào `.env.local`:

```bash
NEXT_PUBLIC_GA_DEBUG=true
```

### 2. Trong GA4:

- Click **"Configure"** ở sidebar
- Click **"DebugView"**

### 3. Xem events chi tiết:

Bạn sẽ thấy mọi event được track real-time với đầy đủ parameters!

## 🎉 Hoàn Thành!

### Checklist:

- ✅ Tạo GA4 Account và Property
- ✅ Tạo Web Data Stream
- ✅ Copy Measurement ID
- ✅ Thêm vào `.env.local`
- ✅ Restart dev server
- ✅ Test trên localhost
- ✅ Xác nhận trong GA4 Realtime
- ✅ Thấy cookie consent banner
- ✅ Accept cookies và test tracking

## 📸 Screenshots Hướng Dẫn

### Screenshot 1: Trang chủ GA4

```
https://analytics.google.com/
└─> Click "Start measuring" hoặc "Admin"
```

### Screenshot 2: Property Settings

```
Admin → Property column → Data Streams
└─> Xem danh sách streams
```

### Screenshot 3: Web Stream Details

```
Click vào stream name
└─> MEASUREMENT ID: G-XXXXXXXXXX (copy ở đây)
```

## ❓ Troubleshooting

### Problem 1: Không tìm thấy Measurement ID

**Solution:**

1. Đảm bảo bạn đang ở đúng Property
2. Click **Admin** → **Data Streams**
3. Nếu không có stream nào → Click **Add stream** → **Web**

### Problem 2: GA4 không track

**Solution:**

1. Check Measurement ID đúng format: `G-XXXXXXXXXX`
2. Check có dấu ngoặc kép: `"G-XXXXXXXXXX"`
3. Check prefix: `NEXT_PUBLIC_GA_MEASUREMENT_ID`
4. Restart server: Ctrl+C → npm run dev
5. Clear browser cache: Ctrl+Shift+Del
6. Accept cookie consent banner

### Problem 3: Không thấy data trong Realtime

**Solution:**

1. Đợi 30 giây - 1 phút
2. Click "Chấp nhận" trong cookie banner
3. Check Console có lỗi không
4. Refresh page vài lần
5. Verify `window.gtag` tồn tại trong Console

## 🔗 Useful Links

- **GA4 Home:** https://analytics.google.com/
- **GA4 Documentation:** https://support.google.com/analytics/answer/9304153
- **Debug View Guide:** https://support.google.com/analytics/answer/7201382
- **Event Reference:** https://support.google.com/analytics/answer/9267735

## 📞 Cần Hỗ Trợ?

Nếu gặp vấn đề, hãy:

1. Check ANALYTICS_GUIDE.md trong project
2. Check Console log (F12) xem có lỗi
3. Verify `.env.local` đã save và restart server
4. Test với `window.gtag` trong Console

---

**Cập nhật:** October 7, 2025  
**Version:** 1.0.0
