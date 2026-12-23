import Image from 'next/image';
import Link from 'next/link';
import Hero from '@/src/components/Site/Hero';
import BaoGiaForm from '@/src/components/LocalPage/BaoGiaForm';
import { getAllBlogs } from '@/src/utils/getBlogs';
import { AREAS_NOTE, COMPANY, getLocalPage } from '@/src/data/localPages';
import { CREDENTIAL_ITEMS } from '@/src/data/credentials';
import { PHOTOS } from '@/src/data/photos';

// Per page: the big word under the hero, whether scrap falls on it (only where the service is metal),
// a wide photo under the hero when a sharp enough one exists, and the photo beside the list
const LOOK = {
  'thu-mua-phe-lieu-rach-gia': {
    word: ['Phế', 'liệu'],
    pile: true,
    cover: ['xe-cau', 'Xe cẩu bốc sắt thép phế liệu trước kho.'],
    side: 'lon-nhom',
  },
  'tieu-huy-tai-lieu-an-giang': {
    word: ['Tiêu', 'hủy'],
    cover: ['camera', 'Màn hình camera nhìn vào buồng băm tài liệu.'],
    side: 'may-bam',
  },
  'thu-mua-pha-do-thanh-ly-an-giang': {
    word: ['Phá', 'dỡ'],
    pile: true,
    cover: ['hoang-hon', 'Kho ở Rạch Giá lúc hoàng hôn.'],
    side: 'pha-do',
  },
  'thu-gom-chat-thai-y-te-an-giang': { word: ['Y', 'tế'], side: 'y-te' },
};

// A colour bar per kind of metal in a list; anything else gets the lime one
const BARS = [
  [/sắt|thép/i, 'thoi thoi-sat'],
  [/đồng|nhôm/i, 'thoi thoi-dong'],
  [/inox/i, 'thoi thoi-inox'],
];
const barClass = item => BARS.find(([re]) => re.test(item))?.[1] ?? 'thoi';

// A page's own openGraph replaces the site-wide one, so the share image is repeated here (same image and size as layout.js)
const SHARE_IMAGE = {
  url: `${COMPANY.siteUrl}/social-banner.png`,
  width: 1200,
  height: 630,
  alt: COMPANY.name,
};

/** Next metadata for a local page: the title template adds " | Bảo Long Scrap", so the title here stays short. */
export function localMetadata(page) {
  const url = `/${page.slug}`;
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      title: page.title,
      description: page.description,
      url: COMPANY.siteUrl + url,
      siteName: COMPANY.name,
      locale: 'vi_VN',
      type: 'website',
      images: [SHARE_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
      images: [SHARE_IMAGE],
    },
  };
}

function structuredData(page) {
  const url = `${COMPANY.siteUrl}/${page.slug}`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: COMPANY.siteUrl },
          { '@type': 'ListItem', position: 2, name: page.h1, item: url },
        ],
      },
      {
        '@type': 'Service',
        name: page.serviceName,
        description: page.description,
        url,
        areaServed: page.areaServed.map(name => ({ '@type': 'AdministrativeArea', name })),
        provider: {
          '@type': 'LocalBusiness',
          '@id': COMPANY.orgId,
          name: COMPANY.name,
          telephone: COMPANY.phoneIntl,
          email: COMPANY.email,
          url: COMPANY.siteUrl,
          address: {
            '@type': 'PostalAddress',
            streetAddress: COMPANY.streetAddress,
            addressCountry: 'VN',
          },
          geo: { '@type': 'GeoCoordinates', latitude: COMPANY.lat, longitude: COMPANY.lng },
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: page.faq.map(item => ({
          '@type': 'Question',
          name: item.q,
          acceptedAnswer: { '@type': 'Answer', text: item.a },
        })),
      },
    ],
  };
}

export default async function LocalServicePage({ page }) {
  const allBlogs = await getAllBlogs();
  const posts = page.relatedPosts
    .map(slug => allBlogs.find(blog => blog._raw.flattenedPath === slug))
    .filter(Boolean);
  const otherPages = page.relatedPages.map(getLocalPage).filter(Boolean);
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${COMPANY.lat},${COMPANY.lng}`;
  const look = LOOK[page.slug];
  const cover = look.cover && PHOTOS[look.cover[0]];
  const side = PHOTOS[look.side];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(page)) }}
      />

      <Hero
        title={page.h1}
        lead={page.lead}
        pile={look.pile}
        crumbs={
          <nav className="vet" aria-label="Đường dẫn">
            <Link href="/">Trang chủ</Link> / <span aria-current="page">{page.eyebrow}</span>
          </nav>
        }
      >
        <p className="ten-lon mot-dong" data-ran aria-hidden="true">
          <span>{look.word[0]}</span> <span>{look.word[1]}</span>
        </p>
      </Hero>

      {cover && (
        <figure className="mo-anh">
          <Image
            src={cover.src}
            width={cover.w}
            height={cover.h}
            alt={cover.alt}
            sizes="(max-width: 1520px) 100vw, 1520px"
          />
          <figcaption>{look.cover[1]}</figcaption>
        </figure>
      )}

      <section className="khu">
        <div className="khu-dau">
          <h2 className="tieu">Cách chúng tôi làm việc</h2>
        </div>
        <ul className="cam-luoi">
          {page.highlights.map(item => (
            <li key={item.title}>
              <b>{item.title}</b>
              {item.text}
            </li>
          ))}
        </ul>
      </section>

      <section className="khu mua">
        <div>
          <h2 className="tieu">{page.listTitle}</h2>
          <ul className={page.list.some(item => item.length > 60) ? 'mua-ds dai' : 'mua-ds'}>
            {page.list.map(item => (
              <li key={item}>
                <span className={barClass(item)} aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
          {page.listNote && <p className="tieu-phu">{page.listNote}</p>}
        </div>
        <Image
          src={side.src}
          width={side.w}
          height={side.h}
          alt={side.alt}
          sizes="(max-width: 860px) 100vw, 44vw"
        />
      </section>

      <section className="khu">
        <div className="khu-dau">
          <h2 className="tieu">{page.stepsTitle}</h2>
        </div>
        <ol className="buoc-ds" style={{ '--cot': page.steps.length }}>
          {page.steps.map(step => (
            <li key={step.title}>
              <b>{step.title}</b>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
        {page.note && (
          <div className="ghi-chu">
            <h3>{page.noteTitle}</h3>
            <p>{page.note}</p>
          </div>
        )}
      </section>

      {page.credentials && (
        <section className="khu" id="chung-chi">
          <div className="khu-dau">
            <h2 className="tieu">Chứng chỉ và giấy phép</h2>
          </div>
          <ul className="cam-luoi">
            {CREDENTIAL_ITEMS.map(item => (
              <li key={item.title}>
                <b>{item.title}</b>
                {item.text}
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="khu vung">
        <div>
          <h2 className="tieu">Khu vực phục vụ và văn phòng</h2>
          <p className="tieu-phu">{AREAS_NOTE}</p>
        </div>
        <address>
          <b>{COMPANY.legalName}</b>
          {COMPANY.streetAddress}
          <br />
          Điện thoại <a href={`tel:${COMPANY.phoneIntl}`}>{COMPANY.phoneDisplay}</a>,{' '}
          <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
          <br />
          Thứ 2 đến thứ 7, 8:00 đến 17:00
          <br />
          <a className="nut" href={mapUrl} rel="noopener noreferrer" target="_blank">
            Chỉ đường
          </a>
        </address>
      </section>

      <section className="khu">
        <div className="khu-dau">
          <h2 className="tieu">Câu hỏi thường gặp</h2>
        </div>
        <div className="hoi-ds">
          {page.faq.map(item => (
            <details key={item.q}>
              <summary>{item.q}</summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {(otherPages.length > 0 || posts.length > 0) && (
        <section className="khu lq">
          {otherPages.length > 0 && (
            <div>
              <h2>Dịch vụ khác của {COMPANY.name}</h2>
              <ul>
                {otherPages.map(other => (
                  <li key={other.slug}>
                    <Link href={`/${other.slug}`}>{other.footerLabel}</Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {posts.length > 0 && (
            <div>
              <h2>Bài viết nên đọc</h2>
              <ul>
                {posts.map(blog => (
                  <li key={blog._raw.flattenedPath}>
                    <Link href={`/blogs/${blog._raw.flattenedPath}`}>{blog.title}</Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>
      )}

      <section className="goi" id="bao-gia">
        <div className="trong">
          <h2>Cần báo giá {page.serviceName.toLowerCase()}?</h2>
          <a className="goi-so" href={`tel:${COMPANY.phoneIntl}`}>
            {COMPANY.phoneDisplay}
          </a>
          <p>Gọi, nhắn Zalo hoặc gửi mẫu bên dưới. Chúng tôi báo giá theo khối lượng.</p>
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
          <BaoGiaForm
            serviceName={page.serviceName}
            slug={page.slug}
            types={page.formTypes || []}
            phone={COMPANY.phoneDisplay}
          />
          <p className="goi-ho-so">
            Cần hồ sơ năng lực để làm hợp đồng? <Link href="/ho-so-nang-luc">Xem tại đây</Link>
          </p>
        </div>
      </section>
    </>
  );
}
