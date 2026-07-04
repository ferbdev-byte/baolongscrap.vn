# 🔌 Core API Reference (Bao Long Scrap)

**Base URL**: `https://baolongscrap.vn/api`  
**Internal Status**: Supabase is the primary backend. API routes (`src/app/api/*`) are used as middleware, webhooks, or admin endpoints.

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
| `/api/blogs/[slug]/comments`           | `GET`, `POST`, `PATCH`, `DELETE` | CRUD bình luận của bài viết.                             |
| `/api/blogs/[slug]/comments/[id]/like` | `GET`, `POST`                    | Toggle lượt thích của bình luận cụ thể.                  |

### 2. 🛡️ Admin System (Secured)

Các API yêu cầu xác thực qua Supabase Session/JWT. Phục vụ Dashboard Quản trị.

| Endpoint                     | Method                         | Description                                                                 |
| ---------------------------- | ------------------------------ | --------------------------------------------------------------------------- |
| `/api/admin/dashboard-stats` | `GET`                          | Lấy các chỉ số thống kê tổng quan (Thống kê số lượng, Analytics).           |
| `/api/admin/waypoints`       | `GET`                          | Lấy lịch trình/vị trí tracking của xe.                                      |
| `/api/admin/attendance`      | `GET`                          | Quản lý bảng chấm công nhân sự.                                             |
| `/api/admin/leaves`          | `GET`, `POST`                  | Quản lý lịch nghỉ phép.                                                     |
| `/api/admin/prices`          | `GET`, `POST`, `PUT`, `DELETE` | Quản lý bảng giá thu mua.                                                   |
| `/api/admin/ai-brief`        | `GET`                          | Tổng hợp báo cáo nhanh sử dụng AI.                                          |
| `/api/admin/gemini-generate` | `POST`                         | Cổng tương tác với Gemini AI để tạo content (ví dụ: tạo metadata, tóm tắt). |

### 3. 📡 Integrations & System

Các API giao tiếp với ứng dụng bên thứ 3 (Telegram, Notifications, v.v.)

| Endpoint                  | Method         | Description                                             |
| ------------------------- | -------------- | ------------------------------------------------------- |
| `/api/telegram/webhook`   | `POST`         | Nhận webhook từ Telegram Bot để xử lý tin nhắn tự động. |
| `/api/notifications`      | `GET`, `PATCH` | Đọc và cập nhật trạng thái thông báo hệ thống.          |
| `/api/notifications/send` | `POST`         | Gửi push notification.                                  |

### 4. 📞 Public Resources & Forms

| Endpoint              | Method            | Description                                                |
| --------------------- | ----------------- | ---------------------------------------------------------- |
| `/api/contact`        | `POST`            | Gửi Form liên hệ từ khách hàng (Email, SĐT, Nội dung).     |
| `/api/careers`        | `POST`            | Nhận hồ sơ tuyển dụng.                                     |
| `/api/prices`         | `GET`             | Fetch bảng giá thu mua phế liệu (Public).                  |
| `/api/tracking`       | `GET`, `POST`     | Lấy và tạo phiên theo dõi tài xế (Public-facing tracking). |
| `/api/tracking/[id]`  | `PATCH`, `DELETE` | Cập nhật và xóa phiên theo dõi.                            |
| `/api/tracking/admin` | `GET`             | Quản lý các phiên theo dõi cho admin.                      |

---

## 🔒 Security & Rate Limiting

- **Authentication**: Các API dạng `/api/admin/*` kiểm tra Session của Supabase Auth (Cookie `sb-access-token`). Nếu không có Role Admin, trả về `401 Unauthorized` hoặc `403 Forbidden`.
- **CORS**: Route API tuân thủ cấu hình Next.js App Router mặc định.
- **Data Fetching**: Ưu tiên sử dụng Server Components (App Router) cho các dữ liệu ít thay đổi. API Route dùng cho Client Components cần mutate data hoặc lấy realtime data.

---

> _Tài liệu được khởi tạo tự động dựa trên Source Code hiện hành_
