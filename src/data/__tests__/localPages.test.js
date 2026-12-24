import fs from 'fs';
import path from 'path';
import { AREAS_NOTE, COMPANY, LOCAL_PAGES, getLocalPage } from '../localPages';
import { CREDENTIAL_ITEMS, ISO_14001, ISO_27001, PERMIT } from '../credentials';
import businessData from '../businessData.json';
import siteMetadata from '../../utils/siteMetaData';

const APP = path.join(__dirname, '..', '..', 'app');

describe('local service pages', () => {
  it('have unique slugs and a route folder for each', () => {
    const slugs = LOCAL_PAGES.map(page => page.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) {
      expect(fs.existsSync(path.join(APP, slug, 'page.js'))).toBe(true);
      expect(getLocalPage(slug).slug).toBe(slug);
    }
    expect(getLocalPage('khong-co')).toBeNull();
  });

  it('keep the search result snippet inside what Google shows', () => {
    // the site adds " | Bảo Long Scrap" (17 characters) to the title; 60 is where Google cuts
    for (const page of LOCAL_PAGES) {
      expect([...page.title].length + 17).toBeLessThanOrEqual(60);
      expect([...page.description].length).toBeGreaterThanOrEqual(110);
      expect([...page.description].length).toBeLessThanOrEqual(155);
      expect(page.description).toContain(COMPANY.phoneDisplay);
    }
    const titles = LOCAL_PAGES.map(page => page.title);
    expect(new Set(titles).size).toBe(titles.length);
  });

  it('are complete: highlights, steps, a few questions, and only links to pages and posts that exist', () => {
    const slugs = new Set(LOCAL_PAGES.map(page => page.slug));
    for (const page of LOCAL_PAGES) {
      expect(page.highlights.length).toBeGreaterThanOrEqual(3);
      expect(page.list.length).toBeGreaterThanOrEqual(3);
      expect(page.steps.length).toBeGreaterThanOrEqual(3);
      expect(page.faq.length).toBeGreaterThanOrEqual(3);
      expect(page.areaServed.length).toBeGreaterThan(0);
      for (const other of page.relatedPages) {
        expect(slugs.has(other)).toBe(true);
        expect(other).not.toBe(page.slug);
      }
      for (const faq of page.faq) {
        expect(faq.q.endsWith('?')).toBe(true);
        expect(faq.a.length).toBeGreaterThan(30);
      }
    }
  });

  it('say nothing the site does not state the same way everywhere (no prices or hours; papers only as in credentials.js)', () => {
    const everything = JSON.stringify(LOCAL_PAGES) + AREAS_NOTE;
    expect(everything).not.toMatch(/giờ làm việc|\d+\s?(đ|đồng|k\/kg|VNĐ|vnđ)\b|24\/7/i);
    // the owner's papers (23/12/2026) allow exactly these standards and this permit, nothing else
    const standards = everything.match(/ISO[ /]?(IEC )?\d+/g).map(s => s.replace(/\s|\//g, ''));
    for (const standard of standards) expect(['ISO14001', 'ISOIEC27001']).toContain(standard);
    // the number may repeat (an FAQ on each focus page), but no other permit number appears
    expect([...new Set(everything.match(/\d+\/GPMT-[A-Z]+/g))]).toEqual([PERMIT.number]);
    expect(everything).not.toMatch(/nhà máy|nhỏ nhất thị trường/i);
    // the blocks on the two focus pages and the profile show the papers word for word
    expect(LOCAL_PAGES.filter(page => page.credentials).map(page => page.slug)).toEqual([
      'tieu-huy-tai-lieu-an-giang',
      'thu-gom-chat-thai-y-te-an-giang',
    ]);
    const shown = JSON.stringify(CREDENTIAL_ITEMS);
    for (const text of [PERMIT.number, PERMIT.date, ISO_14001.number, ISO_14001.from, ISO_14001.to])
      expect(shown).toContain(text);
    expect(shown).toContain('dưới 2 cm');
    // no certificate number was given for 27001, and old quote prices stay off
    expect(CREDENTIAL_ITEMS.find(item => item.title === ISO_27001.name).text).toBe(
      `${ISO_27001.subject}.`
    );
    expect(shown).not.toMatch(/\d[\d.]*\s?(đ|đồng)(?![\p{L}])|\/kg/iu);
    // the owner removed bank-asset buying from the pages (10/11/2026)
    expect(everything).not.toMatch(/tài sản ngân hàng|ngân hàng thanh lý/i);
    expect(JSON.stringify(LOCAL_PAGES.map(page => page.relatedPosts))).not.toContain('ngan-hang');
    // ...and from the two contact forms
    for (const file of ['ContactForm.js', 'ContactFormSimple.js']) {
      const form = fs.readFileSync(path.join(APP, '..', 'components', 'Contact', file), 'utf8');
      expect(form).not.toMatch(/tài sản thanh lý/i);
    }
  });

  // the owner moved the SEO focus to document shredding and hazardous waste (22/12/2026); the scrap page stays, ranked #1 on Maps
  it('lead with the two focus services and leave the scrap page as it was', () => {
    expect(LOCAL_PAGES.slice(0, 2).map(page => page.slug)).toEqual([
      'tieu-huy-tai-lieu-an-giang',
      'thu-gom-chat-thai-y-te-an-giang',
    ]);
    const scrap = getLocalPage('thu-mua-phe-lieu-rach-gia');
    expect(scrap.title).toBe('Thu mua phế liệu Rạch Giá (Kiên Giang cũ)');
    expect(scrap.h1).toBe('Thu mua phế liệu tại Rạch Giá, An Giang (Kiên Giang cũ)');

    const home = fs.readFileSync(path.join(APP, 'page.js'), 'utf8');
    const h1 = home.match(/<Hero\s+title="([^"]+)"/)[1];
    for (const text of [siteMetadata.title, siteMetadata.description, h1]) {
      expect(text).not.toMatch(/phế liệu/i);
      expect(text).toMatch(/tài liệu/i);
      expect(text).toMatch(/chất thải|rác/i);
    }
  });

  // the two searches to rank for (24/12/2026), word for word, in the titles of the pages that target them
  it('keep the two target searches in the titles of the home page and the two focus pages', () => {
    expect(getLocalPage('tieu-huy-tai-lieu-an-giang').title).toMatch(/^Tiêu hủy tài liệu/);
    expect(getLocalPage('thu-gom-chat-thai-y-te-an-giang').title).toMatch(
      /^Xử lý chất thải y tế nguy hại/
    );
    const home = fs.readFileSync(path.join(APP, 'page.js'), 'utf8');
    const title = home.match(/title: \{ absolute: '([^']+)' \}/)[1];
    for (const phrase of ['Tiêu hủy tài liệu', 'xử lý chất thải y tế nguy hại', 'An Giang'])
      expect(title).toContain(phrase);
    expect([...title].length).toBeLessThanOrEqual(60);
  });

  // the owner confirmed a licence for medical hazardous waste only (23/12/2026): "xử lý" is allowed for medical waste,
  // never for industrial waste, never "tiêu hủy/đốt". Only the environmental permit number he sent (credentials.js) shows;
  // "công nghiệp" is allowed for the paper shredder, not for waste
  it('say "xử lý" only for medical waste, and no licence number or industrial waste', () => {
    const form = fs.readFileSync(
      path.join(APP, '..', 'components', 'Site', 'ContactForm.js'),
      'utf8'
    );
    const home = fs.readFileSync(path.join(APP, 'page.js'), 'utf8');
    const everything = [LOCAL_PAGES, businessData, siteMetadata]
      .map(item => JSON.stringify(item))
      .concat(form, home)
      .join('\n');
    expect(everything).not.toMatch(/(tiêu hủy|tiêu huỷ|đốt)[^.,;\n]{0,20}chất thải/i);
    expect(everything).not.toMatch(/chất thải[^.,;\n]{0,30}(tiêu hủy|tiêu huỷ)/i);
    const treated = everything.match(/xử lý[^.;\n]{0,12}(chất|rác) thải[^.;\n]{0,10}/gi);
    expect(treated.length).toBeGreaterThan(0);
    for (const phrase of treated) expect(phrase).toMatch(/y tế/i);
    expect(everything).not.toMatch(/(chất thải|rác)[^.;\n]{0,15}công nghiệp|dầu nhớt|ắc quy/i);
    expect(everything).not.toMatch(/giấy phép (xử lý|hành nghề)|số giấy phép/i);
    expect(form).toContain('Xử lý chất thải y tế nguy hại');
  });

  it('use the company details the whole site uses', () => {
    expect(COMPANY.phoneTel).toBe('0876789252');
    expect(COMPANY.phoneIntl).toBe('+84876789252');
    expect(COMPANY.siteUrl).toBe('https://baolongscrap.vn');
    expect(COMPANY.streetAddress).toContain('A17-36A Khu Nam An Hòa');
  });
});
