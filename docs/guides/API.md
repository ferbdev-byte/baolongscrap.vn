# 🔌 Core API Reference (Bao Long Scrap)

**Base URL**: `https://baolongscrap.vn/api`  
**Internal Status**: Supabase is the primary backend. API routes (`src/app/api/*`) are used as middleware and webhooks; content and admin live in the tracking system.

> [!NOTE]  
> Hầu hết các thao tác lấy dữ liệu phía Client hiện tại đều gọi trực tiếp qua `supabase-js`. Tuy nhiên, một số API đặc thù được cấu hình thông qua Route Handlers của Next.js để bảo mật server-side.

---

## 📋 Endpoints Overview

### 1. 📝 Blog System

Hệ thống API hỗ trợ tương tác và tracking cho Blogs.

| Endpoint                               | Method                           | Description                                              |
| -------------------------------------- | -------------------------------- | -------------------------------------------------------- |
| `/api/blogs/[slug]/view`               | `GET`, `POST`                    | Đọc và ghi nhận số lượt xem (views) của một bài viết.    |
| `/api/blogs/[slug]/like`               | `GET`, `POST`                    | Lấy số lượt thích hoặc Toggle trạng thái thích bài viết. |
| `/api/blogs/[slug]/analytics`          | `GET`, `PUT`                     | Xử lý analytics chuyên sâu cho blog.                     |

### 2. 🛡️ Quản trị: đã chuyển sang hệ thống tracking

Web này **không còn khu quản trị và không còn API quản trị**. Bài blog, bảng giá, yêu cầu tư vấn và theo dõi tiêu hủy tài liệu được quản lý trong hệ thống tracking (Website › Bài viết, Bảng giá, Yêu cầu tư vấn, Tiêu hủy); web chỉ đọc qua API công khai của tracking (`TRACKING_API_URL`, `TRACKING_SITE_KEY`, `TRACKING_CONTENT`). Chấm công, theo dõi tài xế, nghỉ phép cũng ở tracking. Bình luận bài viết đã bị gỡ.

### 3. 📡 Integrations & System

Các API giao tiếp với ứng dụng bên thứ 3 (Telegram, Notifications, v.v.)

| Endpoint                  | Method         | Description                                             |
| ------------------------- | -------------- | ------------------------------------------------------- |
| `/api/telegram/webhook`   | `POST`         | Nhận webhook từ Telegram Bot để xử lý tin nhắn tự động. |
| `/api/notifications/send` | `POST`         | Gửi push notification.                                  |

### 4. 📞 Public Resources & Forms

| Endpoint              | Method            | Description                                                |
| --------------------- | ----------------- | ---------------------------------------------------------- |
| `/api/contact`        | `POST`            | Gửi Form liên hệ từ khách hàng (Email, SĐT, Nội dung).     |
| `/api/careers`        | `POST`            | Nhận hồ sơ tuyển dụng.                                     |
| `/api/prices`         | `GET`             | Fetch bảng giá thu mua phế liệu (Public).                  |
| `/api/tracking?code=` | `GET`            | Khách tra cứu hồ sơ tiêu hủy tài liệu bằng mã (đọc từ tracking). |
| `/api/blogs/search-index` | `GET`         | Chỉ mục tìm kiếm bài viết (cùng nguồn với các trang).      |

---

## 🔒 Security & Rate Limiting

- **Authentication**: web không có đăng nhập. `/api/notifications/send` chỉ nhận lời gọi có khóa máy chủ hoặc token hợp lệ.
- **CORS**: Route API tuân thủ cấu hình Next.js App Router mặc định.
- **Data Fetching**: Ưu tiên sử dụng Server Components (App Router) cho các dữ liệu ít thay đổi. API Route dùng cho Client Components cần mutate data hoặc lấy realtime data.

---

> _Tài liệu được khởi tạo tự động dựa trên Source Code hiện hành_
