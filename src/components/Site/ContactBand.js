import { COMPANY } from '@/src/data/localPages';

/** Green band with the phone number very large; closes the home and contact pages. */
export default function ContactBand({ title = 'Cần báo giá? Gọi hoặc nhắn Zalo' }) {
  return (
    <section className="goi" id="lien-he">
      <div className="trong">
        <h2>{title}</h2>
        <a className="goi-so" href={`tel:${COMPANY.phoneIntl}`}>
          {COMPANY.phoneDisplay}
        </a>
        <p>Cho biết loại hàng, khối lượng ước tính và địa điểm. Chúng tôi báo giá miễn phí.</p>
        <div className="nut-hang">
          <a
            className="nut nut-chanh"
            href={COMPANY.zalo}
            rel="noopener noreferrer"
            target="_blank"
          >
            Nhắn Zalo
          </a>
          <a
            className="nut"
            href={`https://www.google.com/maps/search/?api=1&query=${COMPANY.lat},${COMPANY.lng}`}
            rel="noopener noreferrer"
            target="_blank"
          >
            Chỉ đường tới văn phòng
          </a>
        </div>
        <dl>
          <div>
            <dt>Văn phòng</dt>
            <dd>{COMPANY.streetAddress}</dd>
          </div>
          <div>
            <dt>Giờ làm việc</dt>
            <dd>Thứ 2 đến thứ 7, 8:00 đến 17:00</dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
