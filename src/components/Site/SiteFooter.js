import Link from 'next/link';
import { COMPANY, LOCAL_PAGES } from '@/src/data/localPages';
import siteMetadata from '@/src/utils/siteMetaData';
import BrandName from './BrandName';
import FooterPile from './FooterPile';
import OpenStatus from './OpenStatus';

const COMPANY_LINKS = [
  ['/about', 'Giới thiệu'],
  ['/ho-so-nang-luc', 'Hồ sơ năng lực'],
  ['/careers', 'Tuyển dụng'],
  ['/blog', 'Blog'],
  ['/contact', 'Liên hệ'],
  ['/chinh-sach-bao-mat', 'Chính sách bảo mật'],
];

// Province outline (2026 borders, Cục Đo đạc via OCHA HDX, CC BY-IGO), same data as the demo's large map
const MAP =
  'M51 236l0-5l-2-1l0 4zM49 226l1 3l2 1zM64 141l-4-8l-7-2l-5-7l-3-1l-4 2l-2 7l-4 2l-2 7l-3 2l-16-4l-3 0l-1 3l2 2l4 12l2-1l5 4l5 0l6 9l5 13l5 31l3 1l2 8l2-2l7 3l-5-6l3-8l-6-4l5-8l-1-4l2-3l3-11l3-3l2-6l-2-21zM122 297l3 2l1-9l-2-3l0 4l-2 2zM179 268l10-1l1-4l-5-1zM229 234l5-5l-1-1l-6 3zM167 220l2-3l-2-3l-2 2zM151 139l11 13l0 9l3-3l2 1l7 8l2 8l-2 2l2 3l-1 2l4 5l-2 4l4-1l6 3l2-5l8-10l8-5l4 0l8 3l6 5l16 22l3 1l21-3l19 21l2 6l-1 4l-11 6l-17 17l-3 2l-9-1l-2 2l-9 32l-4 37l3 0l8 8l7-15l7 6l3-5l7 4l2-4l57 35l12 4l-2-8l-3-4l-1-7l2-8l3 0l1-5l2 0l-1-7l-3 0l1-3l-6-6l0-6l2-3l3 7l4 2l3-3l1 4l5 1l2-6l3-2l2 1l1-7l-3-2l-5 0l1-3l-4 1l-1-1l-3 0l-2-6l6-2l8-8l4 0l1-3l-2 0l0-2l7-5l-2-5l20-10l-1-1l5-11l-38-35l-3-6l-7-9l-2 1l-1-2l-2 1l-15-14l6-8l1-2l2 2l7-8l1 1l2-1l5 9l23-8l-4-7l11-2l5-3l-2-2l0-2l9-7l-1-6l6-3l-1-1l1-3l5 1l-1-11l-5-10l-8-5l-5 1l-1 2l-8-5l-7 1l-5-4l-4-1l-8-18l0-4l3-9l-2-2l-10 1l-4-1l0-2l5-4l1-2l-9-2l-1-8l-6-1l-5-9l-5-6l0-7l-6-4l-12 1l3-5l-1-4l-7 1l0 5l-6 1l0 3l-2 1l1 2l-4 2l6 16l2 8l6 6l1 8l-33 20l-10 18l-7 7l-24 0l-14-4l-11-1l0 3l-12-1l-1 5l-6 4l-1 7l-7 4l-5 8l-4-5l-7 1l1 5l-2 8z';

/**
 * Footer v2 on every page: call for a quote with the number very large and whether the office is open now, the office
 * with directions, a small map of An Giang, the link columns, the legal line, then the big name with scrap falling on it.
 */
export default function SiteFooter() {
  return (
    <footer className="cuoi">
      <div className="cuoi-trong">
        <div className="cuoi-goi">
          <h2 className="cuoi-nhan">Gọi báo giá miễn phí</h2>
          <a className="cuoi-so" href={`tel:${COMPANY.phoneIntl}`}>
            {COMPANY.phoneDisplay}
          </a>
          <OpenStatus />
          <p className="cuoi-gio">
            Thứ 2 đến thứ 7, 8:00 đến 17:00. Cho biết loại hàng, khối lượng ước tính và địa điểm để
            được báo giá.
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
        </div>
        <div className="cuoi-vp">
          <h2 className="cuoi-nhan">Văn phòng</h2>
          <address>{COMPANY.streetAddress}</address>
          <a
            className="nut"
            href={`https://www.google.com/maps/dir/?api=1&destination=${COMPANY.lat},${COMPANY.lng}`}
            rel="noopener noreferrer"
            target="_blank"
          >
            Chỉ đường
          </a>
          <a className="cuoi-thu" href={`mailto:${COMPANY.email}`}>
            {COMPANY.email}
          </a>
        </div>
        <figure className="cuoi-ban-do">
          <svg className="bdn" viewBox="0 0 400 370" role="img" aria-labelledby="bdn-tieu">
            <title id="bdn-tieu">
              Bản đồ nhỏ tỉnh An Giang. Chấm sáng là văn phòng ở phường Rạch Giá.
            </title>
            <path className="bdn-tinh" d={MAP} />
            <g transform="translate(287 227.7)">
              <circle className="bdn-song" r="6" />
              <circle className="bdn-song bdn-song-2" r="6" />
              <circle className="bdn-cham" r="6" />
            </g>
            <text className="bdn-ten" x="301" y="233.7">
              Rạch Giá
            </text>
          </svg>
        </figure>
        <nav className="cuoi-cot" aria-label="Dịch vụ">
          <h2 className="cuoi-nhan">Dịch vụ</h2>
          <ul>
            {LOCAL_PAGES.map(page => (
              <li key={page.slug}>
                <Link href={`/${page.slug}`}>{page.footerLabel}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav className="cuoi-cot" aria-label="Công ty">
          <h2 className="cuoi-nhan">Công ty</h2>
          <ul>
            {COMPANY_LINKS.map(([href, label]) => (
              <li key={href}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="cuoi-cot cuoi-mxh">
          <h2 className="cuoi-nhan">Mạng xã hội</h2>
          <ul>
            <li>
              <a
                href={siteMetadata.facebook}
                rel="noopener noreferrer"
                target="_blank"
                aria-label={`Facebook của ${COMPANY.name}`}
              >
                <svg viewBox="1 1 22 22" aria-hidden="true" focusable="false">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z" />
                </svg>
              </a>
            </li>
            <li>
              <a
                href={siteMetadata.tiktok}
                rel="noopener noreferrer"
                target="_blank"
                aria-label={`TikTok của ${COMPANY.name}`}
              >
                <svg viewBox="-1 -1 26 26" aria-hidden="true" focusable="false">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
                </svg>
              </a>
            </li>
            <li>
              <a
                href={COMPANY.zalo}
                rel="noopener noreferrer"
                target="_blank"
                aria-label={`Zalo của ${COMPANY.name}`}
              >
                <svg className="zl" viewBox="9 8 82 82" aria-hidden="true" focusable="false">
                  <mask id="cuoi-zalo">
                    <rect x="-50" y="-50" width="200" height="200" fill="#fff" />
                    <text
                      fill="#000"
                      x="50"
                      y="57.5"
                      fontSize="31"
                      fontWeight="900"
                      textAnchor="middle"
                      fontFamily="Arial, sans-serif"
                      letterSpacing="-1"
                    >
                      Zalo
                    </text>
                  </mask>
                  <path
                    mask="url(#cuoi-zalo)"
                    d="M50 10C27.9 10 10 26.1 10 46c0 10.7 4.9 20.3 12.8 26.8v15c0 1.9 2 3.1 3.6 2l12.4-7.5c3.6 1 7.4 1.6 11.2 1.6 22.1 0 40-16.1 40-36S72.1 10 50 10z"
                  />
                </svg>
              </a>
            </li>
          </ul>
        </div>
        <div className="cuoi-cot cuoi-len-o">
          {/* #top needs no element and no script: the browser goes to the top and Tab starts from there */}
          <a className="nut cuoi-len" href="#top">
            <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
              <path d="M8 13.5v-11M3 7.5l5-5 5 5" />
            </svg>
            Về đầu trang
          </a>
        </div>
        <p className="cuoi-phap">
          © {new Date().getFullYear()} {COMPANY.legalName}. Mã số thuế {COMPANY.taxId}.
        </p>
        <div className="cuoi-dong" aria-hidden="true">
          <FooterPile />
          <BrandName className="ten-cuoi" />
        </div>
      </div>
    </footer>
  );
}
