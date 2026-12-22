import { COMPANY } from '@/src/data/localPages';
import ScrapPile from './ScrapPile';
import Stamp from './Stamp';

/**
 * First screen: headline, lead and buttons on top; the big name at the bottom (children, with data-ran words and
 * data-ran-hop boxes the scrap rests on). `pile` reserves the room and drops the 3D scrap onto the name.
 */
export default function Hero({ title, lead, crumbs, stamp = false, pile = false, children }) {
  return (
    <section className={pile ? 'bai' : 'bai gon'}>
      {crumbs}
      <div className="bai-tren">
        <h1>{title}</h1>
        <p className="bai-phu">{lead}</p>
        <div className="nut-hang">
          <a className="nut nut-chanh" href={`tel:${COMPANY.phoneIntl}`}>
            Gọi {COMPANY.phoneDisplay}
          </a>
          <a className="nut" href={COMPANY.zalo} rel="noopener noreferrer" target="_blank">
            Nhắn Zalo
          </a>
        </div>
        {stamp && <Stamp />}
      </div>
      <div className={pile ? 'bai-duoi co-dong' : 'bai-duoi'}>
        {pile && <ScrapPile />}
        {children}
      </div>
    </section>
  );
}
