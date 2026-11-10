import fs from 'fs';
import path from 'path';
import { AREAS_NOTE, COMPANY, LOCAL_PAGES, getLocalPage } from '../localPages';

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

  it('say nothing the site does not state the same way everywhere (no prices, hours or certificates)', () => {
    const everything = JSON.stringify(LOCAL_PAGES) + AREAS_NOTE;
    expect(everything).not.toMatch(/ISO|giờ làm việc|\d+\s?(đ|đồng|k\/kg|VNĐ|vnđ)\b|24\/7|chứng nhận|giấy phép/i);
    // the owner removed bank-asset buying from the pages (10/11/2026)
    expect(everything).not.toMatch(/tài sản ngân hàng|ngân hàng thanh lý/i);
    expect(JSON.stringify(LOCAL_PAGES.map(page => page.relatedPosts))).not.toContain('ngan-hang');
    // ...and from the two contact forms
    for (const file of ['ContactForm.js', 'ContactFormSimple.js']) {
      const form = fs.readFileSync(path.join(APP, '..', 'components', 'Contact', file), 'utf8');
      expect(form).not.toMatch(/tài sản thanh lý/i);
    }
  });

  it('use the company details the whole site uses', () => {
    expect(COMPANY.phoneTel).toBe('0876789252');
    expect(COMPANY.phoneIntl).toBe('+84876789252');
    expect(COMPANY.siteUrl).toBe('https://baolongscrap.vn');
    expect(COMPANY.streetAddress).toContain('A17-36A Khu Nam An Hòa');
  });
});
