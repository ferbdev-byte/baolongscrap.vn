import { COMPANY } from '@/src/data/localPages';

/** Call and Zalo, stuck to the bottom of the screen on phones (hidden by CSS on wider screens). */
export default function CallBar() {
  return (
    <div className="day">
      <a className="nut nut-chanh" href={`tel:${COMPANY.phoneIntl}`}>
        Gọi {COMPANY.phoneDisplay}
      </a>
      <a className="nut" href={COMPANY.zalo} rel="noopener noreferrer" target="_blank">
        Nhắn Zalo
      </a>
    </div>
  );
}
