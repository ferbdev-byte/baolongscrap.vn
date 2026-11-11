---
name: baolong-seo-audit
description: 'Cách kiểm tra SEO on-page của baolongscrap.vn trên HTML đã render: title, meta description, canonical, H1, robots, JSON-LD, sitemap, liên kết nội bộ, độ khớp với từ khóa mục tiêu. Có sẵn script check-onpage.mjs. Dùng sau khi sửa trang, meta, route hoặc sitemap, hoặc khi cần rà SEO kỹ thuật các trang đang chạy thật. Không dùng để nghiên cứu từ khóa và đối thủ (dùng baolong-seo-research) hay để chạy lint, test, build (dùng baolong-qa).'
---

# Kiểm tra SEO on-page

Kiểm tra thứ Google thật sự nhận được. Trong Next.js, metadata được ghép từ layout và trang, JSON-LD được chèn từ nhiều component, nên mã nguồn đúng chưa chắc cho ra HTML đúng.

## 1. Chuẩn bị nguồn HTML

Có hai nguồn, chọn theo mục đích:

- **Bản vừa sửa (mặc định sau khi `web-qa` báo build đạt):** khởi động bản build ở cổng 3100 để không đụng cổng 3000 của người dùng.

  ```bash
  npx next start -p 3100 > /tmp/next-3100.log 2>&1 &
  # chờ tới khi sẵn sàng
  for i in $(seq 1 30); do curl -s -o /dev/null http://localhost:3100/ && break; sleep 1; done
  ```

  Kiểm xong thì tắt tiến trình đó (`kill %1` hoặc tìm theo cổng 3100).

- **Bản đang chạy thật:** dùng `--base https://baolongscrap.vn`. Chỉ phản ánh những gì đã triển khai, không phản ánh thay đổi chưa đưa lên. Ghi rõ điều này trong báo cáo.

Nếu chưa có thư mục `.next/`, không tự build (đó là việc của `web-qa`); báo `CHƯA KIỂM ĐỦ`.

## 2. Chạy script

```bash
node .claude/skills/baolong-seo-audit/scripts/check-onpage.mjs --base http://localhost:3100 / /thu-mua-phe-lieu-rach-gia
```

Truyền mọi đường dẫn bị ảnh hưởng trong cùng một lần chạy, vì script còn so trùng title và description giữa các trang được truyền vào. Khi thay đổi đụng tới dữ liệu trang địa phương, truyền cả ba trang địa phương và trang chủ.

Script kiểm, với từng trang: HTTP 200; đúng một `<title>` và không quá 60 ký tự; đúng một meta description dài 110 đến 155 ký tự; không `noindex`; đúng một canonical và trỏ về `https://baolongscrap.vn/...`; đúng một H1; JSON-LD đọc được; trang có trong `/sitemap.xml`. Dòng `ERROR` là lỗi, dòng `WARN` là gợi ý. Mã thoát 1 khi có lỗi.

## 3. Đối chiếu phần script không kiểm được

Đọc HTML hoặc dữ liệu nguồn và trả lời từng câu, kèm bằng chứng:

1. **Khớp từ khóa mục tiêu.** Nếu có `_workspace/01_strategist_brief.md`: cụm từ mục tiêu của trang có xuất hiện tự nhiên trong title, H1 và đoạn mở đầu không? Có bị lặp tới mức gượng không?
2. **JSON-LD khớp nội dung hiển thị.** Số điện thoại, địa chỉ, tên dịch vụ trong JSON-LD có giống phần chữ trên trang và `COMPANY` trong `src/data/localPages.js` không? Câu hỏi trong `FAQPage` có đúng là câu hỏi hiển thị trên trang không? Dữ liệu có cấu trúc khác nội dung hiển thị là vi phạm hướng dẫn của Google.
3. **Liên kết nội bộ.** Trang mới hoặc trang vừa sửa có ít nhất một liên kết trỏ tới từ trang khác (footer, `relatedPages`) không? Các liên kết trên trang có dẫn tới trang trả về 200 không? Kiểm bằng `curl -s -o /dev/null -w "%{http_code}"` với từng liên kết nội bộ.
4. **Tên, địa chỉ, số điện thoại nhất quán.** Số `087.678.9252` và địa chỉ có giống hệt nhau ở mọi nơi trên trang không?
5. **Không có nội dung bị cấm.** Không giá tiền, giờ làm việc, chứng nhận, tài sản ngân hàng (xem skill `baolong-local-page`). Bài test đã chặn trong dữ liệu, nhưng nội dung viết thẳng vào component thì test không thấy.
6. **Trang không tồn tại trả về 404 thật**, không phải 200 kèm nội dung "không tìm thấy". Thử một đường dẫn không có.

## 4. Mẫu báo cáo

```markdown
KẾT QUẢ: ĐẠT | LỖI | CHƯA KIỂM ĐỦ
Nguồn HTML: {http://localhost:3100 (bản vừa build) | https://baolongscrap.vn (bản đang chạy thật)}

## Lỗi (phải sửa)

- `/duong-dan`: {đang có} -> {cần có}. File nên sửa: ...

## Gợi ý (không chặn)

- ...

## Đã kiểm

- Script: N/M trang đạt (dán phần kết quả của trang lỗi)
- Đối chiếu tay: mục 1 đến 6, mỗi mục một dòng kết quả

## Chưa kiểm được

- {mục nào, vì sao}
```

`ĐẠT` chỉ khi script thoát với mã 0 và không mục đối chiếu nào có lỗi. Có mục chưa kiểm được thì kết quả là `CHƯA KIỂM ĐỦ`, kể cả khi phần còn lại đạt.

## Lỗi đã biết từ trước

Title trang chủ dài 61 ký tự (quá 1 ký tự), phát hiện ngày 11/11/2026 trên bản đang chạy thật. Nếu thay đổi đang kiểm không đụng tới trang chủ, báo mục này ở phần gợi ý chứ không tính là lỗi của thay đổi.
