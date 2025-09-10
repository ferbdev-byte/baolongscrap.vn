# 📊 Local Analytics System - Hướng Dẫn Sử Dụng

## 🎯 Tổng quan
Hệ thống Analytics tự xây dựng để theo dõi lượng truy cập trực tiếp từ project mà không cần Google Analytics.

## ✨ Tính năng chính

### 📈 **Tracking tự động:**
- ✅ **Page Views**: Theo dõi mỗi lần xem trang
- ✅ **Unique Visitors**: Đếm người dùng duy nhất
- ✅ **Session Tracking**: Theo dõi phiên làm việc
- ✅ **Time on Page**: Thời gian ở lại trang
- ✅ **Scroll Depth**: Độ sâu cuộn trang (25%, 50%, 75%, 90%)
- ✅ **Blog Clicks**: Click vào bài viết
- ✅ **Event Tracking**: Các sự kiện tùy chỉnh

### 📊 **Dashboard Real-time:**
- ✅ **Live Stats Widget** (góc trên bên phải)
- ✅ **Full Analytics Dashboard** (button "📊 Analytics" góc dưới trái)
- ✅ **Historical Data** (1 ngày, 7 ngày, 30 ngày)

## 🚀 Cách sử dụng

### 1. **Xem Stats Real-time**
- **Live Counter** ở góc trên bên phải hiển thị:
  - 👁️ Page views hôm nay
  - 👥 Số visitors unique
  - ⏱️ Thời gian session hiện tại

### 2. **Mở Analytics Dashboard**
- Click button **"📊 Analytics"** ở góc dưới bên trái
- Dashboard hiển thị:
  - **Stats Cards**: Tổng quan số liệu
  - **Top Pages**: Trang được xem nhiều nhất
  - **Top Events**: Sự kiện phổ biến
  - **Recent Activity**: Hoạt động gần đây

### 3. **Filter dữ liệu**
- Chọn time range: 1 ngày, 7 ngày, 30 ngày
- Dashboard tự động refresh theo selection

## 💾 Lưu trữ dữ liệu

### **Local Storage (Client-side):**
- Lưu trữ 1000 records gần nhất
- Dữ liệu persist khi refresh browser
- Instant access, không cần API call

### **Server-side Storage:**
- File `analytics-data.json` ở root project
- API endpoint: `/api/analytics`
- Lưu trữ 10,000 records gần nhất
- Backup và historical data

## 📊 Metrics được track

### **Basic Metrics:**
- **Page Views**: Số lượt xem trang
- **Unique Visitors**: Người dùng duy nhất (based on localStorage ID)
- **Sessions**: Phiên làm việc (session storage)
- **Time on Page**: Thời gian ở lại từng trang

### **Engagement Metrics:**
- **Scroll Depth**: Mức độ cuộn trang
- **Blog Clicks**: Click vào blog posts
- **Session Duration**: Thời lượng phiên làm việc
- **Page Bounces**: Trang thoát nhanh

### **Technical Info:**
- **User Agent**: Thông tin browser
- **Screen Resolution**: Độ phân giải màn hình
- **Language**: Ngôn ngữ browser
- **Timezone**: Múi giờ
- **Referrer**: Trang giới thiệu

## 🔧 API Endpoints

### **POST /api/analytics**
Gửi tracking data:
```javascript
{
  "type": "pageview" | "event",
  "visitorId": "visitor_xxx",
  "sessionId": "session_xxx", 
  "pagePath": "/",
  "pageTitle": "Homepage",
  "timestamp": "2025-01-01T00:00:00.000Z"
}
```

### **GET /api/analytics**
Lấy analytics data:
```
GET /api/analytics?days=7&type=pageview
```

## 📱 Components được sử dụng

### **Core Components:**
- `AnalyticsTracker`: Auto tracking page views & time
- `ScrollTracker`: Track scroll behavior
- `AnalyticsDashboard`: Main dashboard UI
- `RealTimeCounter`: Live stats widget
- `AnalyticsButton`: Dashboard toggle button

### **Utility Functions:**
- `trackPageView()`: Track page visit
- `trackEvent()`: Track custom events
- `generateVisitorId()`: Create unique visitor ID
- `generateSessionId()`: Create session ID

## 🎯 Sự kiện được track tự động

- ✅ **pageview**: Mỗi lần load trang
- ✅ **scroll_depth**: Khi cuộn đến 25%, 50%, 75%, 90%
- ✅ **time_on_page**: Khi rời khỏi trang
- ✅ **session_ping**: Mỗi 30 giây (long sessions)
- ✅ **blog_click**: Click vào blog posts
- ✅ **max_scroll_depth**: Độ cuộn tối đa khi rời trang

## 📈 Data Export

Dữ liệu được lưu trong file `analytics-data.json` có thể:
- Export sang Excel/CSV
- Import vào database khác
- Backup định kỳ
- Phân tích với tools khác

## 🔒 Privacy & GDPR

- ✅ Không track thông tin cá nhân
- ✅ Visitor ID anonymous
- ✅ Dữ liệu lưu local/server riêng
- ✅ Không chia sẻ với third-party
- ✅ User có thể clear localStorage

## 🚀 Ưu điểm so với Google Analytics

### **✅ Pros:**
- 🏃 **Real-time instant**: Không delay
- 🔒 **Privacy friendly**: Dữ liệu 100% của bạn
- ⚡ **Fast loading**: Không load external scripts
- 🎯 **Custom events**: Track bất kỳ event nào
- 💰 **Free forever**: Không phí dùng
- 📊 **Simple dashboard**: Dễ hiểu, focused
- 🛠️ **Customizable**: Tùy chỉnh theo nhu cầu

### **❌ Cons:**
- 📊 Ít features hơn GA
- 🌍 Không có geographic data chi tiết
- 📱 Không track cross-device
- 📈 Không có advanced segmentation

## 🎉 Hướng dẫn test

1. **Truy cập**: http://localhost:3004
2. **Xem Live Counter** ở góc trên phải
3. **Browse các trang** khác nhau
4. **Scroll trang** để trigger scroll events
5. **Click blog posts** để test blog tracking
6. **Mở Dashboard** bằng button "📊 Analytics"
7. **Kiểm tra data** trong localStorage (DevTools > Application > Local Storage)

## 🔍 Troubleshooting

### **Không thấy data:**
- Kiểm tra browser console có lỗi không
- Verify API endpoint `/api/analytics` hoạt động
- Clear localStorage và test lại

### **Dashboard không load:**
- Check API response trong Network tab
- Verify file `analytics-data.json` được tạo
- Restart development server

### **Real-time counter không update:**
- Hard refresh browser (Ctrl+F5)
- Check localStorage có data không
- Verify component được render

---

🎉 **Hệ thống Analytics tự xây dựng hoàn chỉnh - Theo dõi lượng truy cập không cần Google Analytics!**
