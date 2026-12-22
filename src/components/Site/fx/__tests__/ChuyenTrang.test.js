import { duongChuyen } from '../ChuyenTrang';
import { kieuTro } from '../ConTro';

jest.mock('next/navigation', () => ({ usePathname: () => '/', useRouter: () => ({}) }));

const here = new URL('https://baolongscrap.vn/thu-mua-phe-lieu-rach-gia?x=1');
const click = (over = {}) => ({
  button: 0,
  metaKey: false,
  ctrlKey: false,
  shiftKey: false,
  altKey: false,
  defaultPrevented: false,
  ...over,
});
const link = (href, attrs = {}) => {
  const a = document.createElement('a');
  a.href = new URL(href, here).href;
  Object.entries(attrs).forEach(([k, v]) => a.setAttribute(k, v));
  return a;
};

describe('duongChuyen: which clicks get a view transition', () => {
  it('takes a plain left click to another page of the site, keeping query and hash', () => {
    expect(duongChuyen(click(), link('/contact'), here)).toBe('/contact');
    expect(duongChuyen(click(), link('/#dich-vu'), here)).toBe('/#dich-vu');
    expect(duongChuyen(click(), link('/blog?p=2'), here)).toBe('/blog?p=2');
    expect(duongChuyen(click(), link('/careers', { target: '_self' }), here)).toBe('/careers');
  });
  it('leaves modified, non-left and already handled clicks alone', () => {
    ['metaKey', 'ctrlKey', 'shiftKey', 'altKey', 'defaultPrevented'].forEach(k =>
      expect(duongChuyen(click({ [k]: true }), link('/contact'), here)).toBeNull()
    );
    expect(duongChuyen(click({ button: 1 }), link('/contact'), here)).toBeNull();
  });
  it('leaves new tabs, downloads, other sites, tel, mailto and Zalo to the browser', () => {
    expect(duongChuyen(click(), link('/contact', { target: '_blank' }), here)).toBeNull();
    expect(duongChuyen(click(), link('/contact', { download: '' }), here)).toBeNull();
    expect(duongChuyen(click(), link('https://zalo.me/0876789252'), here)).toBeNull();
    expect(duongChuyen(click(), link('tel:+84876789252'), here)).toBeNull();
    expect(duongChuyen(click(), link('mailto:a@b.vn'), here)).toBeNull();
  });
  it('leaves the same page, its #sections and files to normal navigation', () => {
    expect(duongChuyen(click(), link('#bao-gia'), here)).toBeNull();
    expect(duongChuyen(click(), link('/thu-mua-phe-lieu-rach-gia?x=2'), here)).toBeNull();
    expect(duongChuyen(click(), link('/ho-so-nang-luc.pdf'), here)).toBeNull();
    expect(duongChuyen(click(), link('/api/lien-he'), here)).toBeNull();
  });
});

describe('kieuTro: ring style under the mouse', () => {
  document.body.innerHTML =
    '<ul class="dv-ds"><li><a href="/a"><span id="dv">Thu mua</span></a></li></ul><a href="/b"><b id="lk">x</b></a>' +
    '<button id="nut">Gửi</button><input id="o"><textarea id="o2"></textarea><p id="tron">chữ</p>';
  const el = id => document.getElementById(id);
  it('picks the "Xem" disc on service rows, the big ring on links and buttons', () => {
    expect(kieuTro(el('dv'))).toBe('dv');
    expect(kieuTro(el('lk'))).toBe('lk');
    expect(kieuTro(el('nut'))).toBe('lk');
  });
  it('gives text fields the system cursor and plain text the plain ring', () => {
    expect(kieuTro(el('o'))).toBe('o');
    expect(kieuTro(el('o2'))).toBe('o');
    expect(kieuTro(el('tron'))).toBe('');
    expect(kieuTro(null)).toBe('');
  });
});
