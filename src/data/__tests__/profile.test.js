// the Node build: jsdom would pick the browser one, which needs TextEncoder
import { renderToStaticMarkup } from 'react-dom/server.node';
import fs from 'fs';
import path from 'path';
import Profile, { metadata } from '@/src/app/ho-so-nang-luc/page';
import { COMPANY, LOCAL_PAGES } from '@/src/data/localPages';
import { ISO_14001, ISO_27001, PERMIT } from '@/src/data/credentials';
import { PARTNERS } from '@/src/data/partners';
import { OWN_PHOTOS, PROFILE_FAQ, SERVICES } from '@/src/data/profile';

// a plain img keeps src and alt for the checks (next/image needs a Next render for priority images)
jest.mock('next/image', () => {
  const { createElement } = require('react');
  return function Image({ src, alt, width, height, className }) {
    return createElement('img', { src, alt, width, height, className });
  };
});

const PUBLIC = path.join(process.cwd(), 'public');
const PAGE_URL = `${COMPANY.siteUrl}/ho-so-nang-luc`;
const doc = new DOMParser().parseFromString(renderToStaticMarkup(<Profile />), 'text/html');

// Every string a visitor or a crawler can read, one text node per line so numbers in separate
// elements (a list number, a heading) never run together
function readable() {
  const out = [];
  const walker = doc.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) out.push(node.textContent);
  for (const el of doc.querySelectorAll('[alt], [aria-label]')) {
    out.push(el.getAttribute('alt') ?? '', el.getAttribute('aria-label') ?? '');
  }
  out.push(JSON.stringify(metadata));
  return out.join('\n');
}

// What the page must not claim until the owner confirms it
const FORBIDDEN = [
  // licences and certificates beyond the owner's papers (credentials.js: the permit, ISO 14001, ISO/IEC 27001)
  /giấy phép (xử lý|hành nghề|kinh doanh)|ISO[ /]?(IEC )?(9001|45001|22000|17025)/i,
  /hàng đầu/i,
  /tầm nhìn|sứ mệnh/i,
  /giám đốc|đại diện theo pháp luật|người ký/i,
  /đăng ký (doanh nghiệp|kinh doanh)|vốn điều lệ/i,
  /giấy khen|bằng khen|giải thưởng/i,
  /Phú Quốc/i,
  /\btấn\b/i, // tonnage
  /\d[  ]*\+/, // "15+ năm", "500+ tấn", "1000+ khách"
  /★|⭐|\d[  ]*sao\b/i, // star ratings
  /\d[\d.,]*[  ]*(nhân viên|nhân sự|người|xe|chiếc|máy|khách)/i, // staff, vehicle, customer counts
  /\d{1,2}[/.-]\d{1,2}[/.-]\d{4}/, // a full date
  new RegExp(`\\d{1,2}[/.-]${COMPANY.foundingYear}|${COMPANY.foundingYear}-\\d{2}-\\d{2}`), // founding month or day
];

describe('capability profile page', () => {
  it('claims nothing unconfirmed', () => {
    // the dates on the owner's papers are the only full dates allowed
    const text = readable().replaceAll(
      new RegExp(`${PERMIT.date}|${ISO_14001.from}|${ISO_14001.to}`, 'g'),
      ''
    );
    for (const rule of FORBIDDEN) expect(text).not.toMatch(rule);
  });

  it('shows the certificates and permit from the owner papers, and the industrial paper shredder', () => {
    const text = readable();
    const section = doc.querySelector('#chung-chi');
    expect(section.querySelector('h2').textContent).toBe('Chứng chỉ và giấy phép');
    for (const word of [
      PERMIT.number,
      ISO_14001.name,
      ISO_14001.number,
      ISO_14001.from,
      ISO_14001.to,
      ISO_27001.name,
      'máy hủy giấy công nghiệp',
      'dưới 2 cm',
    ])
      expect(text).toContain(word);
    expect(text).not.toMatch(/nhà máy/i);
  });

  it('shows its questions and sends the same ones as FAQPage', () => {
    const shown = [...doc.querySelectorAll('#hoi-dap details')].map(d => [
      d.querySelector('summary').textContent,
      d.querySelector('p').textContent,
    ]);
    expect(shown).toEqual(PROFILE_FAQ.map(item => [item.q, item.a]));
    const graphs = [...doc.querySelectorAll('script[type="application/ld+json"]')].flatMap(
      s => JSON.parse(s.textContent)['@graph'] ?? []
    );
    const faq = graphs.find(node => node['@type'] === 'FAQPage');
    expect(faq.mainEntity.map(q => [q.name, q.acceptedAnswer.text])).toEqual(shown);
  });

  it('has one H1 and headings that never skip a level', () => {
    const levels = [...doc.querySelectorAll('h1, h2, h3, h4, h5, h6')].map(h =>
      Number(h.tagName[1])
    );
    expect(levels.filter(level => level === 1)).toHaveLength(1);
    expect(levels[0]).toBe(1);
    levels.forEach((level, i) => i && expect(level).toBeLessThanOrEqual(levels[i - 1] + 1));
  });

  it('shows images that exist, each with a description', () => {
    const images = [...doc.querySelectorAll('img')];
    expect(images.length).toBeGreaterThan(0);
    for (const img of images) {
      expect(img.getAttribute('alt')).toBeTruthy();
      expect(fs.existsSync(path.join(PUBLIC, img.getAttribute('src')))).toBe(true);
    }
    for (const own of Object.values(OWN_PHOTOS))
      expect(fs.existsSync(path.join(PUBLIC, own.src))).toBe(true);
  });

  it('serves the photo from the server and leaves the 3D scene to the browser', () => {
    expect(doc.querySelector('.san-khau img.du-phong')).not.toBeNull();
    expect(doc.querySelector('canvas')).toBeNull();
  });

  it('takes its counts and names from the site data', () => {
    expect([...doc.querySelectorAll('.kh-ten')].map(el => el.textContent)).toEqual(
      PARTNERS.map(p => p.name)
    );
    expect(doc.querySelectorAll('article.dv')).toHaveLength(LOCAL_PAGES.length);
    expect(Object.keys(SERVICES).sort()).toEqual(LOCAL_PAGES.map(p => p.slug).sort());
    const figures = [...doc.querySelectorAll('.o-so .so')].map(el => el.textContent);
    expect(figures).toEqual(
      expect.arrayContaining([
        String(COMPANY.foundingYear),
        String(LOCAL_PAGES.length),
        String(PARTNERS.length),
      ])
    );
  });

  it('links a PDF only when the file is shipped', () => {
    for (const link of doc.querySelectorAll('a[href$=".pdf"]')) {
      expect(fs.existsSync(path.join(PUBLIC, link.getAttribute('href')))).toBe(true);
    }
  });

  it('has its own canonical, titles and structured data', () => {
    expect(metadata.alternates.canonical).toBe('/ho-so-nang-luc');
    expect(metadata.openGraph.url).toBe(PAGE_URL);
    // whole in search results: a title Google shows in full, a description it does not cut
    expect(metadata.title.absolute).toMatch(/^Hồ sơ năng lực/);
    expect(metadata.title.absolute).toContain(COMPANY.name);
    expect(metadata.title.absolute.length).toBeLessThanOrEqual(60);
    expect(metadata.description.length).toBeGreaterThanOrEqual(110);
    expect(metadata.description.length).toBeLessThanOrEqual(155);
    for (const place of ['Rạch Giá', 'Kiên Giang', 'An Giang'])
      expect(metadata.description).toContain(place);
    expect(metadata.description).toContain(COMPANY.phoneDisplay);

    const graph = [...doc.querySelectorAll('script[type="application/ld+json"]')].flatMap(
      script => JSON.parse(script.textContent)['@graph'] ?? []
    );
    const page = graph.find(node => node['@type'] === 'AboutPage');
    const crumbs = graph.find(node => node['@type'] === 'BreadcrumbList').itemListElement;
    expect(page.url).toBe(PAGE_URL);
    expect(page.about['@id']).toBe(COMPANY.orgId);
    expect(crumbs.map(crumb => crumb.name)).toEqual(['Trang chủ', 'Hồ sơ năng lực']);
    expect(crumbs.at(-1).item).toBe(PAGE_URL);
  });
});
