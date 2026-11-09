# Bảo Long Scrap – Zalo Mini App

Mini App riêng cho khách bán phế liệu / cần tiêu hủy tài liệu, không phải bản sao của [baolongscrap.vn](https://baolongscrap.vn). Bố cục theo kiểu Mini App doanh nghiệp: dải màu xanh Bảo Long ở đầu trang, thẻ trắng nổi đè lên (lưới phím tắt hoặc tiêu đề), thẻ OA dưới tiêu đề, thanh 5 tab có OA ở giữa. Nội dung, ảnh và logo đối tác lấy từ website (ảnh đi qua `/_next/image` của website để nhẹ).
Dựng từ template chính thức [`zmp-blank-templates`](https://github.com/Zalo-MiniApp/zmp-blank-templates) (React + TypeScript + Vite, `zmp-sdk`, `zmp-ui`).

| Tab | Nội dung | Nguồn dữ liệu |
|---|---|---|
| Trang chủ | Lưới 6 phím tắt, thẻ OA, banner trượt, Dịch vụ (thẻ ảnh + nút Báo giá), tin mới nhất, khách hàng & đối tác | `src/data/site.ts` (từ website), Supabase `blogs` |
| Thu mua | Danh mục vật liệu / dịch vụ; chạm một mục để mở form đã chọn sẵn | `src/data/materials.ts` |
| OA | Mở chat Zalo (OA nếu có `VITE_ZALO_OA_ID`) | — |
| Tin tức | Tab Bài viết (Supabase `blogs`, chỉ bài đã xuất bản) và Tuyển dụng (`src/data/jobs.ts`, chép từ `src/app/careers/page.js`) | |
| Báo giá | Form (nút gửi ghim ở đáy): loại, khối lượng, địa chỉ thu gom, ghi chú, họ tên ("Dùng tên Zalo"), SĐT → màn hình xác nhận | `POST https://baolongscrap.vn/api/contact` (gửi SĐT thay email) |

API Zalo dùng (zmp-sdk): `openPhone`, `openChat` (OA), `followOA`, `openShareSheet` (deep link), `getUserInfo` (chỉ tên, sau khi người dùng đồng ý), `openWebview` (điều khoản).

## Chạy local

```bash
cd zalo-mini-app
cp .env.example .env   # rồi điền giá trị
npm install
npm start              # = zmp start, mở trình giả lập Zalo tại http://localhost:3000
npm test               # test kiểm tra form
```

### Biến môi trường (`.env`, không commit)

| Biến | Ý nghĩa |
|---|---|
| `VITE_SUPABASE_URL` | URL project Supabase của website (giống `NEXT_PUBLIC_SUPABASE_URL`) |
| `VITE_SUPABASE_ANON_KEY` | **Anon/publishable key** (giống `NEXT_PUBLIC_SUPABASE_ANON_KEY`). Không bao giờ dùng service role key: giá trị này nằm trong bundle gửi lên Zalo. |
| `VITE_SITE_URL` | Mặc định `https://baolongscrap.vn` (API liên hệ + ảnh bài viết) |
| `VITE_ZALO_OA_ID` | ID Official Account (số, lấy ở oa.zalo.me → Cài đặt). Để trống thì nút "Chat Zalo" mở `zalo.me/0876789252`. |

Biến được nhúng lúc build, nên phải có `.env` trên máy chạy `zmp deploy`.

### Điều kiện phía website / Supabase

1. **CORS cho `/api/contact`** – PR này thêm `OPTIONS` + `Access-Control-Allow-Origin` cho origin của Zalo (`https://h5.zdn.vn`, `zbrowser://h5.zdn.vn`) và `localhost`. Form báo giá chỉ chạy sau khi website được deploy với thay đổi này.
2. **RLS cho bảng `blogs`** – app đọc bằng anon key, nên cần policy cho phép anon đọc bài đã xuất bản (website hiện đọc bằng service role nên có thể chưa có). Kiểm tra trong Supabase → Authentication → Policies; nếu chưa có:

   ```sql
   alter table public.blogs enable row level security;
   create policy "Public can read published blogs" on public.blogs
     for select to anon using (is_published = true);
   ```

## Tạo Mini App trên Zalo và cấu hình App ID

1. Vào <https://mini.zalo.me>, đăng nhập bằng tài khoản Zalo của công ty, **Tạo Mini App** (tên "Bảo Long Scrap", danh mục phù hợp, icon dùng `src/static/logo.png` hoặc `public/android-chrome-512x512.png` của website).
2. Lấy **App ID** ở trang tổng quan của Mini App.
3. Trong **Cài đặt → Whitelist domain**, thêm các domain app gọi tới:
   - `https://baolongscrap.vn` (API liên hệ, ảnh)
   - `https://<project-ref>.supabase.co` (bài viết)
4. (Tuỳ chọn) Liên kết Official Account của công ty rồi điền `VITE_ZALO_OA_ID`.

App ID không lưu trong repo: `zmp deploy` sẽ hỏi App ID ở lần đầu.

## Deploy (`zmp deploy`)

```bash
cd zalo-mini-app
npx zmp login     # quét mã QR bằng Zalo của tài khoản quản trị Mini App
npx zmp deploy    # nhập App ID, chọn môi trường (Development/Testing), ghi chú phiên bản
```

`zmp deploy` tự build (Vite → `www/`) rồi tải lên. Sau khi deploy, mở link/QR CLI in ra để thử trên điện thoại trong Zalo (gọi điện, chat OA, chia sẻ chỉ chạy trong app Zalo thật, không chạy trong trình giả lập).

Ghi chú: `zmp build` cũng cần đã `zmp login`. Để build thử không cần đăng nhập: `npm run build`.

## Gửi duyệt và xuất bản

Bước "Thiết lập chung" của form xét duyệt bắt buộc:

- **Xác thực Mini App (KYB)** và **xác thực email**: chủ tài khoản tự làm trên trang quản lý.
- **Webhook URL**: `https://baolongscrap.vn/api/zalo/webhook` (website, `src/app/api/zalo/webhook/route.js`). Đặt biến `ZALO_MINIAPP_API_KEY` trên Vercel bằng API key của Mini App (trang quản lý → Open APIs) để kiểm tra chữ ký `X-ZEvent-Signature`; thiếu biến này webhook trả 503.
- **Điều khoản sử dụng**: `https://baolongscrap.vn/chinh-sach-bao-mat`. Sửa trang này nếu app bắt đầu dùng thêm quyền hoặc dữ liệu mới.

1. Trên <https://mini.zalo.me> → Mini App → **Quản lý phiên bản**, chọn phiên bản vừa deploy.
2. Điền thông tin xét duyệt và bấm **Gửi duyệt**.
3. Khi được duyệt, bấm **Xuất bản**. Người dùng mở app qua link/QR hoặc tìm "Bảo Long Scrap" trong Zalo.

## Cấu trúc

```
src/
  app.tsx               entry
  components/layout.tsx router + thanh tab dưới
  components/actions.tsx Gọi / Chat Zalo / Chia sẻ
  pages/                index, blog, blog-detail, careers, contact
  lib/api.ts            Supabase REST (chỉ đọc) + POST /api/contact
  lib/zalo.ts           openPhone / openChat / openShareSheet
  lib/validate.ts       kiểm tra form (giống server)
  css/app.scss          token màu từ src/app/globals.css của website
```
