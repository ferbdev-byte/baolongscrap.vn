import Link from 'next/link';
import ContactBand from '@/src/components/Site/ContactBand';
import { LOCAL_PAGES } from '@/src/data/localPages';
import '@/src/styles/trang-phu.css';

export default function NotFound() {
  return (
    <div className="tp">
      <section className="bai gon">
        <div className="bai-tren">
          <h1>Trang không tồn tại</h1>
          <p className="bai-phu">
            Rất tiếc, trang bạn đang tìm kiếm không tồn tại hoặc đã được di chuyển. Hãy chọn một
            dịch vụ bên dưới hoặc quay về trang chủ.
          </p>
          <div className="nut-hang">
            <Link className="nut nut-chanh" href="/">
              Về trang chủ
            </Link>
            <Link className="nut" href="/blog">
              Xem blog
            </Link>
            <Link className="nut" href="/contact">
              Liên hệ
            </Link>
          </div>
        </div>
        <div className="bai-duoi">
          <p className="ten-lon" aria-hidden="true">
            404
          </p>
        </div>
      </section>

      <section className="khu">
        <div className="khu-dau">
          <h2 className="tieu">Có thể bạn đang tìm</h2>
        </div>
        <ul className="dv-ds">
          {LOCAL_PAGES.map(page => (
            <li key={page.slug}>
              <Link href={`/${page.slug}`}>
                <span className="dv-ten">{page.eyebrow}</span>
                <span className="dv-ta">{page.footerLabel}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <ContactBand title="Cần hỗ trợ? Gọi hoặc nhắn Zalo" />
    </div>
  );
}

export const metadata = {
  title: 'Trang không tồn tại (404)',
  description:
    'Trang bạn đang tìm kiếm không tồn tại. Khám phá các dịch vụ thu mua phế liệu, tiêu hủy tài liệu chuyên nghiệp của Bảo Long Scrap.',
};
