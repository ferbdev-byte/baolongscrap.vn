---
name: baolong-seo-research
description: 'Cách nghiên cứu SEO địa phương cho baolongscrap.vn: tìm cụm từ khách ở Rạch Giá, An Giang, Kiên Giang cũ dùng khi cần thu mua phế liệu, tiêu hủy tài liệu, phá dỡ, thanh lý; xem ai đang đứng trên; viết bản đề xuất việc cần làm. Dùng khi nghiên cứu từ khóa, phân tích đối thủ, lập kế hoạch lên top, hoặc tìm lý do một trang chưa lên hạng. Không dùng để sửa code trang (dùng baolong-local-page) hay kiểm tra kỹ thuật meta, canonical (dùng baolong-seo-audit).'
---

# Nghiên cứu SEO địa phương cho Bảo Long Scrap

Mục tiêu là biết chính xác site đang thua ai, ở cụm từ nào, vì lý do gì, để mỗi thay đổi trên site có căn cứ.

## Bối cảnh cần nhớ

- Công ty: Bảo Long Scrap, văn phòng tại A17-36A Khu Nam An Hòa, phường Rạch Giá, tỉnh An Giang. Thông tin chuẩn nằm ở `COMPANY` trong `src/data/localPages.js`.
- Địa danh: tỉnh Kiên Giang đã hợp nhất vào tỉnh An Giang, và Rạch Giá nay là phường. Người dân vẫn gõ cả tên cũ lẫn tên mới ("Rạch Giá Kiên Giang", "Rạch Giá An Giang", "Kiên Giang"). Hãy nghiên cứu cả hai cách gọi, vì bỏ tên cũ là bỏ phần lớn lượt tìm hiện tại.
- Dịch vụ đang có trang: thu mua phế liệu (Rạch Giá), tiêu hủy tài liệu bảo mật (An Giang), thu mua phá dỡ và hàng thanh lý (An Giang). Chủ doanh nghiệp đã bỏ mảng thu mua tài sản ngân hàng; không đề xuất lại.
- Bài blog do hệ thống `tracking` quản lý, không nằm trong repo này. Ý tưởng bài viết mới ghi thành đề xuất cho chủ doanh nghiệp, không giao cho `web-builder`.

## Quy trình

### 1. Đọc hiện trạng site

Đọc `src/data/localPages.js` (title, description, h1, faq của từng trang) và `src/utils/siteMetaData.js` (title, description trang chủ). Ghi lại mỗi trang đang nhắm cụm từ nào. Bước này tránh việc đề xuất thứ đã có.

### 2. Lập danh sách cụm từ

Ghép theo công thức `dịch vụ + địa danh`, thêm biến thể có ý định mua:

- Dịch vụ: thu mua phế liệu; thu mua sắt vụn / đồng / nhôm / inox; tiêu hủy tài liệu / hồ sơ / chứng từ; phá dỡ nhà cũ / công trình; thanh lý nhà xưởng / hàng tồn kho.
- Địa danh: Rạch Giá; An Giang; Kiên Giang; và các địa phương lớn lân cận mà công ty thật sự phục vụ.
- Biến thể: "giá cao", "tận nơi", "gần đây", "uy tín", "hôm nay".

Dùng WebSearch với chính các cụm từ này để xem gợi ý liên quan và câu hỏi người dùng hay hỏi, rồi bổ sung vào danh sách. Giữ khoảng 10 đến 20 cụm, xếp theo ý định mua (người gõ "thu mua phế liệu Rạch Giá" sắp gọi điện; người gõ "phế liệu là gì" thì chưa).

### 3. Xem kết quả tìm kiếm của từng cụm ưu tiên

Với 5 đến 8 cụm quan trọng nhất, tìm và ghi lại:

- 5 kết quả đầu là ai (đường dẫn), thuộc loại nào: site doanh nghiệp địa phương, site tổng hợp toàn quốc có trang cho từng tỉnh, trang danh bạ, mạng xã hội.
- baolongscrap.vn có xuất hiện không, ở trang nào của site.
- Có khối bản đồ (3 doanh nghiệp kèm bản đồ) không. Nếu có, thứ hạng phụ thuộc mạnh vào Google Business Profile hơn là nội dung trang.

Kết quả tìm kiếm bạn thấy có thể khác với người tìm ở Rạch Giá. Ghi chú điều này một lần ở đầu bản đề xuất.

### 4. Mở 2 đến 3 đối thủ đứng trên và so sánh

Với mỗi đối thủ, dùng WebFetch và ghi: title, H1, các đề mục chính, độ dài tương đối, có số điện thoại và địa chỉ địa phương không, có bảng giá, hình ảnh thật, câu hỏi thường gặp không. So với trang tương ứng của site để tìm khoảng trống: chủ đề họ trả lời mà site chưa trả lời.

Khoảng trống hợp lệ là điều site có thể nói thật. Nếu đối thủ thắng nhờ bảng giá mà site chưa công bố giá, đó là mục "Cần chủ doanh nghiệp xác nhận", không phải việc cho `web-builder`.

### 5. Viết bản đề xuất

Ghi vào `_workspace/01_strategist_brief.md` theo mẫu dưới. Mỗi việc trong mục A phải đủ cụ thể để làm ngay: trang nào, trường nào trong `localPages.js` (hoặc file nào), giá trị đề xuất, lý do kèm nguồn.

Khi đề xuất title và description, tự đếm ký tự: title của trang địa phương tối đa 43 ký tự (site tự nối thêm " | Bảo Long Scrap", tổng không quá 60); description từ 110 đến 155 ký tự và phải chứa số 087.678.9252. Bài test sẽ chặn nếu sai.

## Mẫu bản đề xuất

```markdown
# Đề xuất SEO: {phạm vi} ({ngày})

Lưu ý: kết quả tìm kiếm dưới đây lấy từ {nơi/công cụ}, có thể khác với người tìm tại Rạch Giá.

## Tóm tắt

3 đến 5 dòng: site đang ở đâu, thua ai, việc đáng làm nhất.

## Cụm từ mục tiêu

| Cụm từ | Ý định | Trang của site nên nhắm | Site đang xuất hiện? | Ai đứng đầu |

## Đối thủ

Mỗi đối thủ: đường dẫn, họ hơn ở điểm nào, site hơn ở điểm nào.

## A. Việc làm trong code (giao cho web-builder)

1. [Ưu tiên cao] Trang `/slug`, trường `title`: "hiện tại" -> "đề xuất" (N ký tự). Lý do: ... Nguồn: ...

## B. Cần chủ doanh nghiệp xác nhận trước khi đưa lên trang

- Thông tin gì, vì sao giúp lên hạng, đối thủ nào đang dùng.

## C. Việc ngoài website (chủ doanh nghiệp tự làm)

- Google Business Profile: ...
- Đánh giá của khách: ...
- Danh bạ và liên kết địa phương: ...
- Ý tưởng bài blog (đăng qua hệ thống tracking): ...

## D. Cách đo kết quả

Cụm từ nào theo dõi trong Google Search Console, sau bao lâu xem lại.

## Chưa kiểm tra được

Cụm từ hoặc trang không mở được, nếu có.
```

## Điều không làm

- Không bịa lượng tìm kiếm, thứ hạng hay số liệu.
- Không đề xuất nhồi từ khóa, trang nhân bản theo từng xã phường, hay nội dung sao chép từ đối thủ. Các cách này có thể làm site bị phạt, đi ngược mục tiêu.
- Không hứa "top 1". Nói rõ việc nào tăng khả năng lên hạng và việc nào nằm ngoài tầm kiểm soát của code.
