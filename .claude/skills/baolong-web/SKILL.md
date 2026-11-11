---
name: baolong-web
description: "Điều phối đội agent của website baolongscrap.vn theo hai luồng: (A) phát triển website: làm tính năng, sửa lỗi, đổi giao diện rồi kiểm thử; (B) SEO địa phương để lên top tìm kiếm ở Rạch Giá, An Giang: nghiên cứu từ khóa và đối thủ, sửa hoặc thêm trang dịch vụ, kiểm tra on-page. Dùng khi người dùng yêu cầu 'làm SEO', 'lên top', 'tối ưu trang Rạch Giá/An Giang', 'thêm trang dịch vụ', 'nghiên cứu từ khóa', 'thêm tính năng', 'sửa lỗi website', và cả các yêu cầu tiếp theo như 'làm lại', 'chạy lại', 'cập nhật', 'bổ sung', 'chỉ làm lại phần kiểm tra', 'dựa trên kết quả lần trước', 'cải thiện kết quả'. Câu hỏi đơn giản hoặc sửa một dòng thì trả lời, sửa trực tiếp, không cần điều phối."
---

# Điều phối đội agent website Bảo Long

## Chế độ chạy: giao việc cho subagent, theo mô hình làm rồi kiểm

Mỗi agent được gọi một lần bằng công cụ `Agent` (không đặt `name`, không trò chuyện qua lại), trả kết quả về cho bạn, và bạn quyết định bước tiếp theo. Chọn chế độ này vì các bước phụ thuộc nhau theo thứ tự, số lượng agent ít, và có một điểm dừng để người dùng duyệt ở giữa. Không dùng `Workflow`.

## Đội agent

| Agent (`subagent_type`) | Việc                                          | Skill nó dùng                                          | Sửa code? |
| ----------------------- | --------------------------------------------- | ------------------------------------------------------ | --------- |
| `seo-strategist`        | Nghiên cứu từ khóa, đối thủ, viết bản đề xuất | `baolong-seo-research`                                 | Không     |
| `web-builder`           | Viết và sửa code, nội dung trang              | `baolong-local-page` (khi đụng trang địa phương, meta) | Có        |
| `web-qa`                | Lint, test, build, đối chiếu chỗ nối          | `baolong-qa`                                           | Không     |
| `seo-auditor`           | Kiểm SEO on-page trên trang đã build          | `baolong-seo-audit`                                    | Không     |

Chỉ `web-builder` sửa code, nên không bao giờ có hai agent ghi cùng một file.

## Quy trình

### Bước 0: Xem có việc dở không

Kiểm tra thư mục `_workspace/` ở gốc dự án:

- Không có: chạy mới từ bước 1.
- Có, và người dùng yêu cầu làm lại một phần ("chỉ kiểm tra lại", "sửa thêm mục 3"): giữ nguyên `_workspace/`, chỉ chạy lại bước tương ứng và các bước sau nó.
- Có, và người dùng đưa yêu cầu mới không liên quan: đổi tên thành `_workspace_{YYYYMMDD-HHMM}/` rồi chạy mới.

`_workspace/` đã nằm trong `.gitignore`; không commit nó.

### Bước 1: Xác định luồng và ghi yêu cầu

Tự làm, không giao cho agent.

- **Luồng B (SEO)** khi yêu cầu nói về thứ hạng, từ khóa, lên top, trang dịch vụ theo khu vực, nội dung để Google tìm thấy.
- **Luồng A (phát triển)** cho mọi thay đổi code khác.
- Yêu cầu có cả hai (ví dụ "thêm trang mới và sửa form liên hệ"): chạy luồng B trước, gộp phần còn lại vào cùng lần giao việc cho `web-builder`.

Ghi `_workspace/00_request.md`: nguyên văn yêu cầu, luồng đã chọn, phạm vi, tiêu chí hoàn thành. Nếu yêu cầu mơ hồ tới mức có hai cách hiểu dẫn tới hai kết quả khác nhau, hỏi người dùng trước khi tiếp tục.

### Bước 2 (chỉ luồng B): Nghiên cứu

Gọi `seo-strategist`. Prompt gồm: phạm vi (dịch vụ, cụm từ, hay "rà cả ba dịch vụ"), đường dẫn `_workspace/00_request.md`, và nơi ghi kết quả `_workspace/01_strategist_brief.md`.

Trong lúc chờ, không tự tìm kiếm lại những gì đã giao.

### Bước 3 (chỉ luồng B): Người dùng duyệt

Đọc `_workspace/01_strategist_brief.md` và trình bày cho người dùng:

- các việc trong mục A (làm trong code), kèm mức ưu tiên;
- mục B (cần chủ doanh nghiệp xác nhận): hỏi rõ từng điểm, vì không có xác nhận thì thông tin đó không được đưa lên trang;
- mục C (việc ngoài website) để họ biết phần nào code không làm thay được.

Chờ người dùng chọn việc nào làm. Ghi lựa chọn vào cuối `_workspace/00_request.md` dưới đề mục "Đã duyệt". Không bỏ qua bước này: nội dung trang là lời công ty nói với khách, phải do chủ quyết định.

### Bước 4: Thực hiện

Gọi `web-builder`. Prompt gồm: việc cần làm (luồng A: yêu cầu; luồng B: danh sách "Đã duyệt"), các file đầu vào trong `_workspace/`, và yêu cầu ghi `_workspace/02_builder_changes.md`.

### Bước 5: Kiểm thử kỹ thuật

Gọi `web-qa`. Đọc dòng đầu của báo cáo:

- `ĐẠT`: sang bước 6.
- `LỖI`: lưu báo cáo vào `_workspace/03_qa_report.md`, gọi lại `web-builder` kèm báo cáo, rồi gọi lại `web-qa`. Tối đa 2 vòng sửa; sau đó dừng và báo người dùng những lỗi còn lại.
- `CHƯA KIỂM ĐỦ`: không coi là đạt. Nói rõ với người dùng bước nào chưa kiểm được và vì sao (thường là thiếu `.env.local`), rồi hỏi họ muốn bổ sung để kiểm tiếp hay chấp nhận tiếp tục.

### Bước 6: Kiểm tra SEO

Chạy khi thay đổi đụng tới trang, route, metadata, sitemap, footer, menu hoặc nội dung hiển thị. Bỏ qua khi chỉ sửa API, test, script hay tài liệu, và ghi rõ là đã bỏ qua.

Gọi `seo-auditor` sau khi build đã đạt (nó cần thư mục `.next/`). Xử lý kết quả giống bước 5: `LỖI` thì lưu `_workspace/04_seo_audit.md`, quay lại `web-builder`, rồi chạy lại bước 5 và bước 6, tối đa 2 vòng.

### Bước 7: Báo cáo

Tự viết, dựa trên những gì đã thật sự xảy ra:

1. Đã đổi gì (theo `02_builder_changes.md` và `git diff --stat`).
2. Kết quả kiểm thử và kiểm tra SEO, kể cả phần chưa kiểm được.
3. Mục nào trong bản đề xuất chưa làm và vì sao.
4. Luồng B: nhắc lại việc ngoài website (mục C) và cách đo (mục D). Nói thẳng rằng thay đổi on-page làm tăng khả năng lên hạng nhưng không bảo đảm vị trí số 1; thứ hạng địa phương còn phụ thuộc Google Business Profile, đánh giá của khách và liên kết từ site khác, và Google cần vài tuần để phản ánh thay đổi.

Không commit, không push, không triển khai trừ khi người dùng yêu cầu. Khi commit, dùng dạng `type(scope): mô tả` bằng tiếng Anh như lịch sử của repo (commitlint sẽ chặn dạng khác).

## Truyền dữ liệu

| File                                | Ai ghi                                 | Ai đọc                            |
| ----------------------------------- | -------------------------------------- | --------------------------------- |
| `_workspace/00_request.md`          | Bạn                                    | Mọi agent                         |
| `_workspace/01_strategist_brief.md` | `seo-strategist`                       | Bạn, `web-builder`, `seo-auditor` |
| `_workspace/02_builder_changes.md`  | `web-builder`                          | `web-qa`, `seo-auditor`, bạn      |
| `_workspace/03_qa_report.md`        | Bạn (lưu báo cáo `web-qa` trả về)      | `web-builder`                     |
| `_workspace/04_seo_audit.md`        | Bạn (lưu báo cáo `seo-auditor` trả về) | `web-builder`                     |

Hai agent kiểm tra không có quyền ghi file, nên chúng trả báo cáo trong câu trả lời và bạn là người lưu lại.

## Xử lý lỗi

- Một agent thất bại (không trả kết quả, trả kết quả không theo mẫu): gọi lại một lần. Vẫn thất bại thì tiếp tục mà không có kết quả đó và ghi rõ phần thiếu trong báo cáo.
- Hết hạn mức sử dụng, hết phiên đăng nhập, bị từ chối quyền: không gọi lại, vì kết quả sẽ như cũ. Mở các file trong `_workspace/` và `git status` để xem việc đã tới đâu, ghi phần còn thiếu vào `_workspace/99_incomplete.md`, rồi báo người dùng.
- Khi phải làm thay phần việc của một agent bị dừng, chỉ ghi điều bạn tự kiểm chứng được. Không điền hộ nhận định của agent (ví dụ vì sao loại một cụm từ).
- `web-builder` báo yêu cầu mâu thuẫn với một bài test: không cho sửa test. Trình bày mâu thuẫn với người dùng; các test dữ liệu ghi lại quyết định của chủ doanh nghiệp.
- Hai nguồn cho thông tin khác nhau (ví dụ bản đề xuất và dữ liệu site ghi địa chỉ khác nhau): giữ cả hai kèm nguồn và hỏi người dùng, không tự chọn.

## Kịch bản kiểm thử

### Luồng bình thường (SEO)

Yêu cầu: "Tối ưu trang thu mua phế liệu Rạch Giá để lên top."

1. Bước 0: chưa có `_workspace/`, chạy mới. Bước 1: chọn luồng B, ghi `00_request.md`.
2. `seo-strategist` ghi `01_strategist_brief.md` với bảng cụm từ, đối thủ, mục A đến D.
3. Người dùng duyệt 3 việc trong mục A, từ chối đưa bảng giá lên trang.
4. `web-builder` sửa mục `thu-mua-phe-lieu-rach-gia` trong `src/data/localPages.js`, chạy test dữ liệu, ghi `02_builder_changes.md` với trang bị ảnh hưởng `/thu-mua-phe-lieu-rach-gia`.
5. `web-qa` trả `KẾT QUẢ: ĐẠT`.
6. `seo-auditor` chạy script trên cổng 3100 cho trang chủ và ba trang địa phương, trả `KẾT QUẢ: ĐẠT`.
7. Báo cáo: nội dung đã đổi, kết quả kiểm, việc ngoài website, cách đo; không hứa vị trí số 1.

### Luồng bình thường (phát triển)

Yêu cầu: "Thêm trường 'khối lượng ước tính' vào form liên hệ."

Luồng A: bỏ bước 2 và 3. `web-builder` sửa form, schema Zod và route API. `web-qa` đối chiếu trường của form với schema và route. Bước 6 chạy vì nội dung hiển thị của trang liên hệ thay đổi.

### Luồng lỗi

1. Title đề xuất dài 47 ký tự. `web-builder` chạy test dữ liệu, test chặn (quá 43 ký tự); nó rút gọn title và ghi lại trong `02_builder_changes.md`.
2. `web-qa` trả `KẾT QUẢ: CHƯA KIỂM ĐỦ` vì không có `.env.local` nên không build được. Bạn không sang bước 6 như thể đã đạt; bạn báo người dùng và hỏi họ muốn bổ sung `.env.local` hay tạm dừng.
3. Người dùng bổ sung, yêu cầu "chỉ kiểm tra lại". Bước 0 nhận ra `_workspace/` đang có, chạy lại từ bước 5.
4. `seo-auditor` báo `LỖI`: description trùng với trang khác. Lưu `04_seo_audit.md`, gọi `web-builder` sửa, chạy lại bước 5 và 6. Vòng thứ hai đạt.
