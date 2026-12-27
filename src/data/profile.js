import { COMPANY, LOCAL_PAGES } from './localPages';
import { ISO_14001, ISO_27001, PERMIT } from './credentials';
import { PARTNERS } from './partners';
import { PHOTOS } from './photos';

/**
 * Content of the capability profile page (/ho-so-nang-luc). Company facts and counts come from COMPANY and the
 * lists (services, partners), so the page cannot drift from the rest of the site. Not shown until the owner confirms
 * them: who signs, vision and mission, a medical-waste licence number (the certificates and environmental permit
 * on the page come from credentials.js), staff or vehicle numbers, tonnage, business
 * registration details and capital, awards, the PDF copy (its button is in the page, behind PDF_READY).
 */

const WORDS = ['không', 'một', 'hai', 'ba', 'bốn', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười'];
/** A small count as a word, the way the headings say it ("bốn dịch vụ"); larger numbers stay digits. */
export const word = n => WORDS[n] ?? String(n);
export const upper = text => text[0].toLocaleUpperCase('vi') + text.slice(1);

// Degrees, minutes, seconds of the office, for the corner of the 3D stage
const dms = deg => {
  const t = Math.round(Math.abs(deg) * 3600);
  return `${Math.floor(t / 3600)}°${String(Math.floor(t / 60) % 60).padStart(2, '0')}′${String(t % 60).padStart(2, '0')}″`;
};
export const COORDINATES = `${dms(COMPANY.lat)}B · ${dms(COMPANY.lng)}Đ`;

export const META = {
  // short enough to show whole in search results; it already names the company, so the site template is skipped.
  // Kiên Giang stays in the description because people still search by it.
  title: `Hồ sơ năng lực ${COMPANY.name}, tiêu hủy tài liệu An Giang`,
  shareTitle: `Hồ sơ năng lực ${COMPANY.name}`,
  description: `${COMPANY.name} tiêu hủy tài liệu bảo mật, xử lý chất thải y tế nguy hại, phá dỡ, thu mua phế liệu tại Rạch Giá, An Giang (Kiên Giang cũ). Gọi ${COMPANY.phoneDisplay}.`,
  shareDescription: `Tiêu hủy tài liệu, xử lý chất thải y tế nguy hại tại Rạch Giá, An Giang (Kiên Giang cũ). ${upper(word(LOCAL_PAGES.length))} nhóm dịch vụ, thu gom tận nơi, có biên bản.`,
  h1: `Hồ sơ năng lực ${COMPANY.name}, đơn vị tiêu hủy tài liệu, thu gom và xử lý chất thải y tế nguy hại tại Rạch Giá, An Giang (Kiên Giang cũ)`,
};

// Photos the site did not have yet (public/ho-so), same shape as PHOTOS
export const OWN_PHOTOS = {
  'kien-giay': { src: '/ho-so/kien-giay.webp', w: 1200, h: 827, alt: 'Giấy đã băm, ép thành kiện' },
  'thung-y-te': {
    src: '/ho-so/thung-y-te.webp',
    w: 435,
    h: 255,
    alt: 'Thùng chất thải y tế chờ lên xe',
  },
  'co-so': { src: '/ho-so/co-so.webp', w: 900, h: 1200, alt: `Cơ sở tiêu hủy của ${COMPANY.name}` },
  'xe-thung': {
    src: '/ho-so/xe-thung.webp',
    w: 1200,
    h: 920,
    alt: 'Xếp kiện phế liệu đã ép lên xe tại kho',
  },
  'doi-ngu-2': {
    src: '/ho-so/doi-ngu-2.webp',
    w: 1200,
    h: 754,
    alt: `Đội ngũ nhân viên ${COMPANY.name}`,
  },
};
export const photo = key => PHOTOS[key] ?? OWN_PHOTOS[key];

const hospitals = PARTNERS.filter(partner => partner.sector === 'Bệnh viện').length;

// The strip under the first screen; `text` marks a word rather than a number (smaller type)
export const STATS = [
  { value: COMPANY.foundingYear, label: 'Năm thành lập', note: `Mã số thuế ${COMPANY.taxId}` },
  {
    value: String(LOCAL_PAGES.length),
    label: 'Nhóm dịch vụ',
    note: 'Tài liệu, chất thải y tế, phá dỡ, phế liệu',
  },
  {
    value: String(PARTNERS.length),
    label: 'Đối tác đang cộng tác',
    note: `${hospitals} bệnh viện và ${PARTNERS.length - hospitals} doanh nghiệp`,
  },
  { value: 'T2–T7', label: 'Giờ làm việc', note: '8:00 đến 17:00', text: true },
  { value: 'An Giang', label: 'Khu vực phục vụ', note: 'Kể cả khu vực Kiên Giang cũ', text: true },
];

export const INTRO = [
  `${COMPANY.legalName} thành lập năm ${COMPANY.foundingYear}, văn phòng đặt tại Rạch Giá. Chúng tôi làm ${word(LOCAL_PAGES.length)} việc: tiêu hủy tài liệu bảo mật, thu gom và xử lý chất thải y tế nguy hại theo hợp đồng, thu mua phá dỡ cùng hàng thanh lý và thu mua phế liệu.`,
  'Ở đâu chúng tôi cũng làm theo một cách: đến tận nơi, báo giá theo loại và khối lượng, chốt số rõ ràng, thanh toán nhanh. Việc nào cần biên bản thì có biên bản.',
];

export const STRENGTHS = [
  {
    title: `Thành lập năm ${COMPANY.foundingYear}`,
    text: `Văn phòng tại Rạch Giá, mã số thuế ${COMPANY.taxId}.`,
  },
  {
    title: `${upper(word(LOCAL_PAGES.length))} dịch vụ`,
    text: 'Tiêu hủy tài liệu bảo mật, thu gom và xử lý chất thải y tế nguy hại theo hợp đồng, phá dỡ và hàng thanh lý, thu mua phế liệu.',
  },
  {
    title: 'Xe cẩu, xe nâng, kho bãi',
    text: 'Xe cẩu bốc hàng nặng, xe nâng xếp dỡ kiện, kho bãi để tập kết và phân loại.',
  },
  {
    title: 'Thu gom tận nơi',
    text: 'Hẹn lịch rồi đến tận nơi thu gom, không thu phí vận chuyển trong khu vực phục vụ.',
  },
  {
    title: 'Biên bản tiêu hủy',
    text: 'Sau mỗi đợt tiêu hủy tài liệu, khách hàng nhận một biên bản tiêu hủy.',
  },
];

// One row per service page (keyed by its slug); `jade` is the medical-waste row
export const SERVICES = {
  'thu-mua-phe-lieu-rach-gia': {
    name: 'Thu mua phế liệu',
    text: 'Chúng tôi thu mua phế liệu của hộ kinh doanh, xưởng, công trình và doanh nghiệp: sắt thép, đồng, nhôm, inox và hàng thanh lý.',
    points: [
      'Thu gom tận nơi, không thu phí vận chuyển',
      'Báo giá miễn phí theo loại và khối lượng',
      'Chốt số rõ ràng, thanh toán nhanh',
    ],
    photo: 'sat-thep',
  },
  'tieu-huy-tai-lieu-an-giang': {
    name: 'Tiêu hủy tài liệu bảo mật',
    text: 'Hồ sơ hết hạn lưu trữ, chứng từ cũ hay tài liệu mật nếu bỏ đi không đúng cách có thể làm lộ thông tin. Chúng tôi thu gom tận nơi, tiêu hủy và lập biên bản tiêu hủy.',
    points: [
      'Tài liệu được niêm phong trước khi đưa vào máy hủy giấy công nghiệp',
      'Cắt thành sợi dưới 2 cm, dưới giám sát camera',
      'Có biên bản tiêu hủy để đơn vị lưu hồ sơ',
    ],
    photo: 'kien-giay',
  },
  'thu-mua-pha-do-thanh-ly-an-giang': {
    name: 'Phá dỡ và hàng thanh lý',
    text: 'Công trình cũ xuống cấp, nhà cần giải phóng mặt bằng hay lô hàng thanh lý cần xử lý nhanh. Chúng tôi nhận phá dỡ, thu mua xác nhà, công trình xây dựng và hàng thanh lý.',
    points: [
      'Phá dỡ trọn gói cho công trình cần giải phóng mặt bằng',
      'Thu mua vật liệu từ nhà và công trình cũ',
      'Báo giá theo hiện trạng công trình hoặc lô hàng',
    ],
    photo: 'pha-do',
  },
  'thu-gom-chat-thai-y-te-an-giang': {
    name: 'Thu gom, xử lý chất thải y tế nguy hại',
    text: 'Chúng tôi thu gom, vận chuyển và xử lý chất thải y tế nguy hại theo hợp đồng cho phòng khám, nha khoa, bệnh viện, nhà thuốc có tiêm chích và spa thẩm mỹ.',
    points: ['Hợp đồng ghi rõ loại chất thải và lịch thu gom', 'Biên bản bàn giao mỗi lần thu gom'],
    photo: 'thung-y-te',
    jade: true,
  },
};

// Photo grid; shape: nl-rong spans two columns, nl-doc two rows
export const FACILITIES = [
  { key: 'xe-cau', caption: 'Xe tải của công ty, cẩu bốc sắt thép tại bãi.', shape: 'nl-rong' },
  { key: 'co-so', caption: `Cơ sở tiêu hủy của ${COMPANY.name}.`, shape: 'nl-doc' },
  { key: 'xe-nang', caption: 'Xe nâng xếp kiện lon đã ép trong kho.' },
  { key: 'may-ep', caption: 'Máy ép kiện.' },
  { key: 'xe-thung', caption: 'Xếp kiện đã ép lên xe tại kho.' },
  { key: 'camera', caption: 'Camera theo dõi buồng băm.' },
];

export const PROMISES = [
  { title: 'Báo giá miễn phí', text: 'Báo giá theo loại và khối lượng, không tính phí.' },
  {
    title: 'Thu gom tận nơi',
    text: 'Không thu phí vận chuyển khi đến thu gom tại Rạch Giá và các khu vực phục vụ.',
  },
  {
    title: 'Chốt số rõ ràng',
    text: 'Chốt khối lượng và giá rõ ràng, thanh toán nhanh và minh bạch.',
  },
  { title: 'Giữ kín thông tin', text: 'Bảo mật thông tin khách hàng trong suốt quá trình xử lý.' },
  {
    title: 'Có biên bản',
    text: 'Biên bản tiêu hủy cho mỗi đợt tiêu hủy tài liệu, biên bản bàn giao cho mỗi lần thu gom chất thải y tế.',
  },
  // the contact form promises the same reply time
  {
    title: 'Phản hồi trong 24 giờ',
    text: `Thư gửi về ${COMPANY.email} được phản hồi trong vòng 24 giờ làm việc.`,
  },
];

// The same values the careers page states
export const TEAM = {
  title: `Người của ${COMPANY.name} trực tiếp đến nơi khách hàng để thu gom, bốc xếp và giao nhận.`,
  values: [
    {
      title: 'Thực tế, kỷ luật, an toàn',
      text: 'Đề cao tính thực tế, kỷ luật, an toàn và cơ hội thăng tiến minh bạch cho mọi nhân sự.',
    },
    {
      title: 'Tôn trọng và cộng tác',
      text: 'Lắng nghe và khuyến khích mỗi người góp ý tưởng để cả đội cùng tiến lên.',
    },
    { title: 'Môi trường xanh', text: 'Hạn chế ô nhiễm, tiết kiệm tài nguyên, bảo vệ môi trường.' },
  ],
};

export const AREA =
  'Các địa phương thuộc tỉnh An Giang, kể cả Kiên Giang cũ. Nơi xa trung tâm thì gọi trước để hẹn lịch.';

// B245: questions a visitor asks about the company itself. Every answer comes from the owner's papers (credentials.js),
// AREA or COMPANY; no prices, no camera, no "nhà máy". Shown on the page and sent as FAQPage JSON-LD.
export const PROFILE_FAQ = [
  {
    q: `${COMPANY.name} có giấy phép và chứng chỉ gì?`,
    a: `Giấy phép môi trường số ${PERMIT.number} ký ngày ${PERMIT.date}; chứng chỉ ${ISO_14001.name} số ${ISO_14001.number} do ${ISO_14001.issuer} cấp, hiệu lực từ ${ISO_14001.from} đến ${ISO_14001.to}; và ${ISO_27001.name}.`,
  },
  {
    q: `Chứng chỉ ${ISO_14001.name} của công ty áp dụng cho những việc nào?`,
    a: `Lĩnh vực ghi trên chứng chỉ: ${ISO_14001.scope}.`,
  },
  // SEO 28/12: owner rule (23/12) is "xử lý" only with "y tế", and nothing written about industrial waste
  {
    q: 'Công ty xử lý chất thải y tế nguy hại cho những cơ sở nào?',
    a: 'Bệnh viện, phòng khám, nha khoa, nhà thuốc có tiêm chích và spa thẩm mỹ: công ty thu gom, vận chuyển và xử lý chất thải y tế nguy hại theo hợp đồng, có biên bản bàn giao mỗi lần.',
  },
  {
    q: 'Tài liệu được tiêu hủy bằng cách nào?',
    a: `Bằng máy hủy giấy công nghiệp, cắt tài liệu thành sợi, bề mặt dưới 2 cm. Công ty có thể bố trí máy, nhân công và phương tiện vận chuyển tại địa điểm của khách hàng. Giấy sau tiêu hủy được chở về công ty và xử lý tiếp theo ${ISO_27001.name} và ${ISO_14001.name}.`,
  },
  {
    q: 'Công ty phục vụ khu vực nào và liên hệ thế nào?',
    a: `${AREA} Văn phòng ở ${COMPANY.streetAddress}. Gọi hoặc nhắn Zalo ${COMPANY.phoneDisplay}, làm việc thứ 2 đến thứ 7, từ 8:00 đến 17:00.`,
  },
];
