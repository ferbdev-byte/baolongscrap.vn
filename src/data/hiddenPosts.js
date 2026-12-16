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
  'quy-trinh-xu-ly-chat-thai-nguy-hai': {
    description:
      'Quy trình xử lý chất thải nguy hại: ổn định hóa rắn, xử lý nước thải theo mẻ, tách dầu bằng tuyển nổi và tái chế. Bài viết của Bảo Long Scrap.',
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
};

module.exports = { HIDDEN_POSTS, REMOVED_POSTS, POST_META_FIXES, isHiddenPost };
