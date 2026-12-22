import Image from 'next/image';
import Link from 'next/link';
import { PageStructuredData } from '@/src/components/SEO/StructuredData';
import { AREAS_NOTE, COMPANY, LOCAL_PAGES } from '@/src/data/localPages';
import { PHOTOS } from '@/src/data/photos';
import Hero from '@/src/components/Site/Hero';
import ContactBand from '@/src/components/Site/ContactBand';

export const metadata = {
  title: 'Giới thiệu công ty phế liệu tại An Giang',
  alternates: { canonical: '/about' },
  description:
    'Bảo Long Scrap thu mua phế liệu và tiêu hủy tài liệu tại Rạch Giá, An Giang: dịch vụ chuyên nghiệp, an toàn, thân thiện với môi trường. Gọi 087.678.9252.',
};

// Facts the site already states elsewhere (company data, footer hours, the four service pages): nothing new is claimed here
const FACTS = [
  ['Tên công ty', COMPANY.legalName],
  ['Mã số thuế', COMPANY.taxId],
  ['Năm thành lập', COMPANY.foundingYear],
  ['Địa chỉ', COMPANY.streetAddress],
  ['Điện thoại, Zalo', COMPANY.phoneDisplay],
  ['Email', COMPANY.email],
  ['Giờ làm việc', 'Thứ 2 đến thứ 7, 8:00 đến 17:00'],
];

const team = PHOTOS['doi-ngu'];

export default function About() {
  return (
    <>
      <PageStructuredData
        type="AboutPage"
        path="/about"
        name="Giới thiệu công ty phế liệu tại An Giang | Bảo Long Scrap"
        description={metadata.description}
        crumb="Giới thiệu"
      />

      <Hero
        title={`Giới thiệu ${COMPANY.name}: thu mua phế liệu và tiêu hủy tài liệu tại An Giang`}
        lead={`${COMPANY.name} thành lập năm ${COMPANY.foundingYear} ở Rạch Giá. Chúng tôi thu mua phế liệu, tiêu hủy tài liệu, phá dỡ, thanh lý và thu gom chất thải y tế khắp tỉnh An Giang.`}
        stamp
        crumbs={
          <nav className="vet" aria-label="Đường dẫn">
            <Link href="/">Trang chủ</Link> / <span aria-current="page">Giới thiệu</span>
          </nav>
        }
      >
        <p className="ten-lon mot-dong" aria-hidden="true">
          <span>Công</span> <span>ty</span>
        </p>
      </Hero>

      <figure className="mo-anh">
        <Image
          src={team.src}
          width={team.w}
          height={team.h}
          alt={team.alt}
          sizes="(max-width: 1520px) 100vw, 1520px"
        />
        <figcaption>Đội ngũ {COMPANY.name}.</figcaption>
      </figure>

      <section className="khu vung">
        <div>
          <h2 className="tieu">Thông tin công ty</h2>
          <p className="tieu-phu">{AREAS_NOTE}</p>
          <p className="tieu-phu">
            Cần hồ sơ năng lực để làm hợp đồng? <Link href="/ho-so-nang-luc">Xem tại đây</Link>.
          </p>
        </div>
        <dl className="tt-ds">
          {FACTS.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="khu lq">
        <div>
          <h2>Dịch vụ</h2>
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
          <h2>Xem thêm</h2>
          <ul>
            <li>
              <Link href="/ho-so-nang-luc">Hồ sơ năng lực</Link>
            </li>
            <li>
              <Link href="/#doi-tac">Đối tác</Link>
            </li>
            <li>
              <Link href="/careers">Tuyển dụng</Link>
            </li>
            <li>
              <Link href="/blog">Blog</Link>
            </li>
          </ul>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
