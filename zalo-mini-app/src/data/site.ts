// Content reused from baolongscrap.vn; images are served from the website (public/), not bundled.
import { SITE_URL } from "@/lib/config";

// Through the website's Next.js image optimizer: ~95 KB webp instead of 500-800 KB originals
const img = (path: string, w = 640) => `${SITE_URL}/_next/image?url=${encodeURIComponent(path)}&w=${w}&q=75`;

const img128 = (path: string) => img(path, 128);

export const BANNERS = [
  { image: img("/blogs/bao-long-scrap-kien-giang-9303.jpg"), title: "Thu mua phế liệu giá cao", sub: "Thu gom tận nơi · Thanh toán ngay", material: "Sắt thép" },
  { image: img("/blogs/Tai-lieu-mat.webp"), title: "Tiêu hủy tài liệu mật", sub: "Đúng quy trình · Có biên bản xác nhận", material: "Tài liệu mật" },
  { image: img("/blogs/co-so-tieu-huy-cua-cong-ty-bao-long-scrap-tai-kien-giang.jpg"), title: "Thanh lý máy móc, nhà xưởng", sub: "Định giá nhanh, minh bạch", material: "Máy móc cũ" },
];

// Same services as the website contact form; `material` preselects the quote form
export const SERVICES = [
  {
    image: img("/blogs/cong-ty-bao-long-scrap-9302.jpg"),
    kicker: "Thu mua phế liệu",
    title: "Kim loại, giấy, nhựa",
    note: "Sắt thép, đồng, nhôm, inox, carton…",
    material: "Sắt thép",
  },
  {
    image: img("/blogs/dich-vu-tieu-huy-tai-lieu-chuyen-nghiep-tai-kien-giang-bao-long-scrap-1.jpg"),
    kicker: "Tiêu hủy",
    title: "Tài liệu, thuốc, vật tư y tế",
    note: "Bảo mật, có biên bản",
    material: "Tài liệu mật",
  },
  {
    image: img("/blogs/cong-ty-bao-long-scrap-9305.jpg"),
    kicker: "Thanh lý tài sản",
    title: "Máy móc, nhà xưởng, tàu bè",
    note: "Khảo sát tận nơi",
    material: "Máy móc cũ",
  },
];

// From src/app/page.js PARTNERS on the website
export const PARTNERS = [
  { name: "BV Đa khoa An Giang", logo: img128("/blogs/dakhoalogo.png") },
  { name: "MM Mega Market", logo: img128("/blogs/logo-mm-mega-mart-compressed.png") },
  { name: "Bia Sài Gòn KG", logo: img128("/blogs/biasaigonkiengianglogo.png") },
  { name: "BV Y học cổ truyền", logo: img128("/blogs/benhvienyhoccotruyen.png") },
  { name: "BV Sản Nhi KG", logo: img128("/blogs/sannhilogo.png") },
  { name: "BV Hòa Bình Rạch Giá", logo: img128("/blogs/hoabinhrachgia.png") },
  { name: "BV Ung Bướu KG", logo: img128("/blogs/ungbuoulogo.png") },
  { name: "Y dược cổ truyền KG", logo: img128("/blogs/yduoccotruyenkg.png") },
];

// Same facts as the website About section; no unsourced counts (owner 22/12/2026)
export const STATS = [
  { value: "2022", label: "năm thành lập" },
  { value: "T2 - T7", label: "8:00 - 17:00" },
  { value: "An Giang", label: "gồm Kiên Giang cũ" },
];
