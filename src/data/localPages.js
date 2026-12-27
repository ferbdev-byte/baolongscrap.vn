/**
 * Local service pages (one per real service and area, not one clone per town).
 * Every fact here comes from this site's own pages: the address, hotline, services, "thu gom tận nơi miễn phí",
 * "thanh toán nhanh", "tiêu hủy có biên bản" and the process in the blog. Hours follow the footer shown on every page.
 * No prices or client names: the site does not state them, so they stay out until the owner confirms them.
 * Certificates and the licence come only from credentials.js (the owner's papers).
 */
import { ISO_14001, ISO_27001, PERMIT } from './credentials';

export const COMPANY = {
  name: 'Bảo Long Scrap',
  legalName: 'Công ty TNHH Bảo Long Scrap',
  taxId: '1702260628',
  foundingYear: '2022',
  phoneDisplay: '087.678.9252',
  phoneTel: '0876789252',
  phoneIntl: '+84876789252',
  zalo: 'https://zalo.me/0876789252',
  email: 'info@baolongscrap.vn',
  streetAddress: 'A17-36A Khu Nam An Hòa, phường Rạch Giá, tỉnh An Giang',
  lat: 9.9787181,
  lng: 105.1032723,
  siteUrl: 'https://baolongscrap.vn',
  // One id for the company in every JSON-LD block, so Google reads one entity, not three
  orgId: 'https://baolongscrap.vn/#organization',
  // Opening hours as the footer shows them on every page
  hours: {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    opens: '08:00',
    closes: '17:00',
  },
  sameAs: [
    'https://www.facebook.com/106204665577354',
    'https://www.tiktok.com/@baolongscrap.vn',
    'https://www.pinterest.com/baolongscrapvn',
    'https://www.threads.net/@_baolongscrap_',
    'https://x.com/BaoLongScrap',
    'https://baolongscrap.blogspot.com/',
    'https://www.plurk.com/BaoLongScrap',
    'https://www.tumblr.com/baolongscrap/',
  ],
};

export const AREAS_NOTE =
  'Chúng tôi phục vụ các địa phương thuộc tỉnh An Giang, kể cả khu vực Kiên Giang cũ (Kiên Giang đã hợp nhất vào tỉnh An Giang). Với địa điểm xa trung tâm, hãy gọi để hẹn lịch thu gom phù hợp.';

export const LOCAL_PAGES = [
  {
    slug: 'tieu-huy-tai-lieu-an-giang',
    footerLabel: 'Tiêu hủy tài liệu An Giang',
    title: 'Tiêu hủy tài liệu, hồ sơ An Giang, Rạch Giá',
    description:
      'Tiêu hủy tài liệu bảo mật tại An Giang (Kiên Giang cũ): máy hủy giấy công nghiệp, TCVN ISO 14001:2015, thu gom tận nơi, có biên bản. Gọi 087.678.9252.',
    eyebrow: 'Tiêu hủy tài liệu',
    h1: 'Tiêu hủy tài liệu, hồ sơ bảo mật tại An Giang (Kiên Giang cũ)',
    lead: `Hồ sơ hết hạn lưu trữ, chứng từ cũ hay tài liệu mật nếu bỏ đi không đúng cách có thể làm lộ thông tin. Bảo Long Scrap thu gom tận nơi, niêm phong, tiêu hủy bằng máy hủy giấy công nghiệp dưới giám sát camera và lập biên bản tiêu hủy cho cơ quan, bệnh viện, trường học và doanh nghiệp tại An Giang, kể cả Kiên Giang cũ. Công ty có chứng chỉ ${ISO_14001.name} và ${ISO_27001.name}.`,
    credentials: true,
    serviceName: 'Tiêu hủy tài liệu bảo mật',
    areaServed: ['An Giang', 'Kiên Giang'],
    highlights: [
      {
        title: 'Có biên bản tiêu hủy',
        text: 'Mỗi lần tiêu hủy đều có biên bản để đơn vị lưu hồ sơ.',
      },
      {
        title: 'Niêm phong và giám sát',
        text: 'Tài liệu được niêm phong, tiêu hủy bằng máy hủy giấy công nghiệp dưới giám sát camera.',
      },
      {
        title: 'Thu gom tận nơi',
        text: 'Chúng tôi đến tận cơ quan hoặc kho của bạn, không thu phí thu gom.',
      },
      {
        title: 'Bảo mật thông tin',
        text: 'Cam kết bảo mật thông tin khách hàng trong suốt quá trình xử lý.',
      },
    ],
    listTitle: 'Ai thường cần tiêu hủy tài liệu?',
    list: [
      'Cơ quan, đơn vị nhà nước: hồ sơ hết thời hạn lưu trữ',
      'Bệnh viện, cơ sở y tế: hồ sơ bệnh án hết giá trị',
      'Trường học: hồ sơ thi cử, sổ sách cũ',
      'Doanh nghiệp, ngân hàng: chứng từ kế toán và hồ sơ tài chính hết hạn',
      'Phòng nhân sự: hồ sơ nhân viên, hợp đồng lao động cũ',
      'Văn phòng: giấy tờ in hỏng, bản nháp có thông tin khách hàng',
    ],
    listNote:
      'Nếu bạn chưa chắc tài liệu nào được phép tiêu hủy, hãy xem phần lưu ý bên dưới hoặc gọi để chúng tôi tư vấn.',
    stepsTitle: 'Quy trình tiêu hủy tài liệu',
    steps: [
      {
        title: 'Liên hệ',
        text: 'Gọi 087.678.9252 hoặc nhắn Zalo, cho biết loại tài liệu, khối lượng ước tính và địa điểm.',
      },
      { title: 'Thu gom tận nơi', text: 'Hẹn lịch và đến nhận tài liệu tại đơn vị của bạn.' },
      {
        title: 'Niêm phong',
        text: 'Tài liệu được niêm phong trước khi đưa vào máy hủy giấy công nghiệp.',
      },
      {
        title: 'Tiêu hủy',
        text: 'Máy cắt tài liệu thành sợi, bề mặt dưới 2 cm, dưới giám sát camera.',
      },
      { title: 'Lập biên bản', text: 'Chúng tôi lập biên bản tiêu hủy để bạn lưu hồ sơ.' },
    ],
    noteTitle: 'Lưu ý trước khi tiêu hủy',
    note: 'Tài liệu còn thời hạn lưu trữ không nên tiêu hủy. Cơ quan, tổ chức cần hoàn tất thủ tục xác định giá trị tài liệu và có quyết định tiêu hủy của người có thẩm quyền theo quy định pháp luật về lưu trữ trước khi giao cho đơn vị tiêu hủy.',
    faq: [
      {
        q: 'Tiêu hủy tài liệu có biên bản không?',
        a: 'Có. Chúng tôi lập biên bản tiêu hủy cho mỗi lần thực hiện để đơn vị bạn lưu hồ sơ. Xem thêm bài hướng dẫn về mẫu biên bản bên dưới.',
      },
      {
        q: 'Thông tin trong tài liệu có bị lộ không?',
        a: 'Tài liệu được niêm phong, rồi băm nhỏ dưới giám sát camera. Chúng tôi cam kết bảo mật thông tin khách hàng.',
      },
      {
        q: 'Bảo Long Scrap có đến tận cơ quan nhận tài liệu không?',
        a: 'Có. Chúng tôi hẹn lịch và đến nhận tài liệu tại cơ quan hoặc kho của bạn ở An Giang và Kiên Giang cũ, không thu phí thu gom.',
      },
      {
        q: 'Tài liệu được tiêu hủy bằng cách nào?',
        a: 'Tài liệu được niêm phong trước khi đưa vào máy hủy giấy công nghiệp, cắt thành sợi dưới 2 cm dưới giám sát camera. Giấy sau tiêu hủy được chở về công ty xử lý tiếp. Xong việc, chúng tôi lập biên bản tiêu hủy để đơn vị bạn lưu hồ sơ.',
      },
      {
        q: 'Bảo Long Scrap có chứng chỉ và giấy phép gì?',
        a: `Giấy phép môi trường số ${PERMIT.number} ký ngày ${PERMIT.date}; chứng chỉ ${ISO_14001.name} số ${ISO_14001.number}, hiệu lực từ ${ISO_14001.from} đến ${ISO_14001.to}; và ${ISO_27001.name}.`,
      },
      {
        q: 'Chi phí tiêu hủy tài liệu là bao nhiêu?',
        a: 'Chi phí phụ thuộc loại tài liệu, khối lượng và địa điểm thu gom nên chúng tôi báo giá trực tiếp, miễn phí. Gọi hoặc nhắn Zalo 087.678.9252.',
      },
      {
        q: 'Tài liệu nào được phép tiêu hủy?',
        a: 'Chỉ tài liệu đã hết giá trị và đã qua thủ tục xác định giá trị theo quy định. Xem bài về quy định tiêu hủy hồ sơ bên dưới hoặc gọi để được tư vấn.',
      },
      {
        q: 'Cần chuẩn bị gì trước khi giao tài liệu đi tiêu hủy?',
        a: 'Đơn vị cần có quyết định tiêu hủy của người có thẩm quyền và danh sách tài liệu sẽ hủy. Khi gọi 087.678.9252, bạn cho biết loại tài liệu, khối lượng ước tính và địa điểm. Chúng tôi khảo sát và có thể bố trí máy, nhân công, phương tiện vận chuyển tại địa điểm của bạn.',
      },
      {
        q: 'Chứng từ kế toán lưu bao lâu thì được tiêu hủy?',
        a: 'Theo Nghị định 174/2016/NĐ-CP, chứng từ dùng trực tiếp để ghi sổ, sổ kế toán và báo cáo tài chính năm lưu ít nhất 10 năm; tài liệu chỉ dùng cho quản lý, điều hành lưu ít nhất 5 năm. Một số tài liệu phải lưu vĩnh viễn. Hết hạn và có quyết định tiêu hủy thì mới giao tiêu hủy.',
      },
      {
        q: 'Bệnh viện giao hồ sơ bệnh án hết hạn lưu trữ để tiêu hủy được không?',
        a: `Được. Tiêu hủy hồ sơ bệnh án hết thời gian lưu trữ nằm trong lĩnh vực chứng chỉ ${ISO_14001.name} của công ty. Bệnh viện cần có quyết định tiêu hủy trước khi giao. Chúng tôi niêm phong, hủy bằng máy hủy giấy công nghiệp và lập biên bản. Xem bài về quy trình tiêu hủy hồ sơ bệnh án bên dưới.`,
      },
      {
        q: 'Biên bản tiêu hủy tài liệu ghi những gì?',
        a: 'Biên bản tiêu hủy thường ghi bên giao, bên nhận, loại và khối lượng tài liệu, thời gian, cách tiêu hủy và chữ ký hai bên. Đơn vị bạn giữ biên bản cùng hồ sơ tiêu hủy. Xem mẫu biên bản trong bài viết bên dưới.',
      },
      {
        q: 'Tự đốt hoặc bán giấy vụn thay cho tiêu hủy có được không?',
        a: 'Bán giấy vụn thì tài liệu còn nguyên chữ, thông tin dễ lộ ra ngoài. Tự đốt gây khói bụi và không có biên bản để chứng minh tài liệu đã bị tiêu hủy. Giao cho bên tiêu hủy có lập biên bản thì đơn vị bạn có giấy tờ lưu lại.',
      },
      {
        q: 'Nên thuê đơn vị tiêu hủy hay tự mua máy hủy giấy?',
        a: 'Máy hủy giấy văn phòng hợp với lượng giấy nhỏ hằng ngày. Khi cần hủy cả kho hồ sơ một lần, thuê đơn vị có máy hủy giấy công nghiệp sẽ đỡ công hơn và có biên bản tiêu hủy để lưu.',
      },
    ],
    relatedPosts: [
      'mau-bien-ban-tieu-huy-tai-lieu-het-gia-tri-moi-nhat-2025',
      'quy-dinh-ve-tieu-huy-ho-so-cap-nhat-moi-nhat-huong-dan-thuc-hien',
      'chung-tu-ke-toan-luu-tru-bao-lau-thi-duoc-huy',
      'tieu-huy-hoa-don-giay-ho-so-va-thoi-han',
      'danh-muc-tai-lieu-ke-toan-tieu-huy-theo-quy-dinh-2025',
      'quy-trinh-tieu-huy-ho-so-benh-an-het-gia-tri-theo-quy-dinh-bo-y-te',
      'tieu-huy-ho-so-het-han-truong-hoc-benh-vien-an-giang',
      'hau-truong-tieu-huy-tai-lieu-mat-bao-ve-du-lieu-toi-uu',
    ],
    relatedPages: ['thu-gom-chat-thai-y-te-an-giang', 'thu-mua-pha-do-thanh-ly-an-giang'],
  },
  {
    slug: 'thu-gom-chat-thai-y-te-an-giang',
    footerLabel: 'Thu gom chất thải y tế',
    title: 'Xử lý chất thải y tế nguy hại An Giang',
    description:
      'Thu gom, vận chuyển, xử lý chất thải y tế nguy hại cho bệnh viện, phòng khám, nha khoa tại An Giang, Kiên Giang cũ. Có biên bản bàn giao. Gọi 087.678.9252.',
    eyebrow: 'Chất thải y tế',
    h1: 'Thu gom, xử lý chất thải y tế nguy hại cho bệnh viện, phòng khám tại An Giang (Kiên Giang cũ)',
    lead: 'Kim tiêm và vật sắc nhọn đã dùng là chất thải y tế nguy hại, phải thu gom riêng. Bảo Long Scrap thu gom, vận chuyển và xử lý chất thải y tế nguy hại theo hợp đồng cho bệnh viện, phòng khám, nha khoa, nhà thuốc có tiêm chích và spa thẩm mỹ tại An Giang, kể cả Kiên Giang cũ. Lịch định kỳ, có biên bản bàn giao mỗi lần.',
    credentials: true,
    serviceName: 'Thu gom, xử lý chất thải y tế nguy hại',
    areaServed: ['An Giang', 'Kiên Giang', 'Rạch Giá'],
    formTypes: [
      'Phòng khám',
      'Nha khoa',
      'Bệnh viện, trạm y tế',
      'Nhà thuốc có tiêm chích',
      'Spa, thẩm mỹ viện',
      'Khác',
    ],
    highlights: [
      {
        title: 'Hợp đồng rõ ràng',
        text: 'Hai bên ký hợp đồng thu gom, ghi rõ loại chất thải, lịch thu gom và cách bàn giao.',
      },
      {
        title: 'Lịch định kỳ',
        text: 'Thu gom theo lịch đã thống nhất. Cần thu thêm thì gọi để hẹn.',
      },
      {
        title: 'Biên bản mỗi lần',
        text: 'Mỗi lần thu gom có biên bản bàn giao ghi loại và khối lượng chất thải.',
      },
      {
        title: 'Báo giá theo khối lượng',
        text: 'Không áp một mức chung: báo giá theo khối lượng ước tính và lịch thu gom của cơ sở.',
      },
    ],
    listTitle: 'Cơ sở nào cần hợp đồng thu gom chất thải y tế?',
    list: [
      'Phòng khám đa khoa, phòng khám chuyên khoa',
      'Nha khoa',
      'Bệnh viện, trạm y tế, phòng xét nghiệm',
      'Nhà thuốc có tiêm chích',
      'Spa, thẩm mỹ viện có dùng kim tiêm, chai lọ thuốc',
    ],
    listNote:
      'Kim tiêm, vật sắc nhọn, chai lọ thuốc và chai lọ dịch truyền phải để riêng, không bỏ chung với rác sinh hoạt. Cơ sở phát sinh loại chất thải này nên có đơn vị thu gom theo hợp đồng.',
    stepsTitle: 'Quy trình thu gom chất thải y tế',
    steps: [
      {
        title: 'Liên hệ',
        text: 'Gọi 087.678.9252, nhắn Zalo hoặc gửi biểu mẫu “Nhận báo giá”, cho biết loại hình cơ sở, địa chỉ, khối lượng ước tính.',
      },
      {
        title: 'Báo giá',
        text: 'Chúng tôi báo giá theo khối lượng và lịch thu gom phù hợp với cơ sở.',
      },
      { title: 'Ký hợp đồng', text: 'Hai bên ký hợp đồng thu gom và thống nhất lịch định kỳ.' },
      {
        title: 'Thu gom và bàn giao',
        text: 'Đến thu gom theo lịch, mỗi lần có biên bản bàn giao ghi loại và khối lượng chất thải.',
      },
    ],
    // SEO 28/12 (brief in the weekly audit): what a quote depends on, for "giá thu gom rác thải y tế" and
    // "hợp đồng thu gom rác thải y tế"; every point is already on this page (steps, highlights, quote form)
    noteTitle: 'Báo giá thu gom chất thải y tế dựa vào gì?',
    note: 'Chúng tôi không áp một mức giá chung cho mọi cơ sở. Báo giá dựa vào loại hình cơ sở (phòng khám, nha khoa, bệnh viện, nhà thuốc có tiêm chích, spa), địa chỉ, khối lượng chất thải ước tính và lịch thu gom định kỳ hai bên thống nhất trong hợp đồng. Gọi 087.678.9252, nhắn Zalo hoặc gửi biểu mẫu “Nhận báo giá” kèm các thông tin này. Cơ sở cần hồ sơ năng lực để làm hợp đồng có thể xem ở cuối trang.',
    faq: [
      {
        q: 'Phòng khám nhỏ, nha khoa một ghế có cần hợp đồng thu gom không?',
        a: 'Có. Cơ sở nào phát sinh chất thải y tế như kim tiêm, vật sắc nhọn, chai lọ thuốc cũng nên thu gom riêng qua đơn vị có hợp đồng, dù khối lượng ít. Gọi hoặc nhắn Zalo 087.678.9252 để được tư vấn.',
      },
      {
        q: 'Giá thu gom rác thải y tế là bao nhiêu?',
        a: 'Chúng tôi báo giá theo khối lượng ước tính và lịch thu gom của từng cơ sở, không áp một mức chung. Gửi biểu mẫu “Nhận báo giá” hoặc gọi để được báo giá.',
      },
      {
        q: 'Sau mỗi lần thu gom, cơ sở nhận được giấy tờ gì?',
        a: 'Mỗi lần thu gom có biên bản bàn giao ghi loại và khối lượng chất thải. Hợp đồng và các chứng từ khác được trao đổi cụ thể khi ký.',
      },
      {
        q: 'Hợp đồng thu gom chất thải y tế gồm những nội dung gì?',
        a: 'Hợp đồng ghi rõ loại chất thải, lịch thu gom định kỳ và cách bàn giao giữa hai bên. Các điều khoản khác được thống nhất khi ký.',
      },
      {
        q: 'Bảo Long Scrap có giấy phép môi trường không?',
        a: `Có. Công ty có giấy phép môi trường số ${PERMIT.number} ký ngày ${PERMIT.date} và chứng chỉ ${ISO_14001.name} số ${ISO_14001.number}, hiệu lực đến ${ISO_14001.to}. Các giấy tờ này có trong hồ sơ năng lực của công ty.`,
      },
      {
        q: 'Bao lâu thu gom một lần?',
        a: 'Tùy khối lượng phát sinh của cơ sở. Hai bên thống nhất lịch định kỳ trong hợp đồng; khi cần thu gom thêm, cơ sở gọi để hẹn.',
      },
      {
        q: 'Spa, thẩm mỹ viện có cần thu gom chất thải y tế không?',
        a: 'Có, nếu cơ sở dùng kim tiêm, vật sắc nhọn, chai lọ thuốc hay chai lọ dịch truyền. Những thứ này cần thu gom riêng như ở phòng khám.',
      },
      {
        q: 'Công ty thu gom ở những khu vực nào?',
        a: 'Các địa phương thuộc tỉnh An Giang, kể cả Kiên Giang cũ. Nơi xa trung tâm thì gọi trước để hẹn lịch phù hợp.',
      },
      {
        q: 'Chất thải y tế nguy hại gồm những gì?',
        a: 'Theo Điều 4 Thông tư 20/2021/TT-BYT, có hai nhóm: chất thải lây nhiễm và chất thải nguy hại không lây nhiễm. Kim tiêm, vật sắc nhọn đã dùng thuộc nhóm lây nhiễm sắc nhọn. Vỏ chai, lọ đựng thuốc gây độc tế bào hoặc có cảnh báo nguy hại thuộc nhóm không lây nhiễm.',
      },
      {
        q: 'Cơ sở cần phân loại chất thải y tế thế nào trước khi bàn giao?',
        a: 'Điều 6 Thông tư 20/2021/TT-BYT quy định túi, thùng theo màu: màu vàng đựng chất thải lây nhiễm, màu đen đựng chất thải nguy hại không lây nhiễm, màu xanh đựng rác thông thường, màu trắng đựng chất thải tái chế. Kim tiêm, vật sắc nhọn bỏ vào hộp kháng thủng màu vàng.',
      },
      {
        q: 'Phòng khám có hồ sơ bệnh án cũ cần hủy thì liên hệ ở đâu?',
        a: 'Bảo Long Scrap tiêu hủy hồ sơ bệnh án, chứng từ hết hạn và lập biên bản tiêu hủy. Xem trang tiêu hủy tài liệu hoặc gọi 087.678.9252 để hẹn lịch.',
      },
    ],
    relatedPosts: [
      'quy-trinh-tieu-huy-ho-so-benh-an-het-gia-tri-theo-quy-dinh-bo-y-te',
      'tieu-huy-ho-so-het-han-truong-hoc-benh-vien-an-giang',
    ],
    relatedPages: ['tieu-huy-tai-lieu-an-giang', 'thu-mua-pha-do-thanh-ly-an-giang'],
  },
  {
    slug: 'thu-mua-pha-do-thanh-ly-an-giang',
    footerLabel: 'Thu mua phá dỡ, thanh lý',
    title: 'Thu mua phá dỡ An Giang (Kiên Giang cũ)',
    description:
      'Thu mua phá dỡ nhà cũ, công trình xây dựng và hàng thanh lý của doanh nghiệp tại An Giang, Kiên Giang. Gọi Bảo Long Scrap 087.678.9252.',
    eyebrow: 'Phá dỡ và thanh lý',
    h1: 'Thu mua phá dỡ và hàng thanh lý tại An Giang',
    lead: 'Công trình cũ xuống cấp, nhà cần giải phóng mặt bằng hay lô hàng thanh lý cần xử lý nhanh? Bảo Long Scrap nhận phá dỡ, thu mua xác nhà, công trình xây dựng và hàng thanh lý cho cá nhân và doanh nghiệp tại An Giang và Kiên Giang.',
    serviceName: 'Thu mua phá dỡ và hàng thanh lý',
    areaServed: ['An Giang', 'Kiên Giang'],
    highlights: [
      {
        title: 'Phá dỡ trọn gói',
        text: 'Giải pháp phá dỡ toàn diện cho công trình cần giải phóng mặt bằng.',
      },
      {
        title: 'Thu mua xác nhà',
        text: 'Thu mua vật liệu từ nhà và công trình cũ sau khi phá dỡ.',
      },
      { title: 'Hàng thanh lý', text: 'Thu mua hàng thanh lý của doanh nghiệp.' },
      {
        title: 'Báo giá miễn phí',
        text: 'Trao đổi và báo giá trực tiếp theo hiện trạng công trình hoặc lô hàng.',
      },
    ],
    listTitle: 'Chúng tôi nhận những việc nào?',
    list: [
      'Phá dỡ toàn bộ hoặc một phần công trình cũ, xuống cấp, mất an toàn hoặc không còn phù hợp mục đích sử dụng',
      'Phá dỡ nhà ở: nhà mặt phố, nhà liền kề, nhà trong hẻm nhỏ',
      'Phá dỡ nhà kho, nhà xưởng, trường học và bệnh viện cũ',
      'Phá dỡ đường bê tông, khoan cắt bê tông, đập đầu cọc',
      'Giải phóng mặt bằng cho dự án xây dựng',
      'Thu mua xác nhà và vật liệu từ công trình phá dỡ',
      'Thu mua hàng thanh lý của doanh nghiệp',
    ],
    listNote:
      'Mô tả ngắn công trình hoặc lô hàng của bạn qua Zalo, chúng tôi phản hồi hướng xử lý và báo giá.',
    stepsTitle: 'Cách làm việc',
    steps: [
      {
        title: 'Liên hệ',
        text: 'Gọi 087.678.9252 hoặc nhắn Zalo, cho biết vị trí, quy mô và hiện trạng công trình hoặc hàng thanh lý.',
      },
      {
        title: 'Tư vấn và báo giá',
        text: 'Chúng tôi trao đổi phương án xử lý và báo giá miễn phí.',
      },
      {
        title: 'Thực hiện',
        text: 'Phá dỡ hoặc thu gom theo phương án đã thống nhất, chú ý an toàn và môi trường xung quanh.',
      },
      { title: 'Bàn giao', text: 'Hoàn tất, thanh toán và bàn giao mặt bằng hoặc kho hàng.' },
    ],
    faq: [
      {
        q: 'Bảo Long Scrap có nhận phá dỡ trọn gói không?',
        a: 'Có. Chúng tôi cung cấp giải pháp phá dỡ toàn diện cho công trình xây dựng cũ. Liên hệ để được tư vấn phương án phù hợp với công trình của bạn.',
      },
      {
        q: 'Báo giá phá dỡ và thu mua thanh lý như thế nào?',
        a: 'Mỗi công trình và lô hàng có hiện trạng khác nhau nên chúng tôi trao đổi trực tiếp rồi báo giá, miễn phí.',
      },
      {
        q: 'Cần cung cấp thông tin gì để được báo giá phá dỡ hoặc thanh lý?',
        a: 'Vị trí, quy mô và hiện trạng công trình hoặc lô hàng thanh lý. Bạn có thể mô tả ngắn qua Zalo 087.678.9252, chúng tôi phản hồi hướng xử lý và báo giá miễn phí.',
      },
      {
        q: 'Sau khi phá dỡ, xác nhà và vật liệu được xử lý thế nào?',
        a: 'Chúng tôi thu mua xác nhà và vật liệu từ công trình sau khi phá dỡ, rồi bàn giao mặt bằng cho bạn theo phương án đã thống nhất.',
      },
      {
        q: 'Nhà trong hẻm nhỏ, xe cơ giới không vào được thì có phá dỡ được không?',
        a: 'Được. Với công trình nằm sâu trong hẻm mà xe cơ giới không vào được, chúng tôi phá dỡ thủ công. Công trình ngoài mặt đường thì dùng máy móc, thiết bị chuyên dụng.',
      },
      {
        q: 'Phá dỡ có ảnh hưởng đến nhà bên cạnh không?',
        a: 'Chúng tôi đặt an toàn lên hàng đầu: công trình được che chắn bằng bạt và lưới để vật liệu không văng sang nhà xung quanh, đồng thời hạn chế tiếng ồn và bụi trong lúc thi công.',
      },
      {
        q: 'Công ty phục vụ những khu vực nào?',
        a: 'Các địa phương thuộc tỉnh An Giang, kể cả Kiên Giang cũ. Với địa điểm xa trung tâm, gọi để hẹn lịch phù hợp.',
      },
    ],
    relatedPosts: ['pha-do-cong-trinh', 'hotel-anhdao'],
    relatedPages: ['thu-mua-phe-lieu-rach-gia', 'tieu-huy-tai-lieu-an-giang'],
  },
  {
    slug: 'thu-mua-phe-lieu-rach-gia',
    footerLabel: 'Thu mua phế liệu Rạch Giá',
    // Rạch Giá is in An Giang since the 2025 merger (the H1 says so); the old name stays: people still search "Kiên Giang"
    title: 'Thu mua phế liệu Rạch Giá (Kiên Giang cũ)',
    description:
      'Thu mua phế liệu tại Rạch Giá, Kiên Giang (nay thuộc An Giang): sắt, thép, đồng, nhôm, inox. Thu gom tận nơi miễn phí, thanh toán nhanh. Gọi 087.678.9252.',
    eyebrow: 'Thu mua phế liệu',
    h1: 'Thu mua phế liệu tại Rạch Giá, An Giang (Kiên Giang cũ)',
    lead: 'Bảo Long Scrap có văn phòng tại Khu Nam An Hòa, phường Rạch Giá. Chúng tôi thu mua phế liệu của hộ kinh doanh, xưởng, công trình và doanh nghiệp tại Rạch Giá và khu vực Kiên Giang cũ (nay thuộc tỉnh An Giang), thu gom tận nơi miễn phí và thanh toán nhanh, minh bạch.',
    serviceName: 'Thu mua phế liệu',
    areaServed: ['Rạch Giá', 'An Giang', 'Kiên Giang'],
    highlights: [
      {
        title: 'Thu gom tận nơi',
        text: 'Không thu phí vận chuyển khi chúng tôi đến thu gom tại Rạch Giá và các khu vực phục vụ.',
      },
      {
        title: 'Thanh toán nhanh',
        text: 'Chốt khối lượng và giá rõ ràng, thanh toán nhanh chóng và minh bạch.',
      },
      {
        title: 'Báo giá miễn phí',
        text: 'Giá phế liệu thay đổi theo thị trường nên chúng tôi báo giá trực tiếp theo loại và khối lượng.',
      },
      {
        title: 'Văn phòng tại Rạch Giá',
        text: 'Địa chỉ cố định tại Khu Nam An Hòa. Gọi trước để hẹn lịch làm việc hoặc thu gom.',
      },
    ],
    listTitle: 'Chúng tôi thu mua những loại phế liệu nào?',
    list: [
      'Sắt, thép phế liệu',
      'Đồng, nhôm',
      'Inox',
      'Hàng thanh lý của doanh nghiệp và xưởng sản xuất',
    ],
    listNote:
      'Không thấy loại bạn muốn bán trong danh sách? Gọi hoặc nhắn Zalo, chúng tôi cho biết ngay có nhận hay không.',
    stepsTitle: 'Quy trình thu mua',
    steps: [
      {
        title: 'Liên hệ',
        text: 'Gọi 087.678.9252 hoặc nhắn Zalo, cho biết loại phế liệu, khối lượng ước tính và địa điểm.',
      },
      { title: 'Báo giá', text: 'Chúng tôi báo giá miễn phí theo loại và khối lượng.' },
      { title: 'Thu gom', text: 'Hẹn lịch và đến thu gom tận nơi, không thu phí vận chuyển.' },
      { title: 'Thanh toán', text: 'Chốt khối lượng và thanh toán nhanh, minh bạch.' },
    ],
    faq: [
      {
        q: 'Bảo Long Scrap có đến tận nơi thu mua phế liệu không?',
        a: 'Có. Chúng tôi thu gom tận nơi miễn phí tại Rạch Giá và các địa phương thuộc An Giang, kể cả Kiên Giang cũ. Gọi hoặc nhắn Zalo 087.678.9252 để hẹn lịch.',
      },
      {
        q: 'Giá thu mua phế liệu hôm nay là bao nhiêu?',
        a: 'Giá thay đổi theo thị trường, loại phế liệu và khối lượng nên chúng tôi không niêm yết một mức cố định. Bạn gọi hoặc nhắn Zalo, chúng tôi báo giá miễn phí ngay.',
      },
      {
        q: 'Thanh toán như thế nào?',
        a: 'Sau khi hai bên thống nhất khối lượng và giá, chúng tôi thanh toán nhanh và minh bạch. Hình thức thanh toán được trao đổi khi báo giá.',
      },
      {
        q: 'Tôi ở Kiên Giang cũ thì Bảo Long Scrap có thu mua không?',
        a: 'Có. Tỉnh Kiên Giang đã hợp nhất vào tỉnh An Giang và văn phòng của chúng tôi nằm tại phường Rạch Giá. Chúng tôi thu gom tại các địa phương thuộc Kiên Giang cũ; nơi xa trung tâm thì gọi trước để hẹn lịch.',
      },
      {
        q: 'Cần chuẩn bị thông tin gì để được báo giá phế liệu?',
        a: 'Bạn cho biết loại phế liệu, khối lượng ước tính và địa điểm. Có thể gọi hoặc mô tả qua Zalo 087.678.9252, chúng tôi báo giá miễn phí.',
      },
      {
        q: 'Ngoài phế liệu, công ty còn làm dịch vụ nào?',
        a: 'Chúng tôi còn tiêu hủy tài liệu bảo mật có biên bản, thu mua phá dỡ công trình và hàng thanh lý. Xem các trang dịch vụ liên quan bên dưới.',
      },
    ],
    relatedPosts: [
      'toi-uu-chi-phi-van-hanh-xanh-bien-phe-lieu-thanh-loi-nhuan',
      'toi-uu-chi-phi-van-hanh-xanh-giai-phap-tu-bao-long-scrap',
      'chuyen-ly-ky-vat-pham-gia-tri-thoat-khoi-bai-phe-lieu-tai-viet-nam',
    ],
    relatedPages: ['tieu-huy-tai-lieu-an-giang', 'thu-mua-pha-do-thanh-ly-an-giang'],
  },
];

export function getLocalPage(slug) {
  return LOCAL_PAGES.find(page => page.slug === slug) || null;
}
