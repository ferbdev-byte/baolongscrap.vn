---
name: BaoLong Scrap
colors:
  primary: '#15803D' # Green 700 (Eco-friendly, recycling)
  secondary: '#475569' # Slate 600 (Body text)
  tertiary: '#F97316' # Orange 500 (High contrast CTA)
  accent: '#16A34A' # Green 600 (Hover states)
  neutral: '#0F172A' # Slate 900 (Headings)
  background: '#F8FAFC' # Slate 50 (Very light gray, clean)
  surface: '#FFFFFF' # White cards
  on-primary: '#FFFFFF'
  on-surface: '#475569'
typography:
  h1:
    fontFamily: Inter, sans-serif
    fontSize: 2.5rem
    fontWeight: '800'
  h2:
    fontFamily: Inter, sans-serif
    fontSize: 2rem
    fontWeight: '700'
  body-md:
    fontFamily: Roboto, sans-serif
    fontSize: 1rem
    lineHeight: 1.5
  label-sm:
    fontFamily: Roboto, sans-serif
    fontSize: 0.875rem
    fontWeight: '600'
rounded:
  sm: 4px
  md: 8px
  lg: 12px
spacing:
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
---

## Overview

Design System cho **BaoLong Scrap** (baolongscrap.vn) - Ứng dụng web chuyên về dịch vụ thu mua phế liệu.
Được thiết kế theo **Eco-friendly Light Mode**. Giao diện hướng tới sự sạch sẽ, thực dụng, đáng tin cậy (Trustworthy), phù hợp môi trường B2B và mang thông điệp bảo vệ môi trường. Không sử dụng Dark Mode hoặc các phong cách tech/crypto.

## Colors

Bảng màu được thiết kế mặc định là **Light Mode**.

- **Background (#F8FAFC):** Slate-50 - Màu nền chính, rất sáng và sạch sẽ.
- **Primary (#15803D):** Green-700 - Thể hiện sự thân thiện môi trường, tái chế (Eco-friendly).
- **Tertiary (#F97316):** Orange-500 - Nổi bật, độ tương phản cao, dùng riêng cho nút CTA (Call to action).
- **Text Headings (#0F172A):** Slate-900 - Dùng cho các tiêu đề chính để dễ đọc.
- **Text Body (#475569):** Slate-600 - Dùng cho các đoạn văn bản phụ trợ, mô tả.

## Typography

Sử dụng các font chữ không chân, hiện đại và sạch.

- **Tiêu đề (Inter):** Đậm, sạch sẽ, đáng tin cậy.
- **Nội dung (Roboto):** Rõ ràng, thân thiện với người dùng.

## Shapes

- **Card & Nút bấm:** Sử dụng bo góc tròn vừa phải (`lg` = 12px) để tạo cảm giác thân thiện thay vì góc cạnh.
- Các card dịch vụ có bóng đổ nhẹ (`shadow-sm`) và viền bo mềm mại.

## Components

- **Navbar:** Sticky, Logo trái, Menu giữa, CTA Hotline góc phải.
- **Hero Section:** Bố cục chia đôi (50/50), bên trái là thông tin & CTA, bên phải là ảnh minh họa chân thực.
- **Icon:** Sử dụng `lucide-react` gọn gàng, hiện đại.
- Không dùng vector trừu tượng hay glowing grid. Chỉ dùng ảnh thật (xe tải, bãi phế liệu, nhà máy).
