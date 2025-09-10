# 📊 Hướng Dẫn Setup Google Analytics cho Website

## 🎯 Bước 1: Tạo Google Analytics Account

1. **Truy cập Google Analytics**: Vào https://analytics.google.com/
2. **Đăng nhập**: Sử dụng tài khoản Google của bạn
3. **Tạo Account mới**:
   - Nhấn "Start measuring"
   - Nhập Account Name: "Bao Long Scrap"
   - Chọn Data sharing settings
4. **Tạo Property**:
   - Property Name: "baolongscrap.vn"
   - Reporting Time Zone: "Vietnam"
   - Currency: "Vietnamese Dong (₫)"
5. **Chọn Business Information**:
   - Industry: "Other"
   - Business Size: "Small"
   - How you plan to use Analytics: "Measure customer engagement"

## 🔧 Bước 2: Setup Data Stream

1. **Chọn Platform**: Web
2. **Website URL**: https://baolongscrap.vn (hoặc domain của bạn)
3. **Stream Name**: "Bao Long Scrap Website"
4. **Copy Measurement ID**: Sẽ có dạng `G-XXXXXXXXXX`

## ⚙️ Bước 3: Cập nhật Website

1. **Mở file `.env.local`**
2. **Thay thế `G-XXXXXXXXXX`** bằng Measurement ID thực của bạn:
   ```env
   NEXT_PUBLIC_GA_MEASUREMENT_ID=G-ABC123DEF4
   ```
3. **Restart development server**:
   ```bash
   npm run dev
   ```

## 📈 Bước 4: Kiểm tra Analytics đang hoạt động

1. **Realtime Reports**: 
   - Vào Google Analytics Dashboard
   - Nhấn "Realtime" ở sidebar
   - Mở website của bạn trên tab khác
   - Bạn sẽ thấy visitor trong Realtime report

2. **Test Events**:
   - Click vào blog posts trên website
   - Ở Google Analytics > Realtime > Events
   - Sẽ thấy event "blog_click"

## 📊 Các Metrics quan trọng bạn có thể theo dõi:

### 🎯 Traffic Metrics:
- **Users**: Số lượng người dùng unique
- **Sessions**: Số phiên truy cập
- **Page Views**: Số lượt xem trang
- **Bounce Rate**: Tỷ lệ thoát ngay
- **Session Duration**: Thời gian trung bình trên site

### 🌍 Audience Insights:
- **Demographics**: Tuổi, giới tính
- **Geographic**: Quốc gia, thành phố
- **Technology**: Thiết bị, trình duyệt
- **Acquisition**: Nguồn traffic (Google, Facebook, Direct...)

### 📱 Behavior Analysis:
- **Most Popular Pages**: Trang được xem nhiều nhất
- **User Flow**: Hành trình người dùng trên site
- **Site Search**: Từ khóa tìm kiếm (nếu có)
- **Conversions**: Mục tiêu chuyển đổi

### 🎯 Custom Events đã setup:
- **blog_click**: Khi người dùng click vào blog posts
- **contact_form_submit**: Khi submit form liên hệ
- **service_click**: Khi click vào các dịch vụ
- **phone_click**: Khi click số điện thoại
- **email_click**: Khi click email

## 🔄 Setup Google Tag Manager (Tùy chọn - Advanced)

1. **Tạo GTM Account**: https://tagmanager.google.com/
2. **Tạo Container**: Web container cho domain của bạn
3. **Copy Container ID**: Dạng `GTM-XXXXXXX`
4. **Cập nhật `.env.local`**:
   ```env
   NEXT_PUBLIC_GTM_ID=GTM-ABC123D
   ```

## 📊 Dashboard Recommendations:

### 📈 Daily Monitoring:
- **Realtime Overview**: Xem traffic hiện tại
- **Acquisition Overview**: Nguồn traffic hôm nay
- **Behavior Flow**: User journey

### 📅 Weekly Reports:
- **Audience Overview**: Demographics và interests
- **Behavior > Site Content > All Pages**: Top performing pages
- **Acquisition > All Traffic > Channels**: Traffic channels performance

### 📊 Monthly Analysis:
- **Growth trends**: So sánh với tháng trước
- **Goal Conversions**: Đánh giá conversion rate
- **Mobile vs Desktop**: Performance theo device

## 🚀 Pro Tips:

1. **Setup Goals**: Tạo goals cho những hành động quan trọng
2. **Custom Dashboards**: Tạo dashboard riêng cho metrics quan trọng
3. **Alerts**: Setup email alerts khi có thay đổi bất thường
4. **Regular Reports**: Schedule automated reports hàng tuần

## 🔍 Troubleshooting:

- **Không thấy data**: Kiểm tra Measurement ID đã đúng chưa
- **Events không track**: Mở Developer Tools > Console xem có lỗi không
- **Real-time không hiện**: Thử disable ad blocker và hard refresh

## 📞 Support:
Nếu cần hỗ trợ setup, hãy liên hệ để được hướng dẫn chi tiết hơn!
