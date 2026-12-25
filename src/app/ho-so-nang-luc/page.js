import Image from 'next/image';
import Link from 'next/link';
import { PageStructuredData } from '@/src/components/SEO/StructuredData';
import CopperCoil from '@/src/components/Profile/CopperCoil';
import Reveal from '@/src/components/Profile/Reveal';
import BrandName from '@/src/components/Site/BrandName';
import { COMPANY, LOCAL_PAGES, getLocalPage } from '@/src/data/localPages';
import { CREDENTIAL_ITEMS } from '@/src/data/credentials';
import { PARTNERS } from '@/src/data/partners';
import {
  AREA,
  COORDINATES,
  FACILITIES,
  INTRO,
  META,
  PROFILE_FAQ,
  PROMISES,
  SERVICES,
  STATS,
  STRENGTHS,
  TEAM,
  photo,
  upper,
  word,
} from '@/src/data/profile';
import '@/src/styles/ho-so.css';

const PATH = '/ho-so-nang-luc';
// A page's own openGraph replaces the site-wide one, so the share image is repeated here (same image as layout.js)
const SHARE_IMAGE = {
  url: `${COMPANY.siteUrl}/social-banner.png`,
  width: 1200,
  height: 630,
  alt: COMPANY.name,
};

// Public 12-page PDF (company name, tax code, address, phone only); set false to hide the button again
const PDF_READY = true;

export const metadata = {
  title: { absolute: META.title }, // the title already names the company, so the site template is skipped
  description: META.description,
  alternates: { canonical: PATH },
  openGraph: {
    title: META.shareTitle,
    description: META.shareDescription,
    url: COMPANY.siteUrl + PATH,
    siteName: COMPANY.name,
    locale: 'vi_VN',
    type: 'website',
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: META.shareTitle,
    description: META.shareDescription,
    images: [SHARE_IMAGE],
  },
};

// The same four steps and medical-waste points as the service pages
const STEPS = getLocalPage('thu-mua-phe-lieu-rach-gia').steps;
const MEDICAL = getLocalPage('thu-gom-chat-thai-y-te-an-giang').highlights;
const TEL = `tel:${COMPANY.phoneIntl}`;
const two = n => String(n).padStart(2, '0');

/** Small label over a section: number, dot, name. */
function Label({ n, children, as: Tag = 'p', id }) {
  return (
    <Tag className="nhan" id={id}>
      {n} <span aria-hidden="true">·</span> {children}
    </Tag>
  );
}

function Stamp() {
  return (
    <div className="tem" role="img" aria-label={`Thành lập năm ${COMPANY.foundingYear}`}>
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <defs>
          <path id="hs-vong" d="M100,100 m-76,0 a76,76 0 1,1 152,0 a76,76 0 1,1 -152,0" />
        </defs>
        <circle className="tem-nen" cx="100" cy="100" r="99" />
        <g className="tem-quay">
          <text className="tem-vong">
            <textPath href="#hs-vong" textLength="468" lengthAdjust="spacing">
              {COMPANY.name.toLocaleUpperCase('vi')} • RẠCH GIÁ • AN GIANG •
            </textPath>
          </text>
        </g>
        <text className="tem-nho" x="100" y="85.5" textAnchor="middle">
          Thành lập
        </text>
        <text className="tem-so" x="100" y="127.5" textAnchor="middle">
          {COMPANY.foundingYear}
        </text>
      </svg>
    </div>
  );
}

export default function CapabilityProfile() {
  const cans = photo('lon-nhom');
  const crew = photo('doi-ngu');
  const team = photo('doi-ngu-2');
  const care = photo('y-te');

  return (
    <Reveal>
      <PageStructuredData
        type="AboutPage"
        path={PATH}
        name={META.shareTitle}
        description={META.description}
        crumb="Hồ sơ năng lực"
        faq={PROFILE_FAQ}
      />

      <section className="mo-dau" aria-labelledby="hs-h1">
        <div className="mo-chu">
          <Label n="Hồ sơ năng lực">Bản 12/2026</Label>
          <div className="mo-ten">
            <BrandName />
            <Stamp />
          </div>
          <h1 id="hs-h1">{META.h1}</h1>
          <div className="nut-hang">
            <a className="nut nut-chanh" href={TEL}>
              Gọi {COMPANY.phoneDisplay}
            </a>
            <a className="nut" href="#dich-vu">
              Xem {word(LOCAL_PAGES.length)} dịch vụ
            </a>
          </div>
        </div>
        <div className="san-khau">
          {/* stands in for the coil: shown from the server, faded out once the 3D scene draws (no JS, no WebGL) */}
          <Image
            className="du-phong"
            src={cans.src}
            width={cans.w}
            height={cans.h}
            alt={cans.alt}
            sizes="(max-width: 860px) 76vw, 38vw"
            priority
          />
          <CopperCoil />
          <span className="goc goc-tl" aria-hidden="true">
            Hình 01
          </span>
          <span className="goc goc-tr" aria-hidden="true">
            {COORDINATES}
          </span>
          <span className="goc goc-bl" aria-hidden="true">
            Cuộn dây đồng thu hồi
          </span>
          <span className="goc goc-br" aria-hidden="true">
            (Cuộn xuống)
          </span>
        </div>
      </section>

      <section className="so-lieu" aria-label="Số liệu của công ty">
        {STATS.map(stat => (
          <div className="o-so" data-hien key={stat.label}>
            <p className={stat.text ? 'so so-chu' : 'so'}>
              <span>{stat.value}</span>
            </p>
            <p className="so-ten">{stat.label}</p>
            <p className="so-phu">{stat.note}</p>
          </div>
        ))}
      </section>

      <section className="gioi-thieu" aria-labelledby="hs-gt">
        <div className="gt-chu" data-hien>
          <Label n="01" as="h2" id="hs-gt">
            Giới thiệu
          </Label>
          <p className="gt-lon">{INTRO[0]}</p>
          <p className="gt-nho">{INTRO[1]}</p>
        </div>
        <figure className="gt-anh" data-hien>
          <Image
            src={crew.src}
            width={crew.w}
            height={crew.h}
            alt={crew.alt}
            sizes="(max-width: 860px) 100vw, 50vw"
          />
          <figcaption>Nhân viên trước bảng tên công ty.</figcaption>
        </figure>
      </section>

      <section className="xanh" aria-labelledby="hs-dm">
        <div className="trong dm-luoi">
          <div className="dm-dau">
            <Label n="02">Điểm mạnh</Label>
            <h2 id="hs-dm">
              {upper(word(STRENGTHS.length))} điểm mạnh của {COMPANY.name}
            </h2>
          </div>
          <ol className="dm-hang">
            {STRENGTHS.map((item, i) => (
              <li data-hien key={item.title}>
                <span className="dm-so">{two(i + 1)}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="khung" id="dich-vu" aria-labelledby="hs-dv">
        <div className="phan-dau">
          <Label n="03">Dịch vụ</Label>
          <h2 id="hs-dv">
            {upper(word(LOCAL_PAGES.length))} nhóm dịch vụ cho hộ kinh doanh, cơ quan và doanh
            nghiệp
          </h2>
        </div>
        {LOCAL_PAGES.map((page, i) => {
          const service = SERVICES[page.slug];
          const picture = photo(service.photo);
          return (
            <article className={service.jade ? 'dv dv-yte' : 'dv'} data-hien key={page.slug}>
              <span className="dv-so">{two(i + 1)}</span>
              <h3 className="dv-ten">
                <Link href={`/${page.slug}`}>{service.name}</Link>
              </h3>
              <div className="dv-chu">
                <p>{service.text}</p>
                <ul>
                  {service.points.map(point => (
                    <li key={point}>{point}</li>
                  ))}
                  {service.jade && (
                    <li>
                      <a href="#y-te">Xem cách chúng tôi thu gom</a>
                    </li>
                  )}
                </ul>
              </div>
              <Image
                className="dv-anh"
                src={picture.src}
                width={picture.w}
                height={picture.h}
                alt={picture.alt}
                sizes="(max-width: 860px) 100vw, 26vw"
              />
            </article>
          );
        })}
      </section>

      <section className="quy-trinh" aria-labelledby="hs-qt">
        <div className="khung">
          <div className="phan-dau">
            <Label n="04">Quy trình thu mua</Label>
            <h2 id="hs-qt">{upper(word(STEPS.length))} bước, từ cuộc gọi tới lúc thanh toán</h2>
          </div>
          <ol className="qt-hang">
            {STEPS.map((step, i) => (
              <li data-hien key={step.title}>
                <span className="qt-so">{i + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="khung" aria-labelledby="hs-nl">
        <div className="phan-dau">
          <Label n="05">Phương tiện và cơ sở</Label>
          <h2 id="hs-nl">Ảnh thật tại kho, bãi và cơ sở tiêu hủy của công ty</h2>
        </div>
        <div className="nl-luoi">
          {FACILITIES.map(item => {
            const picture = photo(item.key);
            return (
              <figure className={item.shape} data-hien key={item.key}>
                <Image
                  src={picture.src}
                  width={picture.w}
                  height={picture.h}
                  alt={picture.alt}
                  sizes={
                    item.shape === 'nl-rong'
                      ? '(max-width: 860px) 100vw, 50vw'
                      : '(max-width: 860px) 50vw, 25vw'
                  }
                />
                <figcaption>{item.caption}</figcaption>
              </figure>
            );
          })}
        </div>
      </section>

      <section className="y-te" id="y-te" aria-labelledby="hs-yt">
        <div className="yt-trong">
          <Label n="06">Chất thải y tế</Label>
          <h2 id="hs-yt" data-hien>
            Chất thải y tế nguy hại được thu gom, xử lý theo hợp đồng, đúng lịch, có biên bản bàn
            giao mỗi lần.
          </h2>
          <ul className="yt-y" data-hien>
            {MEDICAL.map(item => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
          <figure className="yt-anh" data-hien>
            <Image
              src={care.src}
              width={care.w}
              height={care.h}
              alt={care.alt}
              sizes="(max-width: 960px) 100vw, 900px"
            />
          </figure>
        </div>
      </section>

      <section className="khung" aria-labelledby="hs-kh">
        <div className="phan-dau">
          <Label n="07">Khách hàng</Label>
          <h2 id="hs-kh">Khách hàng và đối tác đang cộng tác</h2>
        </div>
        <ul className="kh-hang">
          {PARTNERS.map(partner => (
            <li data-hien key={partner.slug}>
              <span className="kh-ten">{partner.name}</span>
              <span className="kh-nganh">{partner.sector}</span>
              <Image
                src={`/doi-tac/${partner.slug}.svg`}
                width={partner.w}
                height={partner.h}
                alt={`Logo ${partner.name}`}
                unoptimized
              />
            </li>
          ))}
        </ul>
      </section>

      <section className="cam-ket" id="chung-chi" aria-labelledby="hs-cc">
        <div className="khung">
          <div className="phan-dau">
            <Label n="Pháp lý">Giấy tờ</Label>
            <h2 id="hs-cc">Chứng chỉ và giấy phép</h2>
          </div>
          <ul className="ck-luoi">
            {CREDENTIAL_ITEMS.map(item => (
              <li data-hien key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="cam-ket" aria-labelledby="hs-ck">
        <div className="khung">
          <div className="phan-dau">
            <Label n="08">Cam kết</Label>
            <h2 id="hs-ck">Điều khách hàng nhận được ở mọi việc</h2>
          </div>
          <ul className="ck-luoi">
            {PROMISES.map(item => (
              <li data-hien key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="doi-ngu" aria-labelledby="hs-dn">
        <figure className="dn-anh" data-hien>
          <Image
            src={team.src}
            width={team.w}
            height={team.h}
            alt={team.alt}
            sizes="(max-width: 860px) 100vw, 50vw"
          />
        </figure>
        <div className="dn-chu">
          <Label n="09">Đội ngũ</Label>
          <h2 id="hs-dn">{TEAM.title}</h2>
          <ul className="dn-y">
            {TEAM.values.map(item => (
              <li data-hien key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="khung" id="hoi-dap" aria-labelledby="hs-hd">
        <div className="phan-dau">
          <Label n="Hỏi đáp">Về công ty</Label>
          <h2 id="hs-hd">Câu hỏi thường gặp</h2>
        </div>
        <div className="hoi-ds">
          {PROFILE_FAQ.map(item => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="lien-he khung" id="lien-he" aria-labelledby="hs-lh">
        <Label n="10" as="h2" id="hs-lh">
          Liên hệ
        </Label>
        <a className="lh-so" href={TEL}>
          {COMPANY.phoneDisplay}
        </a>
        <p className="lh-goi">Gọi hoặc nhắn Zalo để được báo giá miễn phí.</p>
        <dl className="lh-luoi">
          <div>
            <dt>Tên công ty</dt>
            <dd>{COMPANY.legalName}</dd>
          </div>
          <div>
            <dt>Mã số thuế</dt>
            <dd>{COMPANY.taxId}</dd>
          </div>
          <div>
            <dt>Năm thành lập</dt>
            <dd>{COMPANY.foundingYear}</dd>
          </div>
          <div>
            <dt>Địa chỉ</dt>
            <dd>{COMPANY.streetAddress}</dd>
          </div>
          <div>
            <dt>Điện thoại, Zalo</dt>
            <dd>
              <a href={TEL}>{COMPANY.phoneDisplay}</a>
            </dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </dd>
          </div>
          <div>
            <dt>Giờ làm việc</dt>
            <dd>Thứ 2 đến thứ 7, từ 8:00 đến 17:00</dd>
          </div>
          <div>
            <dt>Khu vực phục vụ</dt>
            <dd>{AREA}</dd>
          </div>
        </dl>
        <div className="nut-hang">
          <a className="nut nut-chanh" href={TEL}>
            Gọi ngay
          </a>
          <a className="nut" href={COMPANY.zalo} rel="noopener noreferrer" target="_blank">
            Nhắn Zalo
          </a>
          <a className="nut" href={`mailto:${COMPANY.email}`}>
            Gửi email
          </a>
          {PDF_READY && (
            <a className="nut" href="/ho-so/ho-so-nang-luc-bao-long-scrap.pdf" download>
              Tải bản PDF
            </a>
          )}
        </div>
      </section>
    </Reveal>
  );
}
