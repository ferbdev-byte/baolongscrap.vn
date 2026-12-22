import Image from 'next/image';
import Link from 'next/link';
import { COMPANY, LOCAL_PAGES } from '@/src/data/localPages';
import siteMetadata from '@/src/utils/siteMetaData';

const COMPANY_LINKS = [
  ['/about', 'Giới thiệu'],
  ['/ho-so-nang-luc', 'Hồ sơ năng lực'],
  ['/blog', 'Blog'],
  ['/careers', 'Tuyển dụng'],
  ['/contact', 'Liên hệ'],
  ['/chinh-sach-bao-mat', 'Chính sách bảo mật'],
];

export default function SiteFooter() {
  return (
    <footer className="cuoi">
      <div>
        <Link className="dau-ten" href="/">
          <Image src="/anh/logo.webp" width={34} height={36} alt="" />
          {COMPANY.name}
        </Link>
        <p className="cuoi-gioi">
          Thu mua phế liệu, tiêu hủy tài liệu, phá dỡ và hàng thanh lý, thu gom chất thải y tế tại
          Rạch Giá, An Giang và khu vực Kiên Giang cũ.
        </p>
        <ul className="cuoi-mxh">
          <li>
            <a href={siteMetadata.facebook} rel="noopener noreferrer" target="_blank">
              Facebook
            </a>
          </li>
          <li>
            <a href={COMPANY.zalo} rel="noopener noreferrer" target="_blank">
              Zalo
            </a>
          </li>
          <li>
            <a href={siteMetadata.tiktok} rel="noopener noreferrer" target="_blank">
              TikTok
            </a>
          </li>
        </ul>
      </div>
      <nav aria-label="Dịch vụ">
        <h2>Dịch vụ</h2>
        <ul>
          {LOCAL_PAGES.map(page => (
            <li key={page.slug}>
              <Link href={`/${page.slug}`}>{page.footerLabel}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <nav aria-label="Công ty">
        <h2>Công ty</h2>
        <ul>
          {COMPANY_LINKS.map(([href, label]) => (
            <li key={href}>
              <Link href={href}>{label}</Link>
            </li>
          ))}
        </ul>
      </nav>
      <p className="cuoi-phap">
        © {new Date().getFullYear()} {COMPANY.legalName}. Mã số thuế {COMPANY.taxId}.{' '}
        {COMPANY.streetAddress}. Điện thoại{' '}
        <a href={`tel:${COMPANY.phoneIntl}`}>{COMPANY.phoneDisplay}</a>, thứ 2 đến thứ 7, 8:00 đến
        17:00.
      </p>
    </footer>
  );
}
