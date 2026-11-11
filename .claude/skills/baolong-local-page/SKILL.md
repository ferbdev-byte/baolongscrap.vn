---
name: baolong-local-page
description: 'Cách thêm và sửa trang dịch vụ địa phương của baolongscrap.vn (ví dụ /thu-mua-phe-lieu-rach-gia): dữ liệu trong src/data/localPages.js, route, metadata, dữ liệu có cấu trúc, sitemap, liên kết ở footer và các ràng buộc mà bài test kiểm. Dùng khi tạo trang dịch vụ mới theo khu vực, sửa title, description, H1, FAQ, nội dung của trang địa phương, hoặc sửa meta của trang chủ. Không dùng để nghiên cứu từ khóa (dùng baolong-seo-research) hay viết bài blog (blog do hệ thống tracking quản lý, không nằm trong repo này).'
---

# Trang dịch vụ địa phương

Mỗi trang địa phương được sinh từ một mục dữ liệu. Sửa nội dung nghĩa là sửa dữ liệu; component và route gần như không phải đụng tới.

## Các file liên quan

| File                                             | Vai trò                                                                                       |
| ------------------------------------------------ | --------------------------------------------------------------------------------------------- |
| `src/data/localPages.js`                         | Nguồn dữ liệu duy nhất: `COMPANY`, `AREAS_NOTE`, mảng `LOCAL_PAGES`, hàm `getLocalPage(slug)` |
| `src/app/{slug}/page.js`                         | Route của từng trang, 8 dòng, chỉ gọi `getLocalPage` và `localMetadata`                       |
| `src/components/LocalPage/LocalServicePage.js`   | Giao diện, `localMetadata(page)` và JSON-LD (`BreadcrumbList`, `Service`, `FAQPage`)          |
| `src/app/sitemap.js`                             | Tự thêm mọi trang trong `LOCAL_PAGES`                                                         |
| `src/components/Footer/ModernFooter.js`          | Tự thêm liên kết footer từ `footerLabel`                                                      |
| `src/data/__tests__/localPages.test.js`          | Bài test ghi lại các quy tắc bên dưới                                                         |
| `src/utils/siteMetaData.js`, `src/app/layout.js` | Title và description trang chủ; mẫu title `%s \| Bảo Long Scrap`                              |

## Quy tắc nội dung (bài test sẽ chặn nếu vi phạm)

Các quy tắc này ghi lại quyết định của chủ doanh nghiệp. Khi một yêu cầu mâu thuẫn với chúng, dừng lại và báo, đừng sửa test cho qua.

- **Chỉ nói điều site đã nói ở nơi khác.** Không ghi giá tiền, giờ làm việc, "24/7", chứng nhận, giấy phép, ISO. Những thông tin này chưa được nêu thống nhất trên site, nên bị để ngoài cho tới khi chủ xác nhận. Regex trong test: `ISO|giờ làm việc|\d+\s?(đ|đồng|k/kg|VNĐ|vnđ)|24/7|chứng nhận|giấy phép`.
- **Không nhắc tới thu mua tài sản ngân hàng** ("tài sản ngân hàng", "ngân hàng thanh lý"), và không liên kết bài blog có `ngan-hang` trong slug. Chủ doanh nghiệp đã bỏ mảng này ngày 10/11/2026.
- **Title**: tối đa 43 ký tự, vì site nối thêm " | Bảo Long Scrap" (17 ký tự) và Google cắt ở khoảng 60. Không trùng title trang khác.
- **Description**: 110 đến 155 ký tự, có chứa `087.678.9252`.
- **Đủ nội dung**: ít nhất 3 `highlights`, 3 mục `list`, 3 `steps`, 3 `faq`; mỗi câu hỏi kết thúc bằng `?`, mỗi câu trả lời dài hơn 30 ký tự; `areaServed` không rỗng.
- **Liên kết phải có thật**: `relatedPages` chỉ chứa slug có trong `LOCAL_PAGES` và khác chính nó. `relatedPosts` là slug bài blog; slug không tồn tại sẽ bị bỏ qua lặng lẽ khi hiển thị, nên hãy kiểm tra slug có thật trước khi thêm.
- **Thông tin công ty** (`COMPANY`) không đổi trừ khi chủ doanh nghiệp yêu cầu rõ. Sai số điện thoại hay địa chỉ ở một nơi làm Google mất tin tưởng vào toàn bộ thông tin địa phương.

Đếm ký tự theo ký tự Unicode (`[...text].length`), không theo byte: tiếng Việt có dấu nên hai cách đếm khác nhau.

## Một trang cho một dịch vụ thật ở một khu vực thật

Không tạo một trang cho từng xã, phường với nội dung chỉ đổi tên địa danh. Trang nhân bản mỏng nội dung bị Google coi là trang cửa ngõ và có thể kéo thứ hạng cả site xuống. Chỉ thêm trang mới khi có nội dung riêng thật sự: dịch vụ khác, hoặc khu vực mà công ty có điều khác để nói (quy trình, loại khách hàng, câu hỏi riêng).

Trước khi thêm trang, kiểm tra xem cụm từ mục tiêu có thể được phục vụ bằng cách bổ sung nội dung cho trang đang có hay không. Hai trang cùng nhắm một cụm từ sẽ tự cạnh tranh nhau.

## Sửa một trang đang có

1. Sửa mục tương ứng trong `LOCAL_PAGES`.
2. Giữ từ khóa chính ở `title`, `h1`, câu đầu của `lead` và ít nhất một câu hỏi trong `faq`, viết tự nhiên như nói với khách. Nhồi cùng một cụm từ nhiều lần làm trang khó đọc và không giúp lên hạng.
3. Chạy `npx jest src/data/__tests__/localPages.test.js`.

## Thêm một trang mới

1. Thêm một mục vào `LOCAL_PAGES` với đủ các trường như trang mẫu `thu-mua-phe-lieu-rach-gia`: `slug`, `footerLabel`, `title`, `description`, `eyebrow`, `h1`, `lead`, `serviceName`, `areaServed`, `highlights`, `listTitle`, `list`, `listNote`, `stepsTitle`, `steps`, `faq`, `relatedPosts`, `relatedPages`. Xem các trang hiện có để biết trường tùy chọn nào đang dùng.
2. Tạo `src/app/{slug}/page.js` bằng cách sao chép route của một trang hiện có và đổi slug. Test yêu cầu mỗi slug có thư mục route.
3. Thêm slug mới vào `relatedPages` của các trang liên quan, để trang mới có liên kết nội bộ trỏ tới.
4. Sitemap và footer tự cập nhật; không sửa hai file đó.
5. Chạy `npx jest src/data/__tests__/localPages.test.js`.

Slug viết không dấu, nối bằng gạch ngang, có dịch vụ và địa danh (`thu-mua-phe-lieu-rach-gia`). Không đổi slug của trang đã lên production: đường dẫn cũ mất thứ hạng đã có, trừ khi kèm chuyển hướng 301 trong `next.config.js`.

## Sửa meta trang chủ

Title và description trang chủ nằm trong `src/utils/siteMetaData.js`. Title ở đây đã gồm tên thương hiệu, nên cả chuỗi phải không quá 60 ký tự.

## Báo cáo sau khi làm

Ghi vào `_workspace/02_builder_changes.md` danh sách đường dẫn trang bị ảnh hưởng (ví dụ `/thu-mua-phe-lieu-rach-gia`, `/` nếu sửa footer hoặc trang chủ), để `seo-auditor` biết phải kiểm trang nào.
