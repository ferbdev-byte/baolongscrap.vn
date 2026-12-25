// Posts the site does not show: not in the blog list, post pages, related posts, sitemap or rss, whatever the source.
// Each one answers a 301 to `to` (next.config.js builds the redirects from this list). Delete a line to show the post again.
// prettier-ignore
const HIDDEN_POSTS = [
  { slug: 'hotel-anhdao', to: '/thu-mua-pha-do-thanh-ly-an-giang', reason: 'one demolition job, not a service page' },
  { slug: 'phu-pham-nong-nghiep', to: '/blog', reason: 'agricultural by-products: not a service of the company' },
  { slug: 'phu-pham-nong-nghiep-vietnam', to: '/blog', reason: 'agricultural by-products: not a service of the company' },
  { slug: 'phu-pham-xo-dua', to: '/blog', reason: 'agricultural by-products: not a service of the company' },
  { slug: 'phu-pham-nong-nghiep-vo-trau', to: '/blog', reason: 'agricultural by-products: not a service of the company' },
  { slug: 'tieu-huy-thuoc-va-duoc-pham-het-han', to: '/tieu-huy-tai-lieu-an-giang', reason: 'medicine destruction may need a licence the company may not hold' },
];

// Old post URLs that no longer exist in any source but are still linked from other posts: 301 to the closest live page.
// prettier-ignore
const REMOVED_POSTS = [
  { slug: 'cac-buoc-can-thiet-trong-quy-trinh-tieu-huy-tai-lieu-bao-mat', to: '/blogs/quy-trinh-tieu-huy-ho-so-tai-lieu-dung-chuan-huong-dan-chi-tiet-tu-a-den-z' },
  { slug: 'gioi-thieu-ve-quy-trinh-tieu-huy-tai-lieu', to: '/blogs/quy-trinh-tieu-huy-ho-so-tai-lieu-dung-chuan-huong-dan-chi-tiet-tu-a-den-z' },
  { slug: 'quy-trinh-tieu-huy-ho-so-tai-lieu-nhan-su-dung-cach', to: '/blogs/quy-trinh-tieu-huy-ho-so-tai-lieu-dung-chuan-huong-dan-chi-tiet-tu-a-den-z' },
  { slug: 'quy-dinh-ve-tieu-huy-tai-lieu', to: '/blogs/quy-dinh-ve-tieu-huy-ho-so-cap-nhat-moi-nhat-huong-dan-thuc-hien' },
  { slug: 'huong-dan-tieu-huy-tai-lieu-het-gia-tri-bao-ve-thong-tin-hieu-qua', to: '/blogs/huy-tai-lieu-het-han-luu-tru-theo-quy-dinh-cua-bo-noi-vu' },
  { slug: 'cong-ty-tieu-huy-tai-lieu-uy-tin-tai-kien-giang', to: '/tieu-huy-tai-lieu-an-giang' },
  { slug: 'dich-vu-tieu-huy-tai-lieu-chuyen-nghiep-tai-kien-giang-bao-long-scrap', to: '/tieu-huy-tai-lieu-an-giang' },
];

const isHiddenPost = slug => HIDDEN_POSTS.some(post => post.slug === slug);

// Title/description fixes for posts whose stored ones are wrong; the site never writes back to tracking.
// Every word comes from the post body itself.
const POST_META_FIXES = {
  // B214b: the licence covers medical hazardous waste only; the plant and wastewater details in the stored body are
  // unconfirmed, so title and snippet name medical waste (replacement body drafted for the owner to post in tracking)
  'quy-trinh-xu-ly-chat-thai-nguy-hai': {
    title: 'Quy Trình Xử Lý Chất Thải Y Tế Nguy Hại',
    description:
      'Chất thải y tế nguy hại của bệnh viện, phòng khám: phân loại tại nơi phát sinh, thu gom, lưu giữ rồi bàn giao để xử lý theo hợp đồng. Gọi 087.678.9252.',
  },
  'rac-thai-nhua': {
    title: 'Rác Thải Nhựa Tăng Cao Đến Năm 2050',
    description:
      'Mỗi năm con người tạo ra khoảng 300 triệu tấn nhựa nhưng chỉ khoảng 5% được tái chế hiệu quả. Rác thải nhựa ảnh hưởng môi trường ra sao.',
  },
  // the stored one promised "giá cao hơn 10-30%, dọn dẹp miễn phí", which nothing on the site backs
  'toi-uu-chi-phi-van-hanh-xanh-bien-phe-lieu-thanh-loi-nhuan': {
    description:
      'Phế liệu nằm im là chi phí: sắt vụn, đồng, giấy báo cũ có thể bán lại. Cách doanh nghiệp ĐBSCL và TP.HCM giảm chi phí vận hành cùng Bảo Long Scrap.',
  },
  // the old title repeated the brand the layout template already appends
  'bao-long-scrap-tuyen-dung': { title: 'Tuyển Lao Động Phổ Thông Và Kế Toán Hành Chính' },
  // B144: the stored titles aimed at "thu mua phế liệu Kiên Giang / An Giang", the head terms of the local pages; a question angle
  // stops the post competing with /thu-mua-phe-lieu-rach-gia and the home page (slug and content unchanged)
  'thu-mua-phe-lieu-kien-giang-nay-thuoc-an-giang': {
    title: 'Kiên Giang Nay Thuộc An Giang: Bán Phế Liệu Gọi Ai?',
  },
  'phe-lieu-co-can-phan-loai-truoc-khi-ban-an-giang': {
    title: 'Phế Liệu Có Cần Phân Loại Trước Khi Bán?',
  },
  // B144: position ~8.7 but 2.6% CTR; title and snippet now say what the post holds (legal basis, steps, the form)
  // B245: four posts aimed at the head terms of /tieu-huy-tai-lieu-an-giang ("tiêu hủy tài liệu / hồ sơ An Giang / Kiên Giang",
  // "dịch vụ tiêu hủy tài liệu"), so Google split the score. Each now answers one question the post body already answers;
  // slugs and bodies stay. linkToService adds one keyword link to the service page after the body (these bodies sit in tracking).
  'tieu-huy-ho-so-het-han-truong-hoc-benh-vien-an-giang': {
    title: 'Hồ Sơ Học Sinh Và Bệnh Án Hết Hạn: Làm Gì Trước Khi Hủy?',
    description:
      'Hồ sơ học sinh, bệnh án hết hạn lưu trữ: đơn vị cần lập danh mục, xét giá trị, có quyết định rồi mới giao hủy. Có biên bản. Gọi 087.678.9252.',
  },
  'cong-ty-tieu-huy-tai-lieu-ho-so-giay-tai-kien-giang-bao-long-scrap': {
    title: 'Khi Nào Doanh Nghiệp Nên Giải Phóng Tài Liệu Giấy?',
    description:
      'Tài liệu giấy hết hạn, kho đầy, cần giữ bí mật hay sau giải thể: bốn lúc doanh nghiệp nên cân nhắc tiêu hủy. Gọi Bảo Long Scrap 087.678.9252.',
    linkToService: true,
  },
  'dich-vu-tieu-huy-tai-lieu-dinh-ky-cho-cac-truong-dai-hoc-cao-dang': {
    title: 'Trường Đại Học, Cao Đẳng Hủy Hồ Sơ Định Kỳ Thế Nào?',
    description:
      'Trường đại học, cao đẳng nên hủy hồ sơ hết hạn định kỳ ra sao: hồ sơ hành chính, học tập, thi cử và 5 bước thực hiện. Gọi 087.678.9252.',
    linkToService: true,
  },
  'nhung-tieu-chi-quan-trong-khi-chon-dich-vu-tieu-huy-tai-lieu-cho-truong-hoc': {
    title: 'Trường Học Nên Hỏi Gì Khi Chọn Nơi Hủy Hồ Sơ?',
    description:
      'Trường học cần hỏi gì khi chọn nơi hủy hồ sơ: kinh nghiệm, quy trình rõ ràng, hình thức tiêu hủy an toàn, hỗ trợ tại chỗ. Gọi 087.678.9252.',
    linkToService: true,
  },
  'mau-bien-ban-tieu-huy-tai-lieu-het-gia-tri-moi-nhat-2025': {
    title: 'Mẫu Biên Bản Tiêu Hủy Tài Liệu Hết Giá Trị Và 4 Bước Làm',
    description:
      'Mẫu biên bản tiêu hủy tài liệu hết giá trị, các nội dung bắt buộc, cơ sở pháp lý và 4 bước từ lập hội đồng tới tổ chức tiêu hủy. Gọi 087.678.9252.',
  },
};

module.exports = { HIDDEN_POSTS, REMOVED_POSTS, POST_META_FIXES, isHiddenPost };
