import Image from 'next/image';
import Link from 'next/link';
import Hero from '@/src/components/Site/Hero';
import BrandName from '@/src/components/Site/BrandName';
import FactList from '@/src/components/Site/FactList';
import ContactBand from '@/src/components/Site/ContactBand';
import DaiChu from '@/src/components/Site/fx/DaiChu';
import AnhBay from '@/src/components/Site/fx/AnhBay';
import BuocKe from '@/src/components/Site/fx/BuocKe';
import DaiLogo from '@/src/components/Site/fx/DaiLogo';
import BanDo from '@/src/components/Site/fx/BanDo';
import { COMPANY, LOCAL_PAGES } from '@/src/data/localPages';
import { PARTNERS } from '@/src/data/partners';
import { PHOTOS, YARD } from '@/src/data/photos';

// Canonical is set per page: a root-layout canonical would point every route at the home page.
// The title carries both target searches word for word (24/12/2026); shares and RSS keep the branded siteMetadata.title.
export const metadata = {
  title: { absolute: 'Tiêu hủy tài liệu, xử lý chất thải y tế nguy hại An Giang' },
  alternates: { canonical: '/' },
};

// One row per service page: a line of what it covers and a real photo
const ROWS = {
  'thu-mua-phe-lieu-rach-gia': [
    'Sắt, thép, đồng, nhôm, inox của hộ kinh doanh, xưởng, công trình và doanh nghiệp. Thanh toán nhanh, minh bạch.',
    'sat-thep',
  ],
  'tieu-huy-tai-lieu-an-giang': [
    'Hồ sơ hết hạn lưu trữ, chứng từ cũ, tài liệu mật. Thu gom tận nơi, tiêu hủy và lập biên bản tiêu hủy.',
    'may-bam',
  ],
  'thu-mua-pha-do-thanh-ly-an-giang': [
    'Nhận phá dỡ, thu mua xác nhà, công trình xây dựng và hàng thanh lý của cá nhân và doanh nghiệp.',
    'pha-do',
  ],
  'thu-gom-chat-thai-y-te-an-giang': [
    'Thu gom, xử lý chất thải y tế nguy hại theo hợp đồng cho bệnh viện, phòng khám, nha khoa, nhà thuốc. Có biên bản bàn giao mỗi lần.',
    'y-te',
  ],
};

const FACTS = [
  ['Năm thành lập', COMPANY.foundingYear, `${COMPANY.legalName}, mã số thuế ${COMPANY.taxId}.`],
  [
    'Dịch vụ',
    String(LOCAL_PAGES.length),
    'Tiêu hủy tài liệu, thu gom và xử lý chất thải y tế, phá dỡ và thanh lý, thu mua phế liệu.',
  ],
  [
    'Đối tác đang cộng tác',
    String(PARTNERS.length),
    'Bốn bệnh viện và ba doanh nghiệp. Danh sách ở bên dưới.',
  ],
  ['Giờ làm việc', '8:00–17:00', 'Thứ 2 đến thứ 7.'],
  [
    'Khu vực phục vụ',
    'An Giang',
    'Rạch Giá và các địa phương trong tỉnh, kể cả Kiên Giang cũ. Nơi xa trung tâm thì gọi trước để hẹn lịch.',
  ],
];

const STEPS = [
  [
    'Liên hệ',
    `Gọi ${COMPANY.phoneDisplay} hoặc nhắn Zalo, cho biết loại tài liệu hay chất thải, khối lượng ước tính và địa điểm.`,
  ],
  ['Báo giá', 'Chúng tôi báo giá miễn phí theo loại và khối lượng.'],
  [
    'Thu gom',
    'Hẹn lịch và đến tận nơi. Tài liệu được niêm phong, chất thải y tế thu theo lịch định kỳ.',
  ],
  // the step's 3D object is a stack of money (BuocVat), so this step stays "Thanh toán"
  [
    'Thanh toán',
    'Xong việc, bạn nhận biên bản tiêu hủy tài liệu hoặc biên bản bàn giao chất thải, rồi thanh toán theo báo giá.',
  ],
];

export default function Home() {
  return (
    <>
      <Hero
        title="Tiêu hủy tài liệu bảo mật, thu gom và xử lý chất thải y tế nguy hại tại Rạch Giá, An Giang"
        lead="Hồ sơ, chứng từ, tài liệu mật được niêm phong, băm nhỏ dưới camera, có biên bản tiêu hủy. Chất thải y tế nguy hại của bệnh viện, phòng khám được thu gom, xử lý theo hợp đồng, có biên bản bàn giao mỗi lần."
        stamp
        pile
      >
        <BrandName />
        <p className="bai-ghi" data-ran-hop>
          {COMPANY.streetAddress}
        </p>
      </Hero>
      <DaiChu />

      <section className="xanh sau" id="so-lieu">
        <div className="trong">
          <div className="xanh-dau">
            <p className="xanh-cau">
              Bạn gọi, chúng tôi đến tận nơi. Tài liệu có biên bản tiêu hủy, chất thải y tế có biên
              bản bàn giao.
            </p>
            <p>
              {COMPANY.name} có văn phòng tại Khu Nam An Hòa, phường Rạch Giá. Chúng tôi tiêu hủy
              tài liệu cho cơ quan, trường học, bệnh viện và doanh nghiệp. Với bệnh viện, phòng
              khám, nha khoa, chúng tôi thu gom và xử lý chất thải y tế nguy hại theo hợp đồng.
            </p>
          </div>
          <FactList facts={FACTS} />
          <div className="nut-hang xanh-nut">
            <Link className="nut" href="/ho-so-nang-luc">
              Xem hồ sơ năng lực
            </Link>
          </div>
        </div>
      </section>

      <section className="khu sau" id="dich-vu">
        <div className="khu-dau">
          <h2 className="tieu">Bốn dịch vụ tại Rạch Giá, An Giang</h2>
          <p className="tieu-phu">
            Thu gom tận nơi, báo giá miễn phí cho cơ quan, bệnh viện, phòng khám và doanh nghiệp tại
            An Giang, kể cả khu vực Kiên Giang cũ.
          </p>
        </div>
        <ul className="dv-ds">
          {LOCAL_PAGES.map(page => {
            const [text, photoKey] = ROWS[page.slug];
            const photo = PHOTOS[photoKey];
            return (
              <li key={page.slug} className={photoKey === 'y-te' ? 'y-te' : undefined}>
                <Link href={`/${page.slug}`}>
                  <span className="dv-ten">{page.eyebrow}</span>
                  <span className="dv-ta">{text}</span>
                  <Image
                    src={photo.src}
                    width={photo.w}
                    height={photo.h}
                    alt={photo.alt}
                    sizes="(max-width: 860px) 96px, 260px"
                  />
                </Link>
              </li>
            );
          })}
        </ul>
        <AnhBay />
      </section>

      <section className="khu sau" id="quy-trinh">
        <div className="khu-dau">
          <h2 className="tieu">Làm việc qua bốn bước</h2>
          <p className="tieu-phu">Từ cuộc gọi đầu tiên tới lúc nhận biên bản.</p>
        </div>
        <BuocKe steps={STEPS} />
      </section>

      <section className="khu sau" id="doi-tac">
        <div className="khu-dau">
          <h2 className="tieu">Đối tác đang cộng tác</h2>
          <p className="tieu-phu">{PARTNERS.length} đơn vị ở Rạch Giá và khu vực Kiên Giang cũ.</p>
        </div>
        <DaiLogo partners={PARTNERS} />
        <ul className="doi-ds">
          {PARTNERS.map(partner => {
            const photo = PHOTOS[partner.photo];
            return (
              <li key={partner.slug}>
                <Image
                  className="doi-logo"
                  src={`/doi-tac/${partner.slug}.svg`}
                  width={partner.w}
                  height={partner.h}
                  alt={`Logo ${partner.name}`}
                  unoptimized
                />
                <span className="doi-ten">{partner.name}</span>
                <span className="doi-nganh">{partner.sector}</span>
                <Image
                  className="doi-anh"
                  src={photo.src}
                  width={photo.w}
                  height={photo.h}
                  alt={photo.alt}
                  sizes="176px"
                />
              </li>
            );
          })}
        </ul>
        <p className="doi-ghi">
          Ảnh mỗi dòng là ảnh việc của {COMPANY.name} theo ngành, không chụp tại chỗ khách.
        </p>
      </section>

      <section className="khu sau" id="kho">
        <div className="khu-dau">
          <h2 className="tieu">Kho, xe và người của {COMPANY.name}</h2>
          <p className="tieu-phu">Ảnh chụp tại kho và tại chỗ làm việc. Kéo ngang để xem thêm.</p>
        </div>
      </section>
      <div className="kho-day">
        {YARD.map(([key, caption]) => {
          const photo = PHOTOS[key];
          return (
            <figure key={key}>
              <Image
                src={photo.src}
                width={photo.w}
                height={photo.h}
                alt={photo.alt}
                sizes="(max-width: 860px) 260px, 460px"
              />
              <figcaption>{caption}</figcaption>
            </figure>
          );
        })}
      </div>

      <BanDo />

      <ContactBand />
    </>
  );
}
