import Link from 'next/link';
import { PageStructuredData } from '@/src/components/SEO/StructuredData';
import { AREAS_NOTE, COMPANY, LOCAL_PAGES } from '@/src/data/localPages';
import GoogleReviewButton from '@/src/components/UI/GoogleReviewButton';
import Hero from '@/src/components/Site/Hero';
import ContactForm from '@/src/components/Site/ContactForm';

export const metadata = {
  title: 'Liên hệ và báo giá',
  alternates: { canonical: '/contact' },
  description:
    'Liên hệ Bảo Long Scrap tại Rạch Giá, An Giang để được báo giá tiêu hủy tài liệu, thu gom chất thải y tế và phá dỡ. Gọi hoặc nhắn Zalo 087.678.9252.',
};

const mapUrl = `https://www.google.com/maps/search/?api=1&query=${COMPANY.lat},${COMPANY.lng}`;

export default function Contact() {
  return (
    <>
      <PageStructuredData
        type="ContactPage"
        path="/contact"
        name="Liên hệ và báo giá | Bảo Long Scrap"
        description={metadata.description}
        crumb="Liên hệ"
      />

      <Hero
        title={`Liên hệ ${COMPANY.name}: báo giá tiêu hủy tài liệu và thu gom chất thải y tế`}
        lead="Gọi hoặc nhắn Zalo để được báo giá nhanh. Ngoài giờ làm việc, hãy gửi lời nhắn ở cuối trang."
        crumbs={
          <nav className="vet" aria-label="Đường dẫn">
            <Link href="/">Trang chủ</Link> / <span aria-current="page">Liên hệ</span>
          </nav>
        }
      >
        <p className="ten-lon mot-dong" aria-hidden="true">
          <span>Liên</span> <span>hệ</span>
        </p>
      </Hero>

      <section className="khu vung">
        <div>
          <h2 className="tieu">Văn phòng và giờ làm việc</h2>
          <p className="tieu-phu">{AREAS_NOTE}</p>
        </div>
        <address>
          <b>{COMPANY.legalName}</b>
          {COMPANY.streetAddress}
          <br />
          Điện thoại và Zalo <a href={`tel:${COMPANY.phoneIntl}`}>{COMPANY.phoneDisplay}</a>,{' '}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          <br />
          Thứ 2 đến thứ 7, 8:00 đến 17:00
          <br />
          <a className="nut" href={mapUrl} rel="noopener noreferrer" target="_blank">
            Chỉ đường
          </a>
        </address>
      </section>

      <section className="khu lq">
        <div>
          <h2>Dịch vụ nhận báo giá</h2>
          <ul>
            {LOCAL_PAGES.map(page => (
              <li key={page.slug}>
                <Link href={`/${page.slug}`}>{page.footerLabel}</Link>
                <p>{page.description}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Tìm hiểu thêm về công ty</h2>
          <ul>
            <li>
              <Link href="/ho-so-nang-luc">Hồ sơ năng lực</Link>
              <p>Thông tin công ty, năng lực và đối tác, dùng khi làm hợp đồng.</p>
            </li>
            <li>
              <Link href="/about">Giới thiệu công ty</Link>
            </li>
            <li>
              <Link href="/careers">Tuyển dụng</Link>
            </li>
          </ul>
        </div>
      </section>

      <section className="khu">
        <GoogleReviewButton />
      </section>

      <section className="goi" id="gui-loi-nhan">
        <div className="trong">
          <h2>Cần báo giá? Gọi hoặc nhắn Zalo</h2>
          <a className="goi-so" href={`tel:${COMPANY.phoneIntl}`}>
            {COMPANY.phoneDisplay}
          </a>
          <p>
            Cho biết loại hàng, khối lượng ước tính và địa điểm. Chúng tôi báo giá theo khối lượng.
          </p>
          <div className="nut-hang">
            <a
              className="nut nut-chanh"
              href={COMPANY.zalo}
              rel="noopener noreferrer"
              target="_blank"
            >
              Nhắn Zalo
            </a>
          </div>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
