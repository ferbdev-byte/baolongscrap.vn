// Posts kept in the repo, in the shape of a tracking/Supabase `blogs` row, merged into getAllBlogs (B214b, 23/12/2026).
// Tracking stays the system of record: a post there with the same slug replaces the one here.
// Every legal point cites the text it comes from; nothing here states a price, a licence or a client.
// prettier-ignore
const LOCAL_POSTS = [
  {
    id: 'local-tieu-huy-hoa-don-giay-ho-so-va-thoi-han',
    slug: 'tieu-huy-hoa-don-giay-ho-so-va-thoi-han',
    title: 'Tiêu Hủy Hóa Đơn Giấy: Hồ Sơ Và Thời Hạn',
    description:
      'Hóa đơn giấy không dùng nữa phải tiêu hủy chậm nhất 30 ngày sau khi báo cơ quan thuế. Hồ sơ cần lập theo Điều 27 Nghị định 123/2020/NĐ-CP.',
    image: '/anh/camera.webp',
    author: 'Bảo Long Scrap',
    tags: ['tieu huy giay', 'hoa don', 'chung tu ke toan'],
    is_published: true,
    published_at: '2026-12-23T08:00:00+07:00',
    created_at: '2026-12-23T08:00:00+07:00',
    updated_at: '2026-12-23T08:00:00+07:00',
    content: `Nhiều doanh nghiệp đã dùng hóa đơn điện tử, nhưng trong tủ vẫn còn những quyển hóa đơn giấy đặt in chưa dùng hết. Số hóa đơn này không được bỏ đi như giấy thường. Bài dưới đây tóm tắt cách tiêu hủy theo Điều 27 Nghị định 123/2020/NĐ-CP về hóa đơn, chứng từ.

## Hóa đơn nào phải tiêu hủy

Theo khoản 1 Điều 27, doanh nghiệp, tổ chức kinh tế, hộ và cá nhân kinh doanh có hóa đơn không tiếp tục sử dụng thì phải tiêu hủy. Cần tách ba trường hợp:

- **Hóa đơn chưa lập, không dùng nữa:** tiêu hủy theo các bước trong bài này.
- **Hóa đơn đã lập:** là chứng từ kế toán, chỉ được hủy theo pháp luật về kế toán, tức là khi đã hết thời hạn lưu trữ. Xem bài [chứng từ kế toán lưu trữ bao lâu thì được hủy](/blogs/chung-tu-ke-toan-luu-tru-bao-lau-thi-duoc-huy).
- **Hóa đơn chưa lập nhưng là vật chứng của vụ án:** không tiêu hủy, xử lý theo quy định của pháp luật.

## Thời hạn tiêu hủy

- Chậm nhất 30 ngày kể từ ngày thông báo với cơ quan thuế.
- Nếu cơ quan thuế đã thông báo hóa đơn hết giá trị sử dụng (trừ trường hợp do cưỡng chế nợ thuế): chậm nhất 10 ngày kể từ ngày cơ quan thuế thông báo, hoặc kể từ ngày tìm lại được hóa đơn đã mất.

## Bốn bước và hồ sơ cần có

Khoản 2 Điều 27 quy định các bước sau:

1. **Lập bảng kiểm kê hóa đơn cần tiêu hủy.** Bảng ghi tên hóa đơn, ký hiệu mẫu số, ký hiệu hóa đơn và số lượng hủy, từ số mấy đến số mấy. Nếu các số không liền nhau thì kê từng số.
2. **Lập Hội đồng tiêu hủy hóa đơn.** Doanh nghiệp, tổ chức kinh tế phải có hội đồng, gồm đại diện lãnh đạo và đại diện bộ phận kế toán. Hộ, cá nhân kinh doanh không phải lập hội đồng.
3. **Tiêu hủy và lập biên bản.** Các thành viên hội đồng ký vào biên bản tiêu hủy hóa đơn và chịu trách nhiệm trước pháp luật nếu có sai sót.
4. **Lập thông báo kết quả hủy hóa đơn** theo Mẫu số 02/HUY-HĐG, Phụ lục IA của Nghị định. Thông báo ghi loại, ký hiệu, số lượng hóa đơn hủy, lý do hủy, ngày giờ hủy và phương pháp tiêu hủy.

Hồ sơ tiêu hủy gồm quyết định thành lập hội đồng (hộ, cá nhân kinh doanh thì không có), bảng kiểm kê, biên bản tiêu hủy và thông báo kết quả. Hồ sơ lưu tại đơn vị dùng hóa đơn.

Riêng thông báo kết quả lập thành 2 bản. Một bản lưu, một bản gửi cơ quan thuế quản lý trực tiếp, chậm nhất 5 ngày kể từ ngày tiêu hủy.

## Hủy bằng cách nào

Điều 27 không bắt buộc một cách hủy cụ thể, nhưng thông báo kết quả phải ghi phương pháp đã dùng. Cách nào cũng phải bảo đảm hóa đơn không còn đọc hay dùng lại được. Với số lượng nhiều, băm nhỏ bằng máy nhanh và đều hơn xé tay.

## Lưu ý trước khi làm

- Nghị định 70/2025/NĐ-CP sửa đổi, bổ sung một số điều của Nghị định 123/2020/NĐ-CP, có hiệu lực từ 01/6/2025. Trước khi lập hồ sơ, nên đối chiếu văn bản đang có hiệu lực hoặc hỏi cơ quan thuế quản lý.
- Bài viết tóm tắt quy định để tham khảo, không thay cho hướng dẫn của cơ quan thuế.

## Bảo Long Scrap giúp được khâu nào

Bảo Long Scrap nhận [tiêu hủy tài liệu, chứng từ tại An Giang](/tieu-huy-tai-lieu-an-giang): thu gom tận nơi, niêm phong, băm nhỏ dưới camera và lập biên bản tiêu hủy. Doanh nghiệp vẫn tự lập hội đồng, bảng kiểm kê, biên bản tiêu hủy hóa đơn và thông báo gửi cơ quan thuế.

Với bệnh viện, phòng khám, công ty còn [thu gom, xử lý chất thải y tế nguy hại](/thu-gom-chat-thai-y-te-an-giang) theo hợp đồng. Gọi hoặc nhắn Zalo 087.678.9252 để được báo giá.

## Nguồn

- [Nghị định 123/2020/NĐ-CP quy định về hóa đơn, chứng từ](https://vanban.chinhphu.vn/?pageid=27160&docid=201365), Điều 27.
`,
  },
  {
    id: 'local-chung-tu-ke-toan-luu-tru-bao-lau-thi-duoc-huy',
    slug: 'chung-tu-ke-toan-luu-tru-bao-lau-thi-duoc-huy',
    title: 'Chứng Từ Kế Toán Lưu Trữ Bao Lâu Thì Được Hủy?',
    description:
      'Chứng từ kế toán lưu ít nhất 5 năm, 10 năm hay vĩnh viễn, tính từ ngày nào, và hết hạn thì lập hội đồng, biên bản tiêu hủy ra sao theo Nghị định 174/2016.',
    image: '/anh/may-bam.webp',
    author: 'Bảo Long Scrap',
    tags: ['tieu huy giay', 'chung tu ke toan'],
    is_published: true,
    published_at: '2026-12-23T08:30:00+07:00',
    created_at: '2026-12-23T08:30:00+07:00',
    updated_at: '2026-12-23T08:30:00+07:00',
    content: `Kho chứng từ kế toán dày lên mỗi năm. Hủy sớm thì vi phạm quy định lưu trữ, giữ mãi thì tốn chỗ và dễ lộ thông tin. Thời hạn lưu trữ do Điều 41 Luật Kế toán 2015 và các Điều 12 đến 17 Nghị định 174/2016/NĐ-CP quy định.

Bài này dành cho doanh nghiệp. Cơ quan nhà nước hủy tài liệu hết giá trị theo pháp luật về lưu trữ, xem bài [hủy tài liệu hết hạn lưu trữ](/blogs/huy-tai-lieu-het-han-luu-tru-theo-quy-dinh-cua-bo-noi-vu).

## Ba mức thời hạn lưu trữ

| Lưu ít nhất | Gồm những gì (tóm tắt) | Căn cứ |
| --- | --- | --- |
| 5 năm | Chứng từ không dùng trực tiếp để ghi sổ và lập báo cáo tài chính, như phiếu thu, phiếu chi, phiếu nhập kho, phiếu xuất kho không lưu trong tập tài liệu của bộ phận kế toán. Tài liệu kế toán dùng cho quản lý, điều hành. | Điều 12 Nghị định 174/2016/NĐ-CP |
| 10 năm | Chứng từ dùng trực tiếp để ghi sổ và lập báo cáo tài chính; sổ kế toán chi tiết, tổng hợp; báo cáo tài chính tháng, quý, năm; biên bản tiêu hủy tài liệu kế toán. Tài liệu về thanh lý, nhượng bán tài sản cố định; về chia, tách, sáp nhập, giải thể, phá sản. Hồ sơ kiểm toán, thanh tra, kiểm tra. Các tài liệu khác không thuộc nhóm 5 năm và nhóm vĩnh viễn. | Điều 13 |
| Vĩnh viễn | Tài liệu có tính sử liệu, có ý nghĩa quan trọng về kinh tế, an ninh, quốc phòng. Ở doanh nghiệp, người đứng đầu hoặc người đại diện theo pháp luật quyết định tài liệu nào thuộc nhóm này. | Điều 14 |

Hai điểm hay bị bỏ sót:

- Nếu luật khác buộc lưu lâu hơn 5 năm hay 10 năm thì lưu theo luật đó (khoản 3 Điều 12, khoản 7 Điều 13).
- "Vĩnh viễn" là lưu trên 10 năm cho tới khi tài liệu hư hỏng tự nhiên (khoản 3 Điều 14).

## Tính thời hạn từ ngày nào

Theo Điều 15, phần lớn tài liệu tính thời hạn từ ngày kết thúc kỳ kế toán năm. Ví dụ: chứng từ dùng để ghi sổ của năm tài chính kết thúc ngày 31/12/2015 phải lưu ít nhất 10 năm, tức là tới hết ngày 31/12/2025.

Một số loại tính từ mốc khác:

- Tài liệu quyết toán dự án hoàn thành nhóm B, C: từ ngày báo cáo quyết toán được duyệt.
- Tài liệu về thành lập đơn vị: từ ngày thành lập. Về chia, tách, sáp nhập, chuyển đổi: từ ngày thực hiện việc đó. Về giải thể, phá sản: từ ngày hoàn thành thủ tục.
- Hồ sơ kiểm toán, thanh tra, kiểm tra: từ ngày có báo cáo kiểm toán hoặc kết luận thanh tra, kiểm tra.

Luật Kế toán (khoản 3 Điều 41) còn yêu cầu đưa tài liệu kế toán vào lưu trữ trong 12 tháng kể từ ngày kết thúc kỳ kế toán năm hoặc kết thúc công việc kế toán.

## Hết hạn rồi thì hủy thế nào

Điều 16 cho phép tiêu hủy tài liệu đã hết hạn, nếu cơ quan nhà nước có thẩm quyền không có chỉ định khác. Việc hủy do người đại diện theo pháp luật của đơn vị quyết định. Tài liệu của đơn vị nào thì đơn vị đó tiêu hủy. Có thể đốt, cắt, xé nhỏ hoặc cách khác, miễn là thông tin, số liệu trên đó không thể dùng lại.

Điều 17 quy định thủ tục:

1. **Lập hội đồng.** Người đại diện theo pháp luật quyết định thành lập "Hội đồng tiêu hủy tài liệu kế toán hết thời hạn lưu trữ". Hội đồng gồm lãnh đạo đơn vị, kế toán trưởng, đại diện bộ phận lưu trữ và người khác được chỉ định.
2. **Kiểm kê và lập danh mục.** Hội đồng kiểm kê, đánh giá, phân loại tài liệu theo từng loại, lập "Danh mục tài liệu kế toán tiêu hủy".
3. **Tiêu hủy và lập biên bản ngay sau đó.** "Biên bản tiêu hủy tài liệu kế toán hết thời hạn lưu trữ" ghi loại tài liệu đã hủy, thời hạn lưu trữ của mỗi loại, hình thức tiêu hủy, kết luận và chữ ký các thành viên hội đồng.

Biên bản tiêu hủy này cũng là tài liệu kế toán, phải lưu ít nhất 10 năm (khoản 1 Điều 13).

## Lưu ý trước khi hủy

- Luật Kế toán và các nghị định hướng dẫn có thể được sửa đổi. Trước khi hủy, nên đối chiếu văn bản đang có hiệu lực.
- Bài viết tóm tắt quy định để tham khảo, không thay cho ý kiến của kế toán trưởng hay cơ quan quản lý.

## Bảo Long Scrap giúp được khâu nào

Bảo Long Scrap nhận [tiêu hủy tài liệu, chứng từ kế toán tại An Giang](/tieu-huy-tai-lieu-an-giang): thu gom tận nơi, niêm phong, băm nhỏ dưới camera và lập biên bản tiêu hủy. Hội đồng của doanh nghiệp vẫn tự lập danh mục và biên bản theo Điều 17.

Bệnh viện, phòng khám có hồ sơ cũ cần hủy cũng có thể hỏi thêm về [thu gom, xử lý chất thải y tế nguy hại](/thu-gom-chat-thai-y-te-an-giang). Gọi hoặc nhắn Zalo 087.678.9252.

## Nguồn

- [Luật Kế toán số 88/2015/QH13](https://vanban.chinhphu.vn/default.aspx?pageid=27160&docid=183198), Điều 41.
- [Nghị định 174/2016/NĐ-CP quy định chi tiết một số điều của Luật Kế toán](https://vanban.chinhphu.vn/default.aspx?pageid=27160&docid=187897), Điều 12 đến Điều 17.
`,
  },
];

module.exports = { LOCAL_POSTS };
