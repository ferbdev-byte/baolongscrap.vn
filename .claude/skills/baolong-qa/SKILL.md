---
name: baolong-qa
description: 'Cách kiểm thử kỹ thuật một thay đổi trên website baolongscrap.vn: chạy ESLint, toàn bộ test Jest và next build theo đúng thứ tự, rồi đối chiếu các chỗ nối giữa dữ liệu, route, API và component. Dùng sau khi sửa code website và trước khi commit hoặc kiểm tra SEO. Không dùng để kiểm meta, canonical, sitemap trên trang đã render (dùng baolong-seo-audit) hay để kiểm thử zalo-mini-app và mobile-admin (hai dự án đó có lệnh riêng trong thư mục của chúng).'
---

# Kiểm thử kỹ thuật website

Mục đích: biết chắc thay đổi chạy được và không làm hỏng phần khác, trước khi nó lên production qua Vercel.

## 1. Xem thay đổi

```bash
git status --short
git diff --stat
```

Đọc `_workspace/02_builder_changes.md` nếu có. Biết file nào đổi thì mới chọn được mục đối chiếu ở bước 3.

## 2. Chạy lệnh theo thứ tự

Chạy từ gốc dự án. Dừng và báo ngay khi một bước lỗi, vì bước sau sẽ lỗi theo và làm nhiễu báo cáo.

| Thứ tự | Lệnh                                           | Ghi chú                                                                                                                                                     |
| ------ | ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0      | `ls node_modules > /dev/null 2>&1 \|\| npm ci` | Chỉ cài khi chưa có                                                                                                                                         |
| 1      | `npm run lint`                                 | CI đang bỏ qua lỗi lint (`\|\| true`), nên đây là nơi duy nhất bắt được                                                                                     |
| 2      | `npm test -- --ci`                             | Toàn bộ test Jest. Test dữ liệu trong `src/data/__tests__/` ghi lại quyết định của chủ doanh nghiệp; test đó lỗi nghĩa là nội dung sai, không phải test sai |
| 3      | `npm run build`                                | Cần `.env.local` có `NEXT_PUBLIC_SUPABASE_URL` và `NEXT_PUBLIC_SUPABASE_ANON_KEY`. Lệnh này cũng chạy `next-sitemap` sau khi build                          |

Về bước 3:

- Nếu không có `.env.local`, không tự tạo và không bịa giá trị. Báo bước build là "chưa kiểm được: thiếu .env.local", kết quả chung là `CHƯA KIỂM ĐỦ`.
- Trang lấy bài blog và bảng giá từ hệ thống `tracking`, có nguồn dự phòng. Cảnh báo "không lấy được từ tracking" trong lúc build không phải lỗi của thay đổi; lỗi làm build dừng mới là lỗi.
- `package.json` yêu cầu Node 26.x. Nếu máy đang dùng bản khác, ghi phiên bản Node vào báo cáo; build vẫn thường chạy được nhưng kết quả có thể khác Vercel.

## 3. Đối chiếu các chỗ nối

Lệnh tự động không bắt được lỗi khi hai bên của một chỗ nối đều "đúng" riêng lẻ nhưng không khớp nhau. Với mỗi mục liên quan đến file đã đổi, mở cả hai bên và so:

- **Dữ liệu và route.** Mỗi `slug` trong `LOCAL_PAGES` (`src/data/localPages.js`) có `src/app/{slug}/page.js` gọi đúng slug đó không?
- **Liên kết và trang.** Mọi `href` nội bộ mới thêm (`Link`, footer, menu) có trỏ tới route tồn tại trong `src/app/` không? Đã từng có liên kết footer dẫn tới 404.
- **API và nơi gọi.** Khi sửa một route trong `src/app/api/`, tìm mọi nơi gọi nó (`fetch('/api/...')`) và so tên trường của dữ liệu gửi đi, trả về. Khi thêm kiểm tra xác thực, xem trình duyệt gọi API đó bằng cách nào (xem `ERRORS.md`, mục BOLA).
- **Biểu mẫu và kiểm tra đầu vào.** Trường trong form liên hệ có khớp schema Zod trong `src/lib/validations.js` và route `api/contact` không?
- **HTML hợp lệ.** Không lồng `<button>` trong `<a>` hay `Link` (đã gây lỗi hydration, xem `ERRORS.md`).
- **Thư viện mới.** Nếu `package.json` đổi: thư viện mới có peer dependency chưa cài không? `package-lock.json` có đổi theo không?
- **Biến môi trường mới.** Có được thêm vào `.env.example` không? Code có chạy được khi biến đó trống không?

Chỉ đối chiếu mục liên quan tới thay đổi. Ghi rõ mục nào đã bỏ qua vì không liên quan.

## 4. Mẫu báo cáo

```markdown
KẾT QUẢ: ĐẠT | LỖI | CHƯA KIỂM ĐỦ
Node: vX.Y.Z

| Bước  | Kết quả                    | Ghi chú             |
| ----- | -------------------------- | ------------------- |
| lint  | đạt / lỗi / chưa kiểm được | số lỗi, số cảnh báo |
| test  | ...                        | N đạt, M lỗi        |
| build | ...                        |                     |

## Lỗi (phải sửa)

- `file:dòng`: nguyên văn thông báo lỗi. Do thay đổi này gây ra: có / không / không chắc.

## Đối chiếu chỗ nối

- {mục}: khớp / không khớp, kèm hai vị trí đã so

## Chưa kiểm được

- {bước nào, vì sao}
```

`ĐẠT` chỉ khi cả ba lệnh đạt và không chỗ nối nào lệch. Cảnh báo lint không làm hỏng kết quả, nhưng cảnh báo mới do thay đổi này sinh ra thì liệt kê.
